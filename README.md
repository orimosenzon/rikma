<div dir="rtl">

# רקמה

**משחק אסטרטגיה בדפדפן: מהמדורה הראשונה ועד עידן הבינה המלאכותית. האם החברה שבניתם תחזיק?**

### [▶ לשחק עכשיו](https://orimosenzon.github.io/rikma/)

[![קרב מתוך המשחק](assets/share.jpg)](https://orimosenzon.github.io/rikma/)

חינם, בלי התקנה ובלי הרשמה. עדיף במחשב. משחק מלא נמשך כעשרים דקות, ויש כפתור שקופץ ישר לעידן הבינה המלאכותית. במסך הפתיחה מחכה סרטון הסבר קצר.

## על מה המשחק

חברה היא רקמה של חמישה חוטים: לחם, קהילה, ידע, אמון ומגן. כל חוט נשען על השכנים שלו, וקרע באחד מתפשט הלאה. בחמשת העידנים הראשונים אתם בונים את הרקמה. בשישי, עידן הבינה המלאכותית, היא עומדת במבחן:

- מודלים שהיכולת שלהם בורחת מההבנה שלנו, וממקסמים מטרה שלא בדיוק התכוונו אליה
- רובוטים שמחליפים עובדים, והשאלה מה נשאר לאנשים
- נביא דיגיטלי שאומר לכל אחד בדיוק את מה שהוא צריך לשמוע
- נחילי רחפנים, ומתח שעולה מהר יותר משאפשר לחשוב
- וגם תרופות חדשות, מורה לכל ילד ואנרגיה נקייה

אפשר לחוקק, לשתף פעולה עם עמים אחרים, או לרוץ קדימה לבד. יש תשעה סופים.

## בואו נתווכח

המשחק מביע עמדה: שקיפות, חוקים חכמים ושיתוף פעולה בין מדינות נותנים סיכוי טוב יותר מריצה קדימה, וגם מאיסור גורף. זו עמדה שמובנית בחוקי המשחק, לא תחזית ולא הוכחה. אולי אנחנו טועים. למשל:

- האם אפשר להכריח מעבדות להיות שקופות, כשכל מדינה חוששת להישאר מאחור?
- אם מכונות יעשו את רוב העבודה, האם הכנסה בסיסית תספיק?
- מי יפקח על גוף עולמי שמפקח על כולם?
- איזו סכנה, או איזו תקווה, חסרה במשחק?

**[לדיון הפתוח](https://github.com/orimosenzon/rikma/discussions)**

## יש לכם רעיון? הוא יכול להיכנס למשחק, עם השם שלכם

הדרך הקצרה: הכפתור **"יש לי רעיון למשחק"** במסך הפתיחה. לא צריך חשבון. מי שיש לו חשבון ב-GitHub יכול לכתוב גם [בדיונים](https://github.com/orimosenzon/rikma/discussions), ולשלוח קוד ב-Pull Request.

כל רעיון נקרא לפני שהוא מוצג. רעיון שנכנס למשחק מקבל קרדיט בשני מקומות: ברשימה שבתוך המשחק, ועל הדבר עצמו, כלומר על החוק, המבנה, האירוע או הסוף שיצא ממנו. הרשימה נמצאת ב-[js/credits.js](js/credits.js).

## לקוד

JavaScript בלי שלב בנייה, עם Three.js. כדי להריץ אצלכם:

</div>

```
git clone https://github.com/orimosenzon/rikma.git && cd rikma
python3 tools/serve.py 8802     # http://127.0.0.1:8802
node tools/test_core.mjs 8      # game balance, about 6 minutes
```

<div dir="rtl">

- `js/data.js` תוכן: מבנים, תגליות, חוקים וסופים. `js/events.js` אירועים והכרעות. כאן נכנסים רוב הרעיונות
- `js/sim.js` מנוע הסימולציה, `js/bots.js` היריבים, `js/gfx/` הגרפיקה, `server/` תיבת הרעיונות
- התכנון המלא ב-[DESIGN.md](DESIGN.md)

## קרדיטים ורישיון

הרעיון והכיוון: עדי שרייבמן ואורי מוסנזון. התכנות, הציור והמוזיקה: קלוד (Claude Code), לפי ההנחיות שלהם. החומרים המצולמים והצמחים: [Poly Haven](https://polyhaven.com). גוף האדם, התנועות, הסוס והפרה: [Quaternius](https://quaternius.com). כולם CC0, [הפירוט כאן](tools/assets/README.md). המנוע הגרפי: [Three.js](https://threejs.org), ברישיון MIT.

© 2026 עדי שרייבמן ואורי מוסנזון. קוד פתוח ברישיון GNU GPL גרסה 3 ומעלה (GPL-3.0-or-later). הטקסט המלא ב-[LICENSE](LICENSE).

</div>

---

**In English:** Rikma ("weave") is a free browser strategy game, in Hebrew, that runs from the first campfire to the age of AI. A society is woven from five threads: bread, community, knowledge, trust and defence. The AI age tests whether the weave holds. Ideas are welcome in [Discussions](https://github.com/orimosenzon/rikma/discussions), and ideas that make it into the game are credited inside it.
