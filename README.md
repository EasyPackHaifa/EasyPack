# EasyPack – אתר גיוס נהגי חלוקה

אתר React + Vite בעברית (RTL), עם טופס מועמדות מותאם אישית. הטופס נשלח לכתובת דוא"ל דרך Formspree, ללא שרת או מסד נתונים.

## 1. לפני שמתחילים

צריך:
- חשבון GitHub.
- חשבון Cloudflare.
- חשבון Formspree.
- כתובת דוא"ל שאליה תרצו לקבל את הפניות.

## 2. חיבור הטופס ל-Formspree

1. היכנסו ל-[Formspree](https://formspree.io/) ופתחו חשבון.
2. צרו Form חדש ובחרו לקבל submissions בדוא"ל הרצוי.
3. Formspree יציג endpoint שנראה כך: `https://formspree.io/f/xxxxxxxx`.
4. בתיקיית הפרויקט, שכפלו את `.env.example` לקובץ בשם `.env` (או הגדירו משתני סביבה בממשק Cloudflare).
5. הגדירו את `VITE_FORMSPREE_ENDPOINT` לכתובת שקיבלתם.
6. שמרו ושלחו טופס בדיקה. ייתכן ש-Formspree יבקש לאמת את כתובת הדוא"ל.

**חשוב:** הקובץ `.env` אינו נכנס ל-Git בזכות `.gitignore`. כתובת Formspree שמוטמעת בפרונטאנד גלויה למבקרים, ולכן אין לשים בה סיסמה או מפתח סודי. אם בעתיד תרצו הגנה מתקדמת יותר, אפשר להעביר את השליחה ל-Cloudflare Worker.

## 3. הגדרת WhatsApp (אופציונלי)

אם רוצים להציג באתר כפתור WhatsApp:
1. פתחו את `.env`.
2. הגדירו `VITE_WHATSAPP_NUMBER` למספר של אבא בפורמט בינלאומי, ספרות בלבד, בלי `+` ובלי אפס מוביל. לדוגמה, מספר ישראלי שמתחיל ב-050 יירשם עם `97250...`.
3. אם לא מגדירים מספר, כפתור WhatsApp לא יוצג.

## 4. הרצה מקומית

נדרשת התקנת Node.js (גרסת LTS).

```bash
npm install
npm run dev
```

פתחו את כתובת ה-localhost שמופיעה בטרמינל.

בדיקת build:

```bash
npm run build
npm run preview
```

## 5. העלאה ל-GitHub

אפשר דרך האתר של GitHub:
1. צרו repository חדש בשם `easypack-website`.
2. העלו את קובצי הפרויקט (את התוכן שבתוך התיקייה, לא את קובץ ה-ZIP).
3. ודאו ש-`package.json`, `index.html`, `src/` ו-`.gitignore` נמצאים בשורש ה-repository.
4. **אל תעלו את `.env`**. הוא מיועד לפיתוח מקומי בלבד.

או דרך טרמינל מתוך תיקיית הפרויקט:

```bash
git init
git add .
git commit -m "Initial EasyPack website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/easypack-website.git
git push -u origin main
```

## 6. פריסה ב-Cloudflare Pages דרך GitHub

1. היכנסו ל-[Cloudflare Dashboard](https://dash.cloudflare.com/).
2. בחרו **Workers & Pages**.
3. בחרו **Create application** ואז **Pages**.
4. בחרו **Connect to Git** וחברו את חשבון GitHub.
5. בחרו את repository בשם `easypack-website`.
6. הגדירו:
   - Framework preset: `Vite`
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
7. תחת Environment variables הוסיפו:
   - `VITE_FORMSPREE_ENDPOINT` = כתובת ה-Formspree שלכם
   - `VITE_WHATSAPP_NUMBER` = מספר WhatsApp (אופציונלי)
8. לחצו **Save and Deploy**.

Cloudflare יבנה את האתר וייתן לו כתובת זמנית בסגנון `easypack-website.pages.dev`. בכל `git push` לענף `main`, Cloudflare יבצע build ופריסה אוטומטיים.

**שימו לב:** משתני `VITE_` משולבים בקובצי האתר בזמן build. אחרי שינוי שלהם ב-Cloudflare צריך לבצע redeploy כדי שהשינוי ייכנס לאתר.

## 7. פרטים שכדאי להשלים לפני פרסום

האתר נבנה על בסיס הפרטים שנמסרו, אבל כדאי לאמת ולהשלים:
- כתובת הדוא"ל שאליה יגיעו המועמדויות (ב-Formspree).
- מספר WhatsApp (אם רוצים להציג אותו).
- האם יש דרישות נוספות לרישיון, סוג רכב, שנתון או ביטוח.
- שעות העבודה, אופן התשלום ואופי ההתקשרות. לא הוספנו הבטחות שכר או תנאים שלא נמסרו.
- נוסח פרטיות מתאים לאופן שבו העסק משתמש ושומר את פרטי המועמדים.

## 8. עדכונים

ערכו את הקבצים, עשו commit ו-push ל-GitHub. Cloudflare Pages יפרוס את הגרסה החדשה אוטומטית.

## הערות טכניות

- אין backend ואין database.
- הטופס משתמש ב-Formspree דרך בקשת `fetch` מהדפדפן.
- יש בדיקת שדות בסיסית בדפדפן, אך היא אינה תחליף להגנות נגד spam או לאימות בצד שרת.
- לפני פרסום, מומלץ לבצע שליחת ניסיון אמיתית ולוודא שהמייל מתקבל.
