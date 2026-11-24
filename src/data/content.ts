/** Shared bilingual content: timeline, key numbers, press, funders. */
import type { L } from './projects';

export const stats: { value: string; label: L }[] = [
  { value: '2003', label: { he: 'שנת הייסוד – יותר משני עשורים של עשייה', en: 'Founded – over two decades of work' } },
  { value: '2,000+', label: { he: 'בוגרים שהושמו בהתמחויות בעיר', en: 'Graduates placed in city internships' } },
  { value: '65%', label: { he: 'מהמתמחים נשארו בעיר, לעומת 38% בממוצע', en: 'Of interns stayed in the city, vs. 38% average' } },
  { value: '~50', label: { he: 'קהילות צעירים שהוקמו בשכונות', en: 'Young communities built in neighborhoods' } },
  { value: '130', label: { he: 'יוצרים קבועים במתחם עוגן אחד', en: 'Resident creators in a single anchor hub' } },
  { value: '×5', label: { he: 'גידול בתקציב הצעירים העירוני', en: 'Growth in the municipal youth budget' } },
];

export const timeline: { years: string; title: L; text: L }[] = [
  {
    years: '2003',
    title: { he: 'נקודת אור בעיר שמתרוקנת', en: 'A light in an emptying city' },
    text: {
      he: 'בשלהי האינתיפאדה השנייה, כשמרכז ירושלים שומם וצעירים עוזבים, קבוצת סטודנטים מהאוניברסיטה העברית מקימה את רוח חדשה – יחד עם אנשי עסקים ירושלמים ובראשם ניר ברקת כיו"ר. המייסדים: יקיר שגב, רועי פולקמן ועוד.',
      en: 'At the tail end of the Second Intifada, with downtown Jerusalem deserted and young people leaving, a group of Hebrew University students founds New Spirit – together with Jerusalem businesspeople led by Nir Barkat as chair. Founders include Yakir Segev and Roy Folkman.',
    },
  },
  {
    years: '2003–2005',
    title: { he: '1,000 סטודנטים בשנה וחצי', en: '1,000 students in 18 months' },
    text: {
      he: 'אירועי תרבות, התנדבות ו"פרויקט המתמחים" מחברים כ-1,000 סטודנטים לעיר – בתקציב של כחצי מיליון ש"ח בשנה.',
      en: 'Cultural events, volunteering and the Interns Project connect some 1,000 students to the city – on an annual budget of about half a million shekels.',
    },
  },
  {
    years: '2005–2007',
    title: { he: 'כניסה למרחב הציבורי', en: 'Entering the public arena' },
    text: {
      he: 'הגרעין המייסד נבחר להנהגת אגודת הסטודנטים באוניברסיטה העברית, מכניס אליה אג׳נדה ירושלמית ומאחד את אגודות הסטודנטים ובתי הספר לאמנות בעיר למינהלת משותפת.',
      en: 'The founding core is elected to lead the Hebrew University Student Union, brings a Jerusalem agenda into it and unites the city’s student unions and art schools in a joint council.',
    },
  },
  {
    years: '2007–2008',
    title: { he: 'קהילות צעירים ותוכנית ארצית', en: 'Young communities & a national program' },
    text: {
      he: 'מבצעי התנדבות מתחלפים בקהילות צעירים שמתיישבות בשכונות. פרויקט המתמחים הופך לתוכנית ארצית ומועבר לקרן רוטשילד-קיסריה.',
      en: 'Volunteering drives give way to young communities settling in neighborhoods. The Interns Project becomes a national program and is handed over to the Rothschild Caesarea Foundation.',
    },
  },
  {
    years: '2008–2014',
    title: { he: 'מהשטח אל המדיניות', en: 'From the field to policy' },
    text: {
      he: 'התקציב גדל מ-1.4 לכ-7 מיליון ש"ח. העירייה מקימה רשות צעירים ומרכז צעירים, מגדילה פי 5 את תקציב הצעירים ומאמצת את מודל "שכונה צעירה". ב-2012 נבלמת לראשונה מגמת ההגירה השלילית של צעירים.',
      en: 'The budget grows from 1.4 to about 7 million shekels. The municipality establishes a Youth Authority and Youth Center, multiplies its youth budget fivefold and adopts the “Young Neighborhood” model. In 2012 the negative migration of young people slows for the first time.',
    },
  },
  {
    years: '2015–2020',
    title: { he: 'המעמד היצירתי ומתחמי העוגן', en: 'The creative class & anchor hubs' },
    text: {
      he: 'רשתות מקצועיות, אקסלרטורים ליוצרים, וב-2016 – בית אליאנס: 2,500 מ"ר ו-130 יוצרים בלב מחנה יהודה. ב-2018 נפתח ריסטריט.',
      en: 'Professional networks, creator accelerators, and in 2016 – Beit Alliance: 2,500 m² and 130 creators in the heart of Mahane Yehuda. RE:STREET opens in 2018.',
    },
  },
  {
    years: '2021–2023',
    title: { he: 'בית רוח חדשה', en: 'Beit Ruach Hadasha' },
    text: {
      he: 'מרכז הדגל נפתח במתחם שערי צדק ההיסטורי ברחוב יפו. ב-2023 המתחמים מועברים לשותפים – המרחב החברתי וקרן ליכטאג – שממשיכים את הפעילות.',
      en: 'The flagship center opens in the historic Shaarei Tzedek complex on Jaffa Street. In 2023 the hubs are handed over to partners – Social Space and the Leichtag Foundation – who continue the activity.',
    },
  },
  {
    years: '2026',
    title: { he: 'המפעל והיוזמה הלאומית', en: 'HaMiffal & the national initiative' },
    text: {
      he: 'המפעל – בית אמנות שפועל מאז 2015 בבית היסטורי ברחוב המערביים – הוא היום פרויקט הדגל. על בסיס המודל שלו, רוח חדשה מובילה הקמה של רשת ארצית של מרכזי תרבות השתתפותיים – והצעדים הראשונים כבר מתבצעים באופקים ובקריית שמונה.',
      en: 'HaMiffal – an arts house operating since 2015 in a historic building on HaMa’aravim Street – is now the flagship. Building on its model, New Spirit is leading the creation of a national network of participatory cultural centers – with first steps already under way in Ofakim and Kiryat Shmona.',
    },
  },
];

