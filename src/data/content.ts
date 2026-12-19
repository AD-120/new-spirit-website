/** Shared bilingual content: key numbers, timeline, policy change, press, partners. */
import type { L } from './projects';

/**
 * נתונים מרכזיים – כל נתון מוצמד לטווח שנים ולמקור.
 * TODO (להשלמה ע"י העמותה): נתוני 2015–2026 – סך מ"ר שהושמש בכלל המתחמים, מספר יוצרים ועסקים
 * פעילים במתחמים ובריסטריט, תנועת מבקרים שנתית ומינוף תקציבי מול המגזר הפרטי והפילנתרופי.
 */
export const stats: { value: string; label: L; source: L }[] = [
  {
    value: '23',
    label: { he: 'שנות פעולה עירונית בירושלים', en: 'years of urban action in Jerusalem' },
    source: { he: '2003–2026', en: '2003–2026' },
  },
  {
    value: '3',
    label: { he: 'נכסי עוגן היסטוריים שהושמשו – בשלושה מודלים נדל"ניים שונים', en: 'historic anchor properties activated – in three different real-estate models' },
    source: { he: 'בית אליאנס, יפו 161, המפעל · 2015–2026', en: 'Beit Alliance, 161 Jaffa, HaMiffal · 2015–2026' },
  },
  {
    value: '2,500',
    label: { he: 'מ"ר בבית אליאנס, עם 130 יוצרים ועסקים קבועים', en: 'm² at Beit Alliance, home to 130 resident creators and businesses' },
    source: { he: '2016–2023 · נתוני העמותה', en: '2016–2023 · New Spirit data' },
  },
  {
    value: '65%',
    label: { he: 'מבוגרי פרויקט המתמחים נשארו בירושלים, לעומת כ-38% מכלל הסטודנטים', en: 'of Interns Project graduates stayed in Jerusalem, vs. about 38% of all students' },
    source: { he: '2,000+ בוגרים · 2003–2014 · נתוני העמותה', en: '2,000+ graduates · 2003–2014 · New Spirit data' },
  },
  {
    value: '×5',
    label: { he: 'גידול בתקציב הצעירים של עיריית ירושלים', en: 'growth in the Jerusalem Municipality’s youth budget' },
    source: { he: '2008–2014 · מסמכי העמותה', en: '2008–2014 · New Spirit records' },
  },
  {
    value: '~50',
    label: { he: 'קהילות וקבוצות משימה שכונתיות, כ-700 משתתפים', en: 'neighborhood communities and task groups, about 700 participants' },
    source: { he: '2007–2016 · נתוני העמותה', en: '2007–2016 · New Spirit data' },
  },
];

/** ציר התפתחות ארגוני – שלושה שלבים */
export const stages: { years: string; title: L; text: L }[] = [
  {
    years: '2003–2014',
    title: { he: 'תשתיות צעירים ומדיניות עירונית', en: 'Youth infrastructure & municipal policy' },
    text: {
      he: 'קהילות שכונתיות, תוכנית תעסוקה לבוגרים ורשתות מקצועיות – שהוטמעו כמדיניות: רשות צעירים, מרכז צעירים ו"שכונה צעירה".',
      en: 'Neighborhood communities, a graduate employment program and professional networks – embedded as policy: a Youth Authority, a Youth Center and “Young Neighborhood”.',
    },
  },
  {
    years: '2015–2023',
    title: { he: 'השמשת מבני ענק ורחובות מסחריים', en: 'Activating large buildings & commercial streets' },
    text: {
      he: 'שימושי ביניים בנכסים היסטוריים ובמרכז העיר בשותפות יזמי נדל"ן, העירייה והרל"י – בית אליאנס, יפו 161, ריסטריט והמפעל.',
      en: 'Interim use of historic and downtown properties with real-estate developers, the municipality and the Jerusalem Development Authority – Beit Alliance, 161 Jaffa, RE:STREET and HaMiffal.',
    },
  },
  {
    years: '2024–2026',
    title: { he: 'מעבדת פיתוח עירוני משולבת', en: 'An integrated urban development lab' },
    text: {
      he: 'שילוב ארבעת צירי ההתערבות לחבילות מותאמות לכל עיר ומרחב – בירושלים ובליווי רשויות וגופים מקומיים.',
      en: 'Combining the four intervention axes into packages tailored to each city and area – in Jerusalem and in support of local authorities and bodies.',
    },
  },
];

