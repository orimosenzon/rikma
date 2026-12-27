// תיבת הרעיונות של "רקמה".
//   GET  /ideas          הרעיונות שאושרו, מהחדש לישן
//   POST /ideas          {text, name?}  נשמר בסטטוס new, ולא מוצג עד שמישהו מאשר (tools/ideas.py)
// סוד: SALT (npx wrangler secret put SALT), לגיבוב כתובות לצורך הגבלת קצב.
const SITE = 'https://orimosenzon.github.io', LOCAL = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;
const MIN = 10, MAX = 2000, NAME = 60, PER_PERSON = 8, PER_DAY = 400;

const cors = req => { const o = req.headers.get('Origin') || ''; return { 'Access-Control-Allow-Origin': LOCAL.test(o) ? o : SITE, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }; };
const json = (req, body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors(req) } });
const ago = h => new Date(Date.now() - h * 36e5).toISOString();
// תווי בקרה ותווי כיווניות נסתרים יכולים לשבור את הלוח לכולם
const clean = v => (typeof v === 'string' ? v : '').normalize('NFC').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/ {2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
async function hash(v) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)); return [...new Uint8Array(d)].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join(''); }

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });
    if (new URL(req.url).pathname !== '/ideas') return json(req, { error: 'not found' }, 404);
    const log = (what, detail = '') => env.DB.prepare('INSERT INTO log VALUES (?, ?, ?)').bind(new Date().toISOString(), what, String(detail).slice(0, 200)).run().catch(e => console.error('log', e));
    try {
      if (req.method === 'GET') {
        const { results } = await env.DB.prepare("SELECT id, text, name, created, status, note FROM ideas WHERE status IN ('shown', 'in') ORDER BY id DESC LIMIT 200").all();
        return json(req, { ideas: results });
      }
      if (req.method !== 'POST') return json(req, { error: 'method' }, 405);
      if (+req.headers.get('Content-Length') > 20000) { await log('נדחה', 'גוף גדול מדי'); return json(req, { error: 'long' }, 413); }
      const b = await req.json().catch(() => null), text = clean(b?.text), name = clean(b?.name).replace(/\n/g, ' ').slice(0, NAME);
      if (b?.website) { await log('נדחה', 'רובוט'); return json(req, { ok: true }); }   // שדה נסתר שרק רובוטים ממלאים
      if (text.length < MIN) { await log('נדחה', 'קצר'); return json(req, { error: 'short' }, 400); }
      if (text.length > MAX) { await log('נדחה', 'ארוך'); return json(req, { error: 'long' }, 400); }
      if (!env.SALT) throw new Error('SALT חסר');
      const ip = await hash(env.SALT + (req.headers.get('CF-Connecting-IP') || ''));
      await env.DB.prepare('UPDATE ideas SET ip = NULL WHERE ip IS NOT NULL AND created < ?').bind(ago(48)).run();
      const n = await env.DB.prepare('SELECT COUNT(*) AS total, COALESCE(SUM(ip = ?), 0) AS mine FROM ideas WHERE created > ?').bind(ip, ago(24)).first();
      if (n.mine >= PER_PERSON || n.total >= PER_DAY) { await log('נדחה', n.mine >= PER_PERSON ? 'מכסה אישית' : 'מכסה יומית'); return json(req, { error: 'limit' }, 429); }
      const r = await env.DB.prepare('INSERT INTO ideas (text, name, created, ip) VALUES (?, ?, ?, ?)').bind(text, name, new Date().toISOString(), ip).run();
      await log('התקבל', r.meta.last_row_id);
      return json(req, { ok: true, id: r.meta.last_row_id });
    } catch (e) { console.error(e); await log('תקלה', e.message); return json(req, { error: 'server' }, 500); }
  },
};
