#!/usr/bin/env python3
"""Tijoriy taklif sahifalari: matn.json dan /taklif/, /ru/taklif/, /en/taklif/ va blok.js yasaydi.
Ishga tushirish: python3 taklif/manba/build.py"""
import json, hashlib
from html import escape as e
from pathlib import Path
SRC = Path(__file__).parent
ROOT = SRC.parent.parent
T = json.loads((SRC / 'matn.json').read_text('utf-8'))
SITE = 'https://activismstyle.uz'
LAW = 'https://lex.uz/ru/docs/7944527'  # O'RQ-1108, 25.12.2025: MJtK 175-modda, kichik korxona 3 BHM
FACT = 'https://buxgalter.uz/ru/publish/doc/text198988_kogda_mogut_oshtrafovat_pri_nesvoevremennom_predstavlenii_nalogovoy_otchetnosti'
# Ariza boradigan manzil. Bo'sh bo'lsa, mijoz xabarni Telegramda o'zi yuboradi (zaxira usul).
LEAD_API = 'https://activismstyle-bot.doniyorsodiqov555.workers.dev/lead'
PHONES = [('+998997051092', '+998 99 705 10 92'), ('+998973018455', '+998 97 301 84 55')]
keys = {l: set(t) for l, t in T.items()}
assert len({frozenset(k) for k in keys.values()}) == 1, 'matn.json: tillarda kalitlar bir xil emas'

def ver(name):
    return hashlib.sha1((ROOT / 'taklif' / name).read_bytes()).hexdigest()[:8]