export const timeline: { years: string; title: L; text: L }[] = [
  {
    years: '2003',
    title: { he: 'הקמה בעיצומו של משבר עירוני', en: 'Founded amid an urban crisis' },
    text: {
      he: 'בשלהי האינתיפאדה השנייה, כשמרכז ירושלים מתרוקן וצעירים עוזבים, קבוצת סטודנטים מהאוניברסיטה העברית ואנשי עסקים ירושלמים מקימים את רוח חדשה. יו"ר העמותה הראשון: ניר ברקת; בין המייסדים: יקיר שגב ורועי פולקמן.',
      en: 'At the end of the Second Intifada, as downtown Jerusalem empties and young people leave, Hebrew University students and Jerusalem businesspeople found New Spirit. First chair: Nir Barkat; founders include Yakir Segev and Roy Folkman.',
    },
  },
  {
    years: '2003–2008',
    title: { he: 'תעסוקה כמנוע להישארות', en: 'Employment as a retention engine' },
    text: {
      he: 'פרויקט המתמחים – הראשון מסוגו בישראל – מחבר סטודנטים למעסיקים בעיר, מורחב לתוכנית ארצית ומועבר לקרן רוטשילד-קיסריה ("הדבר הבא").',
      en: 'The Interns Project – the first of its kind in Israel – connects students with city employers, scales into a national program and is handed over to the Rothschild Caesarea Foundation (“HaDavar HaBa”).',
    },
  },
  {
    years: '2007–2014',
    title: { he: 'מהשטח אל המדיניות', en: 'From the field to policy' },
    text: {
      he: 'קהילות שכונתיות ו"עושים שכונה" עם הרל"י. עיריית ירושלים מקימה רשות צעירים ומרכז צעירים, מגדילה פי 5 את תקציב הצעירים ומאמצת את מודל "שכונה צעירה".',
      en: 'Neighborhood communities and “Osim Shchuna” with the Jerusalem Development Authority. The municipality establishes a Youth Authority and Youth Center, multiplies the youth budget fivefold and adopts the “Young Neighborhood” model.',
    },
  },
  {
    years: '2015–2018',
    title: { he: 'כלכלה יצירתית ונכסי עוגן', en: 'Creative economy & anchor properties' },
    text: {
      he: 'המפעל נפתח בבית היסטורי בבעלות העירייה (2015). בית אליאנס – 2,500 מ"ר בשוק מחנה יהודה בשותפות JTLV (2016). ריסטריט במרכז העיר (2018).',
      en: 'HaMiffal opens in a municipally owned historic house (2015). Beit Alliance – 2,500 m² in Mahane Yehuda market with JTLV (2016). RE:STREET downtown (2018).',
    },
  },
  {
    years: '2021–2023',
    title: { he: 'שימוש ביניים ביפו 161 והעברת מקל', en: 'Interim use at 161 Jaffa & handover' },
    text: {
      he: 'בית רוח חדשה נפתח במתחם שערי צדק ההיסטורי בשותפות ישראל קנדה. ב-2023 המתחמים מועברים להפעלת קבע: יפו 161 למרחב החברתי, ריסטריט לקרן ליכטאג.',
      en: 'Beit Ruach Hadasha opens in the historic Shaarei Tzedek complex with Israel Canada. In 2023 the hubs move to permanent operators: 161 Jaffa to Social Space, RE:STREET to the Leichtag Foundation.',
    },
  },
  {
    years: '2024–2026',
    title: { he: 'מעבדה לפעולה עירונית', en: 'A lab for urban action' },
    text: {
      he: 'המפעל פועל כמוסד תרבות קבוע. רוח חדשה מפתחת את הדור הבא של מיזמי העירוניות בירושלים ומלווה רשויות וגופים מקומיים בגליל העליון ובנגב המערבי.',
      en: 'HaMiffal operates as a permanent cultural institution. New Spirit is developing the next generation of urban projects in Jerusalem and supporting local authorities and bodies in the Upper Galilee and the western Negev.',
    },
  },
];