export const policyWins: L[] = [
  { he: 'הקמת רשות צעירים עירונית בירושלים', en: 'Establishment of a municipal Youth Authority in Jerusalem' },
  { he: 'הקמת מרכז צעירים עירוני למשפחות צעירות', en: 'A municipal youth center for young families' },
  { he: 'הגדלת תקציב הצעירים העירוני פי 5', en: 'A fivefold increase in the municipal youth budget' },
  { he: 'מיסוד מודל "שכונה צעירה" ותקצוב קהילות צעירות', en: 'Institutionalizing the “Young Neighborhood” model and funding young communities' },
  { he: 'סבסוד מנויי סטודנטים במוסדות התרבות בעיר', en: 'Subsidized student subscriptions at city cultural institutions' },
  { he: 'פרויקט המתמחים הפך לתוכנית ארצית ("הדבר הבא")', en: 'The Interns Project became a national program (“HaDavar HaBa”)' },
];

export interface PressItem {
  outlet: L;
  date: L;
  title: string;
  lang: 'he' | 'en';
  url: string;
}

/** כתבו עלינו – מקור: ויקיפדיה העברית, ערכי "רוח חדשה" ו"המפעל (מרכז אמנות)" */
export const press: PressItem[] = [
  { outlet: { he: 'הארץ', en: 'Haaretz' }, date: { he: 'ספטמבר 2026', en: 'September 2026' }, title: 'עשור ל"המפעל" הירושלמי: "אין מצב שמישהו ירצה להופיע בעירום ונגיד לו לא"', lang: 'he', url: 'https://www.haaretz.co.il/000001a0-3ece-d2a0-a3b8-bfdeb0ea0000' },
  { outlet: { he: 'מגזין מוזיאון ישראל', en: 'Israel Museum Magazine' }, date: { he: '', en: '' }, title: 'בית ריק – המפעל: אמנות כמחוללת ציבוריות (נטע מייזלס)', lang: 'he', url: 'https://museum.imj.org.il/magazine/?p=5196' },
  { outlet: { he: 'פורטפוליו', en: 'Portfolio' }, date: { he: 'ספטמבר 2017', en: 'September 2017' }, title: 'המפעל: בית ריק מלא בלב ירושלים', lang: 'he', url: 'https://www.prtfl.co.il/archives/97225' },
  { outlet: { he: 'וואלה', en: 'Walla' }, date: { he: 'ינואר 2017', en: 'January 2017' }, title: '"להפוך את ירושלים לעיר בירה שדומה לוושינגטון"', lang: 'he', url: 'https://finance.walla.co.il/item/3029030' },
  { outlet: { he: 'nrg / מקור ראשון', en: 'nrg / Makor Rishon' }, date: { he: 'מאי 2017', en: 'May 2017' }, title: '"בית החולמים" הפך את הקהילות היוצרות בירושלים למציאות', lang: 'he', url: 'https://www.makorrishon.co.il/nrg/online/1/ART2/879/440.html' },
  { outlet: { he: 'הארץ', en: 'Haaretz' }, date: { he: 'מאי 2017', en: 'May 2017' }, title: 'כל אנשי ה"נשיא של כבוד": העמותה שברקת עזב עם היבחרו נשארה קרובה לצלחת', lang: 'he', url: 'https://www.haaretz.co.il/1.4087591' },
  { outlet: { he: 'Xnet (ynet)', en: 'Xnet (ynet)' }, date: { he: 'דצמבר 2016', en: 'December 2016' }, title: 'הבניינים הטובים של 2016 בישראל: תרבות לפני מזומנים בבית "אליאנס"', lang: 'he', url: 'https://xnet.ynet.co.il/articles/0,7340,L-4895209,00.html' },
  { outlet: { he: 'mako', en: 'mako' }, date: { he: 'אוגוסט 2016', en: 'August 2016' }, title: 'הדברים הכי מגניבים שקורים ממש עכשיו בירושלים', lang: 'he', url: 'https://www.mako.co.il/travel-israel/100_reasons_Jerusalem/Article-da09db15cc55651006.htm' },
  { outlet: { he: 'אייס', en: 'ice' }, date: { he: 'מרץ 2016', en: 'March 2016' }, title: 'עד שהתכניות ייצאו לדרך: יזמים תרמו זמנית מתחם בירושלים', lang: 'he', url: 'https://www.ice.co.il/media/news/article/426104' },
  { outlet: { he: 'מעריב', en: 'Maariv' }, date: { he: 'דצמבר 2015', en: 'December 2015' }, title: 'אח"מים בשוק! מי תמך ובילה במחנה יהודה?', lang: 'he', url: 'https://www.maariv.co.il/news/israel/Article-515955' },
  { outlet: { he: 'TheMarker', en: 'TheMarker' }, date: { he: 'מרץ 2012', en: 'March 2012' }, title: '"תארגנו לנו מחיר – ונביא אנשים": כך יוצרים לעצמם צעירים דיור בר השגה', lang: 'he', url: 'https://www.themarker.com/1.1660196' },
  { outlet: { he: 'כלכליסט', en: 'Calcalist' }, date: { he: 'ספטמבר 2009', en: 'September 2009' }, title: '"ירושלים היא לא רק דת"', lang: 'he', url: 'https://www.calcalist.co.il/articles/0,7340,L-3360476,00.html' },
  { outlet: { he: 'כל זכות', en: 'Kol Zchut' }, date: { he: '', en: '' }, title: 'פרויקט המתמחים של רוח חדשה לסטודנטים תושבי ירושלים', lang: 'he', url: 'https://www.kolzchut.org.il/he/%D7%A4%D7%A8%D7%95%D7%99%D7%A7%D7%98_%D7%94%D7%9E%D7%AA%D7%9E%D7%97%D7%99%D7%9D_%D7%A9%D7%9C_%D7%A8%D7%95%D7%97_%D7%97%D7%93%D7%A9%D7%94_%D7%9C%D7%A1%D7%98%D7%95%D7%93%D7%A0%D7%98%D7%99%D7%9D_%D7%AA%D7%95%D7%A9%D7%91%D7%99_%D7%99%D7%A8%D7%95%D7%A9%D7%9C%D7%99%D7%9D' },
];

