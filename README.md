# ACTIVISM STYLE landing (activismstyle.uz)

Sayt 3 tilda: o'zbek (`/`), rus (`/ru/`), ingliz (`/en/`).

## Matnni o'zgartirish yoki yangi ma'lumot qo'shish
1. Matnlar `src/i18n/uz.json`, `ru.json`, `en.json` fayllarida. Yangi matn uchala faylga bir xil kalit bilan yoziladi.
2. Sahifa tuzilmasi `src/page.html` (`{{kalit}}` matn, `{{@kalit}}` HTML), uslublar `src/style.css`.
3. `python3 build.py` ishga tushiriladi. Biror tilda kalit yetishmasa yoki bo'sh bo'lsa, build xato beradi va sahifalar yozilmaydi.
4. GitHub'dagi "3 til tekshiruvi" har push'da shu tekshiruvni qayta bajaradi.

`index.html`, `ru/index.html`, `en/index.html` qo'lda tahrirlanmaydi: ular build natijasi.
`/taklif/` papkalari tijorat taklifi sahifasiga tegishli, build ularga tegmaydi.

## AI yordamchi
`assets/chat.js`: hozircha tayyor javoblar (3 tilda, matnlar `chat` bo'limida).
Server tayyor bo'lganda sahifaga `window.AS_CHAT_API = '/api/assistant'` qo'shiladi va savollar Claude orqali javob oladi.
API kaliti faqat serverda saqlanadi, bu repoga hech qachon yozilmaydi.

## Yangi yil bezaklari
`yangi-yil.css`, `yangi-yil.js`, `archa-3d.webp`. Bayramdan keyin ikki qatorni `src/page.html` dan olib tashlab, build qiling.
