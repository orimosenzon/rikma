#!/usr/bin/env python3
"""ניהול תיבת הרעיונות (צריך להיות מחובר: npx wrangler login).

    python3 tools/ideas.py                    # מה מחכה לאישור
    python3 tools/ideas.py all | log          # הכול | היומן: מה התקבל, מה נדחה ולמה
    python3 tools/ideas.py show 7 ["תשובה"]   # להציג בלוח
    python3 tools/ideas.py in 7 ["תשובה"]     # נכנס למשחק. להוסיף גם שורה ל-js/credits.js
    python3 tools/ideas.py hide 7             # לא להציג
"""
import json, subprocess, sys
from pathlib import Path
SERVER = Path(__file__).resolve().parent.parent / 'server'
STATUS = {'show': 'shown', 'in': 'in', 'hide': 'hidden'}
HE = {'new': 'מחכה לאישור', 'shown': 'בלוח', 'in': 'במשחק', 'hidden': 'מוסתר'}

def sql(q):
    r = subprocess.run(['npx', '--yes', 'wrangler', 'd1', 'execute', 'rikma-ideas', '--remote', '--json', '--command', q], cwd=SERVER, capture_output=True, text=True)
    if r.returncode: sys.exit(r.stdout + r.stderr)
    return json.loads(r.stdout[r.stdout.index('['):])[0]

def main(a):
    cmd = a[0] if a else 'new'
    if cmd in STATUS:
        note = f", note = '{a[2].replace(chr(39), chr(39) * 2)}'" if len(a) > 2 else ''
        n = sql(f"UPDATE ideas SET status = '{STATUS[cmd]}'{note} WHERE id = {int(a[1])}")['meta']['changes']
        return print(f'רעיון {a[1]}: {HE[STATUS[cmd]]}' if n else f'אין רעיון {a[1]}')
    if cmd == 'log':
        for r in sql('SELECT * FROM log ORDER BY at DESC LIMIT 60')['results']: print(r['at'][:16].replace('T', ' '), r['what'], r['detail'])
        return
    if cmd not in ('new', 'all'): sys.exit(__doc__)
    rows = sql('SELECT * FROM ideas' + ('' if cmd == 'all' else " WHERE status = 'new'") + ' ORDER BY id')['results']
    for r in rows: print(f"\n#{r['id']}  {r['created'][:16].replace('T', ' ')}  {r['name'] or 'בעילום שם'}  [{HE[r['status']]}]\n{r['text']}" + (f"\nתשובה: {r['note']}" if r['note'] else ''))
    print(f'\n{len(rows)} רעיונות' if rows else 'אין רעיונות חדשים')

main(sys.argv[1:])