/** שותפים ותומכים לאורך השנים (לפי מסמכי העמותה) */
export const funders: L[] = [
  { he: 'הרשות לפיתוח ירושלים (הרל"י)', en: 'Jerusalem Development Authority' },
  { he: 'עיריית ירושלים', en: 'Jerusalem Municipality' },
  { he: 'מפעל הפיס', en: 'Mifal HaPais' },
  { he: 'משרדי ממשלה', en: 'Government ministries' },
  { he: '8 פדרציות יהודיות בצפון אמריקה', en: '8 Jewish Federations in North America' },
  { he: 'קרן רוטשילד-קיסריה', en: 'Rothschild Caesarea Foundation' },
  { he: 'קרן שוסטרמן', en: 'Schusterman Foundation' },
  { he: 'קרן ליכטאג', en: 'Leichtag Foundation' },
  { he: 'קרן משפחת ג׳ייקובסון', en: 'Jacobson Family Foundation' },
  { he: 'קרן ראסל ברי', en: 'Russell Berrie Foundation' },
  { he: 'ג׳ף שוורץ', en: 'Jeff Swartz' },
  { he: 'ישראל קנדה', en: 'Israel Canada' },
  { he: 'JTLV', en: 'JTLV' },
  { he: 'המרחב החברתי', en: 'Social Space' },
];

