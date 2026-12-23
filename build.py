#!/usr/bin/env python3
"""ACTIVISM STYLE landing: uz/ru/en sahifalarini yig'adi.

Ishlatish:  python3 build.py
Matnlar:    src/i18n/{uz,ru,en}.json  (uz asosiy; ru va en'da aynan shu kalitlar bo'lishi shart)
Shablon:    src/page.html   ({{kalit}} = matn, {{@kalit}} = HTML)
Natija:     index.html, ru/index.html, en/index.html
Boshqa papkalarga (masalan /taklif/) tegmaydi.
"""
import html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
LANGS = {"uz": ("/", "UZ"), "ru": ("/ru/", "RU"), "en": ("/en/", "EN")}
# Tijorat taklifi (/taklif/) PR birlashtirilgach True qilinadi.
OFFER_LIVE = False
OFFER = {"uz": "/taklif/", "ru": "/ru/taklif/", "en": "/en/taklif/"}


def flat(d, p=""):
    out = {}
    for k, v in d.items():
        key = f"{p}{k}"
        if isinstance(v, dict):
            out.update(flat(v, key + "."))
        else:
            out[key] = v
    return out


def check(data):
    """Har bir til aynan bir xil kalitlarga ega, bo'sh qiymat yo'q."""
    errs, base = [], flat(data["uz"])
    for lang, d in data.items():
        f = flat(d)
        for k in sorted(set(base) - set(f)):
            errs.append(f"{lang}: '{k}' yo'q")
        for k in sorted(set(f) - set(base)):
            errs.append(f"{lang}: ortiqcha '{k}' (uz.json'da yo'q)")
        for k, v in f.items():
            if v in ("", []) or (isinstance(v, list) and any(not x for x in v)):
                errs.append(f"{lang}: '{k}' bo'sh")
            if isinstance(v, list) and k in base and isinstance(base[k], list) and len(v) != len(base[k]):
                errs.append(f"{lang}: '{k}' ro'yxat uzunligi uz bilan teng emas")
            if isinstance(v, str) and ("  " in v or v != v.strip()):
                errs.append(f"{lang}: '{k}' ortiqcha bo'sh joy")
            if lang == "uz" and isinstance(v, str) and re.search(r"[`‘’]", v):
                errs.append(f"uz: '{k}' tutuq belgisi ' bo'lishi kerak")
    return errs


def render(tpl, lang, data, icons, style):
    f = flat(data)
    path, short = LANGS[lang]
    remember = ("<script>try{var l=localStorage.getItem('as-lang');"
                "if((l==='ru'||l==='en')&&!/activismstyle\\.uz|localhost/.test(document.referrer))"
                "location.replace('/'+l+'/'+location.hash)}catch(e){}</script>") if lang == "uz" else ""
    extra = {"offer_hidden": "" if OFFER_LIVE else " hidden", "offer_script": '<script src="/taklif/blok.js" defer></script>' if OFFER_LIVE else "", "remember": remember, "lang": lang, "path": path, "home": path, "lang_short": short, "offer_href": OFFER[lang]}
    client = {"form": data["form"], "chat": data["chat"], "lang": lang, "offer": OFFER[lang] if OFFER_LIVE else None}
    used, missing = set(), []

    def sub(m):
        raw = m.group(1)
        if raw[1:] in extra:
            return extra[raw[1:]]
        if raw == "@remember":
            return remember
        if raw == "@style":
            return style
        if raw == "@json":
            return json.dumps(client, ensure_ascii=False).replace("</", "<\\/")
        if raw.startswith("@icon."):
            return icons[raw[6:]]
        is_html = raw.startswith("@")
        k = raw.lstrip("@")
        if k in extra:
            return extra[k]
        if k not in f:
            missing.append(k)
            return ""
        used.add(k)
        return f[k] if is_html else html.escape(f[k], quote=True)

    out = re.sub(r"\{\{\s*([@\w.]+)\s*\}\}", sub, tpl)
    return out, missing, used


def main():
    data = {l: json.loads((SRC / "i18n" / f"{l}.json").read_text("utf-8")) for l in LANGS}
    errs = check(data)
    tpl = (SRC / "page.html").read_text("utf-8")
    icons = json.loads((SRC / "icons.json").read_text("utf-8"))
    style = (SRC / "style.css").read_text("utf-8").strip()
    for lang, (path, _) in LANGS.items():
        out, missing, used = render(tpl, lang, data[lang], icons, style)
        errs += [f"{lang}: shablondagi '{k}' JSON'da yo'q" for k in missing]
        if "{{" in out:
            errs.append(f"{lang}: ochilmagan {{{{...}}}} qoldi")
        if errs:
            continue
        dest = ROOT / path.strip("/") / "index.html" if path != "/" else ROOT / "index.html"
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(out, "utf-8")
        print(f"ok  {dest.relative_to(ROOT)}  ({len(out)//1024} KB)")
    if errs:
        print("XATO:\n  " + "\n  ".join(errs), file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