/** שינינו את סדר היום – הישגי מדיניות */
export const policyWins: { title: L; text: L }[] = [
  {
    title: { he: 'רשות הצעירים של ירושלים', en: 'Jerusalem’s Youth Authority' },
    text: { he: 'הקמת רשות עירונית ייעודית שאחראית על תחום הצעירים בעירייה.', en: 'A dedicated municipal authority responsible for young adults.' },
  },
  {
    title: { he: 'מרכז צעירים למשפחות', en: 'A Youth Center for young families' },
    text: { he: 'מרכז עירוני למשפחות צעירות, בניהול מנכ"ל העמותה לשעבר.', en: 'A municipal center for young families, led by a former New Spirit CEO.' },
  },
  {
    title: { he: 'תקציב צעירים ×5', en: 'Youth budget ×5' },
    text: { he: 'הגדלת תקציב הצעירים העירוני פי חמישה (2008–2014).', en: 'A fivefold increase in the municipal youth budget (2008–2014).' },
  },
  {
    title: { he: 'מודל "שכונה צעירה"', en: 'The “Young Neighborhood” model' },
    text: { he: 'מיסוד ותקצוב קהילות צעירות בשכונות, כולל במסגרת תקציבי הרל"י.', en: 'Institutionalized funding for young neighborhood communities, including in Jerusalem Development Authority budgets.' },
  },
  {
    title: { he: 'תוכנית תעסוקה ארצית', en: 'A national employment program' },
    text: { he: 'פרויקט המתמחים הפך לתוכנית "הדבר הבא" של קרן רוטשילד-קיסריה.', en: 'The Interns Project became the Rothschild Caesarea Foundation’s “HaDavar HaBa”.' },
  },
  {
    title: { he: 'מנויי סטודנטים לתרבות', en: 'Student culture subscriptions' },
    text: { he: 'סבסוד עירוני של מנויי סטודנטים במוסדות התרבות, על בסיס מודל שהעמותה הפעילה.', en: 'Municipal subsidy of student subscriptions at cultural institutions, based on a model New Spirit ran.' },
  },
];

export interface PressItem {
  outlet: L;
  date: L;
  title: string;
  lang: 'he' | 'en';
  url: string;
  /** מוצג בתחתית עמוד "אודות" */
  featured?: boolean;
}

/**
 * כתבו עלינו – ארכיון (עמוד משני, מקושר מהפוטר).
 * TODO: להחליף/להוסיף 3–4 כתבות מהעיתונות הכלכלית (דה-מרקר, כלכליסט, גלובס) על בית אליאנס, יפו 161 או ריסטריט.
 */
export const press: PressItem[] = [
  { outlet: { he: 'וואלה', en: 'Walla' }, date: { he: 'ינואר 2017', en: 'January 2017' }, title: '"להפוך את ירושלים לעיר בירה שדומה לוושינגטון"', lang: 'he', url: 'https://finance.walla.co.il/item/3029030', featured: true },
  { outlet: { he: 'Xnet (ynet)', en: 'Xnet (ynet)' }, date: { he: 'דצמבר 2016', en: 'December 2016' }, title: 'הבניינים הטובים של 2016 בישראל: תרבות לפני מזומנים בבית "אליאנס"', lang: 'he', url: 'https://xnet.ynet.co.il/articles/0,7340,L-4895209,00.html', featured: true },
  { outlet: { he: 'TheMarker', en: 'TheMarker' }, date: { he: 'מרץ 2012', en: 'March 2012' }, title: '"תארגנו לנו מחיר – ונביא אנשים": כך יוצרים לעצמם צעירים דיור בר השגה', lang: 'he', url: 'https://www.themarker.com/1.1660196', featured: true },
  { outlet: { he: 'כלכליסט', en: 'Calcalist' }, date: { he: 'ספטמבר 2009', en: 'September 2009' }, title: '"ירושלים היא לא רק דת"', lang: 'he', url: 'https://www.calcalist.co.il/articles/0,7340,L-3360476,00.html', featured: true },
  { outlet: { he: 'nrg / מקור ראשון', en: 'nrg / Makor Rishon' }, date: { he: 'מאי 2017', en: 'May 2017' }, title: '"בית החולמים" הפך את הקהילות היוצרות בירושלים למציאות', lang: 'he', url: 'https://www.makorrishon.co.il/nrg/online/1/ART2/879/440.html' },
  { outlet: { he: 'mako', en: 'mako' }, date: { he: 'אוגוסט 2016', en: 'August 2016' }, title: 'הדברים הכי מגניבים שקורים ממש עכשיו בירושלים', lang: 'he', url: 'https://www.mako.co.il/travel-israel/100_reasons_Jerusalem/Article-da09db15cc55651006.htm' },
  { outlet: { he: 'אייס', en: 'ice' }, date: { he: 'מרץ 2016', en: 'March 2016' }, title: 'עד שהתכניות ייצאו לדרך: יזמים תרמו זמנית מתחם בירושלים', lang: 'he', url: 'https://www.ice.co.il/media/news/article/426104' },
  { outlet: { he: 'מגזין מוזיאון ישראל', en: 'Israel Museum Magazine' }, date: { he: '', en: '' }, title: 'בית ריק – המפעל: אמנות כמחוללת ציבוריות (נטע מייזלס)', lang: 'he', url: 'https://museum.imj.org.il/magazine/?p=5196' },
  { outlet: { he: 'פורטפוליו', en: 'Portfolio' }, date: { he: 'ספטמבר 2017', en: 'September 2017' }, title: 'המפעל: בית ריק מלא בלב ירושלים', lang: 'he', url: 'https://www.prtfl.co.il/archives/97225' },
  { outlet: { he: 'מעריב', en: 'Maariv' }, date: { he: 'דצמבר 2015', en: 'December 2015' }, title: 'אח"מים בשוק! מי תמך ובילה במחנה יהודה?', lang: 'he', url: 'https://www.maariv.co.il/news/israel/Article-515955' },
  { outlet: { he: 'כל זכות', en: 'Kol Zchut' }, date: { he: '', en: '' }, title: 'פרויקט המתמחים של רוח חדשה לסטודנטים תושבי ירושלים', lang: 'he', url: 'https://www.kolzchut.org.il/he/%D7%A4%D7%A8%D7%95%D7%99%D7%A7%D7%98_%D7%94%D7%9E%D7%AA%D7%9E%D7%97%D7%99%D7%9D_%D7%A9%D7%9C_%D7%A8%D7%95%D7%97_%D7%97%D7%93%D7%A9%D7%94_%D7%9C%D7%A1%D7%98%D7%95%D7%93%D7%A0%D7%98%D7%99%D7%9D_%D7%AA%D7%95%D7%A9%D7%91%D7%99_%D7%99%D7%A8%D7%95%D7%A9%D7%9C%D7%99%D7%9D' },
];

