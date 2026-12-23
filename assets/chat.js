/* ACTIVISM STYLE yordamchisi.
   Hozir: tayyor javoblar (kalit so'zlar bo'yicha, 3 tilda).
   Keyin: server tayyor bo'lganda window.AS_CHAT_API = '/api/assistant' qo'yiladi,
   shunda savollar Claude orqali javob oladi; server ishlamasa yana tayyor javobga qaytadi.
   API kaliti hech qachon shu faylga yozilmaydi. */
(function () {
  const raw = document.getElementById('i18n-data');
  if (!raw) return;
  const D = JSON.parse(raw.textContent), T = D.chat, LANG = D.lang;
  const TG = 'https://t.me/activism_trading', TEL = 'tel:+998997051092';

  // Kalit so'zlar: til farqi yo'q, mijoz qaysi tilda yozsa ham tushunadi.
  const INTENTS = [
    ['price', ['narx', 'qancha', 'necha pul', "to'lov", 'tarif', 'arzon', 'qimmat', 'сколько', 'цен', 'стоим', 'тариф', 'прайс', 'price', 'cost', 'how much', 'fee', 'rate']],
    ['services', ['xizmat', 'nima qilasiz', 'услуг', 'чем занимаетесь', 'service']],
    ['tax', ['soliq', 'qqs', 'hisobot', 'deklarats', 'jshds', 'налог', 'ндс', 'отчет', 'отчёт', 'декларац', 'ндфл', 'tax', 'vat', 'report', 'filing', 'return']],
    ['restore', ['tikla', 'xulosa', 'xato', 'eski', 'tekshir', 'восстан', 'заключен', 'ошибк', 'провер', 'restor', 'review', 'audit', 'error', 'mistake', 'past year']],
    ['docs', ['hujjat', '1c', '1с', 'skan', 'документ', 'скан', 'document', 'scan', 'paper']],
    ['security', ['maxfiy', 'xavfsiz', 'конфиденц', 'безопас', 'confiden', 'secur', 'safe', 'privacy']],
    ['onetime', ['bir martalik', 'bir marta', 'разов', 'один раз', 'one-off', 'one off', 'one time', 'once']],
    ['process', ['qanday ishlay', 'jarayon', 'bosqich', 'boshla', 'shartnoma', 'как работ', 'этап', 'начать', 'договор', 'process', 'how do you work', 'get started', 'start', 'steps', 'contract']],
    ['offer', ['taklif', 'tijorat', 'kommerch', 'предложен', 'коммерч', 'кп', 'proposal']],
    ['contact', ['telefon', 'raqam', 'aloqa', 'manzil', 'qayerda', 'telegram', 'instagram', 'телефон', 'номер', 'контакт', 'адрес', 'связ', 'где вы', 'phone', 'number', 'contact', 'address', 'where are', 'call']],
    ['hello', ['salom', 'assalom', 'привет', 'здравств', 'добр', 'hello', 'hi', 'hey', 'good morning']],
    ['thanks', ['rahmat', 'tashakkur', 'спасибо', 'благодар', 'thank', 'thx']]
  ];
  const ACTS = {
    price: ['consult', 'tg'], services: ['services', 'consult'], tax: ['consult'], restore: ['consult', 'tg'],
    docs: ['tg'], security: ['consult'], onetime: ['consult'], process: ['consult'], offer: ['offer'],
    contact: ['tg', 'call'], fallback: ['tg', 'call']
  };

  function norm(s) {
    return ' ' + s.toLowerCase().replace(/[‘’`ʻʼ]/g, "'").replace(/[^\p{L}\p{N}'\- ]+/gu, ' ').replace(/\s+/g, ' ') + ' ';
  }
  function detect(text) {
    const t = norm(text);
    let best = null, score = 0;
    for (const [name, words] of INTENTS) {
      let s = 0;
      for (const w of words) {
        // qisqa so'zlar (hi, кп, vat) faqat alohida so'z bo'lsa
        const hit = w.length <= 3 ? t.includes(' ' + w + ' ') : t.includes(w);
        if (hit) s += w.length > 4 ? 2 : 1;
      }
      if (s > score) { best = name; score = s; }
    }
    return best || 'fallback';
  }

  // Interfeys
  const ic = {
    chat: '<svg class="o" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="currentColor"/><circle cx="8.5" cy="9.5" r="1.2" fill="#f3d58a"/><circle cx="12" cy="9.5" r="1.2" fill="#f3d58a"/><circle cx="15.5" cy="9.5" r="1.2" fill="#f3d58a"/></svg>',
    x: '<svg class="x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h14m-5-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const root = document.createElement('div');
  root.className = 'asc';
  root.innerHTML =
    `<div class="asc-panel" role="dialog" aria-modal="false" aria-labelledby="asc-t" id="asc-panel">
      <div class="asc-head"><span class="asc-av" aria-hidden="true"></span><div><b id="asc-t"></b><small></small></div>
      <button class="asc-close" type="button">&times;</button></div>
      <div class="asc-log" aria-live="polite"></div>
      <form class="asc-form"><input type="text" maxlength="500" autocomplete="off"><button type="submit">${ic.send}</button></form>
      <div class="asc-note"></div>
    </div>
    <button class="asc-fab" type="button" aria-controls="asc-panel" aria-expanded="false">${ic.chat}${ic.x}<span class="asc-dot" aria-hidden="true"></span></button>`;
  document.body.appendChild(root);
  const $ = s => root.querySelector(s);
  const fab = $('.asc-fab'), log = $('.asc-log'), form = $('.asc-form'), input = $('input');
  $('#asc-t').textContent = T.title;
  $('.asc-head small').textContent = T.status;
  $('.asc-close').setAttribute('aria-label', T.close);
  fab.setAttribute('aria-label', T.open);
  input.placeholder = T.placeholder;
  input.setAttribute('aria-label', T.placeholder);
  $('.asc-form button').setAttribute('aria-label', T.send);
  $('.asc-note').textContent = T.note;

  let started = false;
  const history = [];
  function scroll() { log.scrollTop = log.scrollHeight; }
  function msg(text, who) {
    const m = document.createElement('div');
    m.className = 'asc-m ' + who;
    m.textContent = text;
    log.appendChild(m); scroll();
    history.push({ role: who === 'me' ? 'user' : 'assistant', content: text });
  }
  function actions(list) {
    if (!list || !list.length) return;
    const box = document.createElement('div');
    box.className = 'asc-acts';
    for (const a of list) {
      let el;
      if (a === 'tg') { el = document.createElement('a'); el.href = TG; el.target = '_blank'; el.rel = 'noopener'; el.textContent = T.btn_tg; }
      else if (a === 'call') { el = document.createElement('a'); el.href = TEL; el.textContent = T.btn_call; }
      else if (a === 'offer') { el = document.createElement('a'); el.href = D.offer; el.textContent = T.btn_offer; }
      else if (a === 'consult') { el = document.createElement('a'); el.href = '#ariza'; el.textContent = T.btn_consult; el.addEventListener('click', close); }
      else if (a === 'services') { el = document.createElement('a'); el.href = '#xizmatlar'; el.textContent = T.btn_services; el.addEventListener('click', close); }
      else continue;
      box.appendChild(el);
    }
    log.appendChild(box); scroll();
  }
  function quick() {
    const box = document.createElement('div');
    box.className = 'asc-acts';
    T.quick.filter((q, i) => D.offer || i !== 3).forEach(q => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = q;
      b.addEventListener('click', () => { box.remove(); ask(q); });
      box.appendChild(b);
    });
    log.appendChild(box); scroll();
  }
  function typing(on) {
    let t = log.querySelector('.asc-typing');
    if (on && !t) { t = document.createElement('div'); t.className = 'asc-typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(t); scroll(); }
    if (!on && t) t.remove();
  }
  function local(text) {
    const intent = detect(text);
    if (intent === 'offer' && !D.offer) return { text: T.a_services, acts: ['consult', 'tg'] };
    return { text: intent === 'fallback' ? T.fallback : T['a_' + intent], acts: ACTS[intent] || [] };
  }
  async function remote(text) {
    const url = window.AS_CHAT_API;
    if (!url) return null;
    try {
      const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 15000);
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang: LANG, messages: history.slice(-10) }), signal: ctl.signal });
      clearTimeout(to);
      if (!r.ok) return null;
      const j = await r.json();
      return j && j.reply ? { text: String(j.reply), acts: ['consult', 'tg'] } : null;
    } catch (e) { return null; }
  }
  async function ask(text) {
    text = text.trim();
    if (!text) return;
    msg(text, 'me');
    typing(true);
    const t0 = Date.now();
    const ans = (await remote(text)) || local(text);
    setTimeout(() => { typing(false); msg(ans.text, 'bot'); actions(ans.acts); }, Math.max(0, 550 - (Date.now() - t0)));
  }
  function open() {
    root.classList.add('asc-open'); fab.setAttribute('aria-expanded', 'true');
    if (!started) { started = true; msg(T.greeting, 'bot'); quick(); }
    setTimeout(() => input.focus({ preventScroll: true }), 200);
  }
  function close() { root.classList.remove('asc-open'); fab.setAttribute('aria-expanded', 'false'); }
  fab.addEventListener('click', () => root.classList.contains('asc-open') ? close() : open());
  $('.asc-close').addEventListener('click', () => { close(); fab.focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('asc-open')) { close(); fab.focus(); } });
  form.addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value = ''; ask(v); });
  window.ASChat = { open, detect };
})();
