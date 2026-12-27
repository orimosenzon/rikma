// "יש לי רעיון": טופס, לוח הרעיונות שאושרו, ומי חשב על מה. השרת: server/worker.js
import { IDEAS, TEAM, esc } from './credits.js';
const API = 'https://rikma-ideas.orimosenzon.workers.dev/ideas', TALK = 'https://github.com/orimosenzon/rikma/discussions', MIN = 10;
const $ = q => document.querySelector(q), draft = { text: '', name: '' }; let sending = false;
const WHY = { short: 'כתבו עוד כמה מילים, כדי שנבין את הרעיון.', long: 'זה ארוך מדי. נסו עד 2,000 תווים.', limit: 'כבר התקבלו היום הרבה רעיונות. נסו שוב מחר.', server: 'משהו השתבש בצד שלנו. הטקסט עדיין כאן, נסו שוב בעוד דקה.', net: 'אין חיבור לשרת. הטקסט עדיין כאן, נסו שוב בעוד דקה.' };

export const page = () => `<div class="sheet cloth ideas"><h2>יש לכם רעיון?</h2><p>סכנה שלא חשבנו עליה, חוק שהיה עוזר, אירוע, מבנה, סוף אחר. מה שנכנס למשחק נכנס עם השם שלכם.</p>
<label>הרעיון<textarea id="idea" rows="4" maxlength="2000" placeholder="מה היה קורה אם...">${esc(draft.text)}</textarea></label>
<label>השם לקרדיט, אם רוצים<input id="who" maxlength="60" autocomplete="name" value="${esc(draft.name)}"></label><input id="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="row"><button class="btn" data-do="send">לשלוח</button><small>כל רעיון נקרא לפני שהוא מוצג. אם יאושר, הטקסט והשם יהיו גלויים לכולם, אז בלי פרטים אישיים.</small></div><p id="said" role="status"></p>
<h3>רעיונות שכבר במשחק</h3><ul>${[...new Set(IDEAS.map(c => c.who))].reverse().map(w => `<li><b>${esc(w)}</b>\n${IDEAS.filter(c => c.who === w).map(c => esc(c.idea)).join('\n')}</li>`).join('')}</ul>
<h3>רעיונות על השולחן</h3><ul id="board"><li>טוענים</li></ul>
<p class="team">${TEAM}</p><p class="team"><a href="${TALK}" target="_blank" rel="noopener">לדיון הפתוח ב-GitHub</a> (צריך חשבון)</p>
<div class="opts"><button class="btn alt" data-do="close">לחזור</button></div></div>`;

const keep = () => { if ($('#idea')) { draft.text = $('#idea').value; draft.name = $('#who').value; } };
document.addEventListener('input', keep);
const say = (t, bad) => { const el = $('#said'); if (el) { el.textContent = t; el.className = bad ? 'bad' : 'good'; } };

export async function board() {
  let h; try { const r = await fetch(API); if (!r.ok) throw r.status; const { ideas } = await r.json(); h = ideas.map(i => `<li><b>${esc(i.name || 'בעילום שם')}</b> ${esc(i.text)}${i.status === 'in' ? ' <span class="tag">נכנס למשחק</span>' : ''}${i.note ? `<em>${esc(i.note)}</em>` : ''}</li>`).join('') || '<li>עוד אין. הרעיון שלכם יכול להיות הראשון.</li>'; } catch { h = '<li>לא הצלחנו לטעון את הרעיונות כרגע.</li>'; }
  if ($('#board')) $('#board').innerHTML = h;
}

export async function send() {
  if (sending) return; keep(); if (draft.text.trim().length < MIN) return say(WHY.short, true);
  sending = true; const b = $('[data-do=send]'); b.classList.add('off'); say('שולחים');
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...draft, website: $('#website')?.value || '' }) }), o = await r.json().catch(() => ({}));
    if (r.ok) { draft.text = ''; if ($('#idea')) $('#idea').value = ''; say(o.id ? `תודה! זה רעיון מספר ${o.id}. אחרי אישור הוא יופיע כאן.` : 'תודה!'); } else say(WHY[o.error] || WHY.server, true);
  } catch { say(WHY.net, true); }
  sending = false; b.classList.remove('off');
}