/**
 * שותפים אסטרטגיים – תצוגה אחידה (רצועת לוגואים).
 * logo: שם קובץ בתיקייה public/partners/ (למשל 'jerusalem-municipality.svg'). כל עוד אין לוגו – מוצג שם השותף.
 * featured: מוצג ברצועה שמתחת ל-Hero בדף הבית.
 * TODO: לקבל קובצי לוגו מהשותפים (SVG עדיף) ואישור להציגם.
 */
export interface PartnerOrg { name: L; url?: string; logo?: string; logoEn?: string; featured?: boolean }
export const partners: PartnerOrg[] = [
  { name: { he: 'עיריית ירושלים', en: 'Jerusalem Municipality' }, logo: 'jerusalem-municipality.png', featured: true },
  { name: { he: 'הרשות לפיתוח ירושלים', en: 'Jerusalem Development Authority' }, logo: 'jda.png', featured: true },
  { name: { he: 'משרדי ממשלה', en: 'Government Ministries' }, featured: true },
  { name: { he: 'מפעל הפיס', en: 'Mifal HaPais' }, logo: 'mifal-hapais.png', featured: true },
  { name: { he: 'JTLV', en: 'JTLV' }, logo: 'jtlv.png', featured: true },
  { name: { he: 'ישראל קנדה', en: 'Israel Canada' }, logo: 'israel-canada.png', featured: true },
  { name: { he: 'קרן אדמונד דה רוטשילד (רוטשילד-קיסריה)', en: 'Edmond de Rothschild Foundation (Rothschild Caesarea)' }, logo: 'edrf-he.png', logoEn: 'edrf-en.png', featured: true },
  { name: { he: 'קרן שוסטרמן', en: 'Schusterman Foundation' }, logo: 'schusterman.png', featured: true },
  { name: { he: 'קרן ליכטאג', en: 'Leichtag Foundation' }, logo: 'leichtag.png', featured: true },
  { name: { he: 'הפדרציות היהודיות בצפון אמריקה', en: 'Jewish Federations of North America' }, logo: 'jfna.png', featured: true },
  { name: { he: 'קרן משפחת ג׳ייקובסון', en: 'Jacobson Family Foundation' } },
  { name: { he: 'קרן ראסל ברי', en: 'Russell Berrie Foundation' }, logo: 'russell-berrie.png' },
  { name: { he: 'המרחב החברתי', en: 'Social Space' }, logo: 'social-space.png' },
  { name: { he: 'יוזמת סמדר', en: 'Yozmat Smadar' }, logo: 'yozmat-smadar.png', url: 'https://www.yozmatsmadar.com/' },
  { name: { he: 'קואליציית הארגונים הירושלמית', en: 'Jerusalem Organizations Coalition' } },
];