/** ארגונים שותפים – מוצגים עם קישור לאתר (אם יש) בדף הבית ובעמוד הרשת הארצית */
export const partnerOrgs: { name: L; text: L; url?: string }[] = [
  {
    name: { he: 'המפעל', en: 'HaMiffal' },
    text: {
      he: 'בית לאמנות, מפגש ויצירה בבית היסטורי מהמאה ה-19 בלב ירושלים – פרויקט הדגל של רוח חדשה.',
      en: 'A home for art, encounter and creation in a 19th-century historic house in the heart of Jerusalem – New Spirit’s flagship.',
    },
    url: 'https://hamiffal.com/',
  },
  {
    name: { he: 'יוזמת סמדר', en: 'Yozmat Smadar' },
    text: {
      he: 'יוזמה קהילתית-תרבותית בלב סמדר, רחוב לויד ג׳ורג׳ 4 בירושלים: פסטיבל סמדר, מרחב פתוח ליצירה קהילתית, נוער סמדר, מועדון לילדים וחממה סטודנטיאלית.',
      en: 'A community cultural initiative at Lev Smadar, 4 Lloyd George St., Jerusalem: the Smadar Festival, an open space for community creation, Smadar Youth, a children’s club and a student incubator.',
    },
    url: 'https://www.yozmatsmadar.com/',
  },
  {
    name: { he: 'קואליציית הארגונים הירושלמית', en: 'The Jerusalem Organizations Coalition' },
    text: {
      he: 'קואליציה של ארגונים ירושלמיים הפועלים יחד למען העיר. רוח חדשה שותפה בה.',
      en: 'A coalition of Jerusalem organizations working together for the city, of which New Spirit is a partner.',
    },
  },
];