def page(lang):
    t = T[lang]
    x = lambda k: e(t[k])
    langs = ''.join(f'<a href="{v["path"]}" lang="{l}" hreflang="{l}" aria-label="{e(v["name"])}"{" aria-current=true" if l == lang else ""}>{v["short"]}</a>' for l, v in T.items())
    alt = ''.join(f'<link rel="alternate" hreflang="{l}" href="{SITE}{v["path"]}">' for l, v in T.items())
    ids = ['muammo', 'xizmat', 'narx', 'boshlash']
    nav = ''.join(f'<a href="#{i}">{e(n)}</a>' for i, n in zip(ids, t['nav']))
    pains = ''.join(f'<li><button type="button" class="pain" aria-expanded="false" aria-controls="y{i}"><span class="q">{e(q)}</span><span class="pm" aria-hidden="true"></span></button><div class="sol" id="y{i}"><p>{e(a)}</p></div></li>' for i, (q, a, s) in enumerate(t['pains']))
    scope = ''.join(f'<label class="row"><input type="checkbox" autocomplete="off" name="scope" value="{e(h)}"><span class="box" aria-hidden="true"></span><span><b>{e(h)}</b><small>{e(d)}</small></span></label>' for h, d in t['scope'])
    need = ''.join(f'<label><input type="checkbox" autocomplete="off" name="need" value="{e(h)}"><span>{e(h)}</span></label>' for h in [s[0] for s in t['scope']] + [t['unsure']])
    fac = ''.join(f'<fieldset><legend>{e(h)}</legend><div class="chips">' + ''.join(f'<label><input type="radio" autocomplete="off" name="f{i}" value="{e(o)}"><span>{e(o)}</span></label>' for o in os) + '</div></fieldset>' for i, (h, os) in enumerate(t['factors']))
    steps = ''.join(f'<li><h3>{e(h)}</h3><p>{e(p)}</p></li>' for h, p in t['steps'])
    tel = ''.join(f'<a href="tel:{a}">{b}</a>' for a, b in PHONES)
    js = {k: t[k] for k in ('for', 'forEmpty', 'plate', 'coverHk', 'errName', 'errPhone', 'errCompany', 'errNeed', 'copied', 'copyFail', 'nudge2', 'gotP', 'thanksH', 'thanksP', 'msg')}
    js['factors'] = [f[0] for f in t['factors']]
    js['api'] = LEAD_API
    js['uz'] = {'pains': [p[0] for p in T['uz']['pains']], 'scope': [s[0] for s in T['uz']['scope']] + [T['uz']['unsure']], 'factors': T['uz']['factors']}
    data = json.dumps(js, ensure_ascii=False).replace('<', '\\u003c')
    return f'''<!DOCTYPE html>
<!-- Bu fayl taklif/manba/build.py bilan yasalgan. Matnni taklif/manba/matn.json da o'zgartiring. -->
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{x('title')}</title>
<meta name="description" content="{x('desc')}">
<meta name="theme-color" content="#1a1815">
<link rel="canonical" href="{SITE}{t['path']}">{alt}
<link rel="icon" href="/mark.webp">
<meta property="og:title" content="{x('title')}">
<meta property="og:description" content="{x('desc')}">
<meta property="og:image" content="{SITE}/taklif/jild-og.jpg">
<link rel="preload" as="image" href="/taklif/jild.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+SC:wght@600;700&family=Montserrat:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/taklif/taklif.css?v={ver('taklif.css')}">
<script>document.documentElement.classList.add('js');if(location.hash.length>1&&location.hash!=='#och'&&/\\p{{L}}/u.test(new URLSearchParams(location.search).get('k')||''))document.documentElement.classList.add('open')</script>
</head>
<body>
<header class="top">
 <a class="home" href="{t['home']}" aria-label="ACTIVISM STYLE. {x('back')}"><img src="/mark.webp" alt="" width="38" height="32"><span><b>Activism</b> Style</span></a>
 <nav class="langs" aria-label="{x('langLabel')}">{langs}</nav>
</header>

<section class="stage" id="stage">
 <div class="folder" id="folder">
  <div class="inner" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="cover"><img src="/taklif/jild.webp" alt="" width="900" height="1200"><div class="plate" aria-hidden="true"><span id="plate">{x('plate')}</span></div><div class="lining"></div></div>
 </div>
 <form class="ask" id="ask" novalidate>
  <h2 id="askH">{x('coverH')}</h2>
  <label class="fld" id="askF"><span>{x('company')}</span><input id="k" name="k" maxlength="32" autocomplete="organization" placeholder="{x('companyPh')}" aria-required="true" aria-describedby="errK"><em class="err" id="errK" role="alert"></em></label>
  <button class="btn" type="submit">{x('open')}</button>
 </form>
</section>

<main class="doc" id="doc">
 <aside class="side">
  <p class="sideplate"><span class="kname">{x('plate')}</span></p>
  <nav class="toc" aria-label="{x('navLabel')}">{nav}</nav>
  <div class="tel">{tel}</div>
 </aside>
 <article class="paper">
  <section class="intro" id="kirish">
   <p class="for" id="for">{x('forEmpty')}</p>
   <h1 tabindex="-1" id="h1">{x('h1a')}<br>{x('h1b')}</h1>
   <p class="lead">{x('intro')}</p>
  </section>

  <section id="muammo">
   <h2>{x('painH')}</h2>
   <p class="hint">{x('painP')}</p>
   <ul class="pains">{pains}</ul>
   <div class="fact">
    <p class="num">{x('factNum')}</p>
    <div><h3>{x('factH')}</h3><p>{x('factP')}</p></div>
    <p class="small">{x('factN')} <a href="{FACT}" target="_blank" rel="noopener">{x('src')}: buxgalter.uz</a>, <a href="{LAW}" target="_blank" rel="noopener">lex.uz</a></p>
   </div>
  </section>

  <section id="xizmat">
   <h2>{x('scopeH')}</h2>
   <p class="hint">{x('scopeP')}</p>
   <div class="rows">{scope}</div>
  </section>

  <section id="narx">
   <h2>{x('priceH')}</h2>
   <p class="hint">{x('priceP')}</p>
   {fac}
  </section>

  <section id="qadam">
   <h2>{x('stepsH')}</h2>
   <ol class="steps">{steps}</ol>
  </section>

  <section class="sign" id="boshlash">
   <h2>{x('signH')}</h2>
   <p class="hint">{x('signP')}</p>
   <div class="signgrid">
    <form id="sign" novalidate>
     <fieldset class="need" id="need" aria-describedby="errS"><legend>{x('needH')} <small>{x('needP')}</small></legend><div class="chips">{need}</div><em class="err" id="errS" role="alert"></em></fieldset>
     <label class="fld"><span>{x('fName')}</span><input id="fn" name="name" autocomplete="name" aria-required="true" aria-describedby="errN"><em class="err" id="errN" role="alert"></em></label>
     <label class="fld"><span>{x('fPhone')}</span><input id="fp" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="+998 90 123 45 67" aria-required="true" aria-describedby="errP"><em class="err" id="errP" role="alert"></em></label>
     <button class="btn" type="submit">{x('stamp')}</button>
     <p class="small">{x('legal')}</p>
    </form>
    <div class="done" id="done" hidden>
     <h3 tabindex="-1" id="doneH">{x('doneH')}</h3>
     <p id="doneP">{x('doneP')}</p>
     <div class="press" id="press">
      <p class="bubble" id="bubble" role="status">{x('nudge')}</p>
      <svg class="santa" viewBox="0 0 96 104" aria-hidden="true">
       <g class="sbody"><path d="M36 92c-2-26 6-44 24-44s27 18 25 44z" fill="#c9252d"/><path d="M36 78h49v8H36z" fill="#211c17"/><rect x="54" y="76" width="13" height="12" rx="2" fill="none" stroke="#f3d58a" stroke-width="3"/>
        <path d="M79 60c8 6 9 16 3 24" fill="none" stroke="#a91d25" stroke-width="10" stroke-linecap="round"/><circle cx="80" cy="85" r="6" fill="#211c17"/>
        <g class="shead"><circle cx="58" cy="38" r="15" fill="#f1c4a0"/><path d="M41 38c0 18 7 27 17 27s18-9 18-27c-5 5-10 6-18 6s-12-1-17-6z" fill="#fbf8f1"/><path d="M48 46c4-4 7-3 9-1 2-2 6-3 10 1-4 3-7 2-10 0-2 2-6 3-9 0z" fill="#e4dccb"/><circle cx="52" cy="36" r="2" fill="#211c17"/><circle cx="63" cy="36" r="2" fill="#211c17"/><circle cx="57" cy="41" r="3" fill="#dd8a76"/>
         <path d="M41 30C44 10 62 4 76 14c8 6 11 14 10 22-4-6-8-9-12-9z" fill="#c9252d"/><circle cx="86" cy="38" r="5.5" fill="#fbf8f1"/><rect x="38" y="25" width="40" height="8" rx="4" fill="#fbf8f1"/></g></g>
       <g fill="#c9252d"><rect x="40" y="84" width="17" height="11" rx="5"/><rect x="64" y="84" width="17" height="11" rx="5"/></g><path d="M40 91h17v13h-9c-5 0-8-3-8-7zM64 91h17v13h-9c-5 0-8-3-8-7z" fill="#211c17"/>
       <g class="sarm"><path d="M42 60C34 62 26 68 20 78" fill="none" stroke="#c9252d" stroke-width="11" stroke-linecap="round"/><path d="M15 76l10 6" stroke="#fbf8f1" stroke-width="6" stroke-linecap="round"/><circle cx="16" cy="86" r="7" fill="#211c17"/></g>
      </svg>
      <a class="btn" id="tg" href="https://t.me/activism_trading" target="_blank" rel="noopener">{x('tg')}</a>
     </div>
     <div class="after"><button class="btn line" type="button" id="sent" hidden>{x('sent')}</button><button class="link" type="button" id="copy">{x('copy')}</button></div>
    </div>
    <div class="seal" id="seal" aria-hidden="true"></div>
   </div>
   <div class="alt"><span>{x('call')}</span>{tel}<button class="link" type="button" id="print">{x('print')}</button></div>
  </section>
 </article>
</main>
<script type="application/json" id="matn">{data}</script>
<script src="/taklif/taklif.js?v={ver('taklif.js')}" defer></script>
</body>
</html>
'''

for lang, t in T.items():
    out = ROOT / t['path'].strip('/') / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page(lang), 'utf-8')
    print(out.relative_to(ROOT))
strings = {l: {k: t[k] for k in ('path', 'blokH', 'blokP', 'blokBtn', 'company', 'companyPh', 'plate', 'errCompany')} for l, t in T.items()}
(ROOT / 'taklif/blok.js').write_text((SRC / 'blok.src.js').read_text('utf-8').replace('/*MATN*/{}', json.dumps(strings)), 'utf-8')
print('taklif/blok.js')
