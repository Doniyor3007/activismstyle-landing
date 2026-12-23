/* Taklif arizalarini Telegram guruhga yetkazadi (Cloudflare Worker).
   Sirlar shu faylga YOZILMAYDI, Cloudflare sozlamalariga kiritiladi:
     BOT_TOKEN  - @BotFather bergan token
     CHAT_ID    - guruh raqami (guruhda /id deb yozilsa, bot aytadi)
   POST /lead maydonlari asosiy saytning /api/lead manzili bilan bir xil,
   shuning uchun server olinganda sahifada faqat manzil almashadi. */
const ORIGINS = ['https://activismstyle.uz', 'https://www.activismstyle.uz'];
const STATUS = { contacted: "📞 Bog'lanildi", won: '🤝 Shartnoma tuzildi', lost: '❌ Rad etildi' };
const MARK = '\n\nHolati: ';
const seen = new Map();

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const json = (body, status, origin) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json', Vary: 'Origin', ...(origin && { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Headers': 'Content-Type' }) },
});
const keyboard = skip => ({ inline_keyboard: [Object.entries(STATUS).filter(([k]) => k !== skip).map(([k, text]) => ({ text, callback_data: 'st:' + k }))] });
const secretOf = async token => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('webhook:' + token)))].map(b => b.toString(16).padStart(2, '0')).join('');

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return r.json();
}

/* Bitta IP dan 10 daqiqada 5 tagacha ariza */
function tooMany(ip, now = Date.now()) {
  if (seen.size > 5000) seen.clear();
  const list = (seen.get(ip) || []).filter(t => now - t < 600000);
  list.push(now);
  seen.set(ip, list);
  return list.length > 5;
}

async function lead(req, env, origin) {
  if (!env.BOT_TOKEN || !env.CHAT_ID) return json({ error: 'config' }, 503, origin);
  if (tooMany(req.headers.get('CF-Connecting-IP') || '')) return json({ error: 'limit' }, 429, origin);
  const raw = await req.text();
  if (raw.length > 8000) return json({ error: 'size' }, 413, origin);
  let b;
  try { b = JSON.parse(raw); } catch { return json({ error: 'json' }, 400, origin); }
  if (!b || typeof b !== 'object') return json({ error: 'json' }, 400, origin);
  if (b.website) return json({ ok: true }, 200, origin); // odamga ko'rinmaydigan maydon: faqat spam-botlar to'ldiradi
  const s = (k, max) => String(b[k] ?? '').trim().slice(0, max);
  const name = s('name', 100), phone = s('phone', 40), company = s('company', 100), interest = s('interest', 300), message = s('message', 1500);
  if (!/\p{L}/u.test(company) || !interest) return json({ error: 'fields' }, 400, origin); // bo'sh ariza guruhga tushmaydi
  if (name.length < 2 || phone.replace(/\D/g, '').length < 9) return json({ error: 'fields' }, 400, origin);
  const text = [
    `🟡 <b>${esc(company || 'Yangi taklif')}</b>`, '',
    `👤 ${esc(name)}`, `📞 ${esc(phone)}`,
    interest && `\n🎯 <b>${esc(interest)}</b>`,
    message && `\n${esc(message)}`,
  ].filter((x, i) => x || i === 1).join('\n');
  const send = chat_id => tg(env, 'sendMessage', { chat_id, text, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, reply_markup: keyboard() });
  let r = await send(env.CHAT_ID);
  if (r.parameters?.migrate_to_chat_id) r = await send(r.parameters.migrate_to_chat_id); // guruh superguruhga aylangan
  if (!r.ok) console.error('Telegram:', r.description);
  return r.ok ? json({ ok: true }, 200, origin) : json({ error: 'telegram' }, 502, origin);
}

async function update(req, env) {
  if (req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== await secretOf(env.BOT_TOKEN)) return new Response(null, { status: 401 });
  const u = await req.json(), q = u.callback_query, m = u.message;
  if (m?.text && /^\/id(@\w+)?$/.test(m.text)) await tg(env, 'sendMessage', { chat_id: m.chat.id, text: `CHAT_ID: ${m.chat.id}` });
  if (q) {
    const st = (q.data || '').replace('st:', ''), msg = q.message;
    if (Object.hasOwn(STATUS, st) && msg?.text && String(msg.chat.id) === String(env.CHAT_ID)) {
      const base = msg.text.split(MARK)[0], who = [q.from.first_name, q.from.last_name].filter(Boolean).join(' ');
      await tg(env, 'editMessageText', {
        chat_id: msg.chat.id, message_id: msg.message_id, text: `${base}${MARK}${STATUS[st]} (${who})`,
        entities: (msg.entities || []).filter(e => e.offset + e.length <= base.length), reply_markup: keyboard(st),
      });
    }
    await tg(env, 'answerCallbackQuery', { callback_query_id: q.id, text: STATUS[st] || '' });
  }
  return new Response('ok');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), o = req.headers.get('Origin'), origin = ORIGINS.includes(o) ? o : '';
    if (url.pathname === '/lead') {
      if (!origin) return json({ error: 'origin' }, 403);
      if (req.method === 'OPTIONS') return json({}, 200, origin);
      if (req.method === 'POST') return lead(req, env, origin);
    }
    if (url.pathname === '/tg' && req.method === 'POST') return update(req, env);
    /* Bir marta brauzerda ochiladi: tugmalar va /id ishlashi uchun botni shu manzilga ulaydi */
    if (url.pathname === '/setup') {
      const say = t => new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      if (!env.BOT_TOKEN) return say("BOT_TOKEN hali kiritilmagan. Settings > Variables and Secrets bo'limiga qo'shing, keyin shu sahifani yangilang.");
      const r = await tg(env, 'setWebhook', { url: `${url.origin}/tg`, secret_token: await secretOf(env.BOT_TOKEN), allowed_updates: ['message', 'callback_query'] });
      if (!r.ok) return say(`Ulanmadi: ${r.description}`);
      return say(env.CHAT_ID ? 'Bot ulandi, guruh ham kiritilgan. Hammasi tayyor.' : "Bot ulandi. Endi guruhga /id deb yozing va bot bergan raqamni CHAT_ID nomi bilan qo'shing.");
    }
    return new Response(null, { status: 404 });
  },
};
