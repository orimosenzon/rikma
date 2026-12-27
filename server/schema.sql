CREATE TABLE IF NOT EXISTS ideas (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  text    TEXT NOT NULL,
  name    TEXT NOT NULL DEFAULT '',        -- השם לקרדיט, כפי שנכתב. ריק = בעילום שם
  created TEXT NOT NULL,
  status  TEXT NOT NULL DEFAULT 'new',     -- new: מחכה לאישור | shown: מוצג בלוח | in: נכנס למשחק | hidden: לא מוצג
  note    TEXT NOT NULL DEFAULT '',        -- תשובה שמוצגת ליד הרעיון
  ip      TEXT                             -- גיבוב עם מלח, רק להגבלת קצב. נמחק אחרי יומיים
);
CREATE INDEX IF NOT EXISTS ideas_status ON ideas (status, id);
-- יומן: מה התקבל ומה נדחה ולמה. בלי תוכן ובלי כתובות
CREATE TABLE IF NOT EXISTS log (at TEXT NOT NULL, what TEXT NOT NULL, detail TEXT NOT NULL DEFAULT '');
