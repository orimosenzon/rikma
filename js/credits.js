// מי חשב על מה. כל רעיון שנכנס למשחק מקבל כאן שורה, והשם מופיע גם על הדבר עצמו במשחק.
//   who   השם כפי שבעל הרעיון ביקש שיופיע
//   idea  הרעיון, במשפט אחד
//   at    איפה הוא במשחק: b:מבנה  u:יחידה  law:חוק  disc:תגלית  event:אירוע  end:סוף  g:מד. רשימה, אפשר ריקה
//   n     מספר הרעיון בתיבה, אם הגיע משם
export const IDEAS = [
  { who: 'אורי מוסנזון', idea: 'חובת שקיפות בחוק על חברות הבינה המלאכותית', at: ['law:transparency'] },
  { who: 'אורי מוסנזון', idea: 'נביא שהמכונה יצרה, ורודן שאנשים מתאהבים בו דרך הרשתות', at: ['g:cult', 'event:cult1', 'event:cult2', 'event:cult3', 'end:beloved'] },
  { who: 'אורי מוסנזון', idea: 'רובוטים הומנואידים, ומה נשאר לאנשים כשמחליפים אותם', at: ['b:robots', 'event:layoffs', 'end:superfluous'] },
  { who: 'אורי מוסנזון', idea: 'רחפנים ככלי נשק', at: ['u:drone', 'event:swarmsale', 'event:tension1', 'event:tension2'] },
  { who: 'אורי מוסנזון', idea: 'הכנסה בסיסית לכולם', at: ['law:ubi'] },
  { who: 'אורי מוסנזון', idea: 'ממשל עולמי שקוף שיכול לעצור את המירוץ', at: ['event:govern'] },
];
export const TEAM = 'הרעיון והכיוון: אורי מוסנזון. התכנות, הציור והמוזיקה: קלוד, לפי הנחיות של אורי. החומרים המצולמים: Poly Haven. גוף האדם, התנועות, הסוס והפרה: Quaternius.';

const by = {}; for (const c of IDEAS) for (const a of c.at) (by[a] ??= new Set()).add(c.who);
export const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
/** שורת קרדיט לדבר מסוים במשחק, או מחרוזת ריקה */
export const credit = at => by[at] ? `<span class="by">רעיון: ${esc([...by[at]].join(', '))}</span>` : '';
