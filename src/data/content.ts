/** Shared bilingual content: key figures, development stages, timeline, policy change, press, partners. */
import type { L } from './projects';

/**
 * נתון מוצג: ערך, הסבר, תקופה ומקור.
 * todo = נתון שעדיין חסר – מוצג רק בסביבת הפיתוח (npm run dev) כסימון להשלמה, לא באתר המפורסם.
 */
export interface Stat { value: string; label: L; period: L; source: L }
export interface PendingStat { todo: string }

/** נתונים מרכזיים לדף הבית */
export const stats: Stat[] = [
  {
    value: '23',
    label: { he: 'שנות פעילות בירושלים', en: 'years of work in Jerusalem' },
    period: { he: '2003–2026', en: '2003–2026' },
    source: { he: 'העמותה', en: 'New Spirit' },
  },
  {
    value: '2,500',
    label: { he: 'מ"ר בבית אליאנס, שבהם עבדו 130 יוצרים ועסקים', en: 'm² at Beit Alliance, home to 130 creators and businesses' },
    period: { he: '2016–2023', en: '2016–2023' },
    source: { he: 'נתוני העמותה', en: 'New Spirit data' },
  },
  {
    value: '65%',
    label: { he: 'מבוגרי פרויקט המתמחים נשארו לגור בירושלים לפחות שנה אחרי התואר, לעומת כ-38% מכלל הסטודנטים בעיר', en: 'of Interns Project graduates were still living in Jerusalem at least a year after graduating, vs. about 38% of all students in the city' },
    period: { he: 'בוגרי התוכנית בשנים שהעמותה הפעילה אותה', en: 'Graduates from the years New Spirit ran the program' },
    source: { he: 'נתוני העמותה (סיכום פעילות, 2015)', en: 'New Spirit data (activity summary, 2015)' },
  },
  {
    value: '×5',
    label: { he: 'גידול בתקציב הצעירים של עיריית ירושלים', en: 'growth in the Jerusalem Municipality’s budget for young adults' },
    period: { he: '2008–2014', en: '2008–2014' },
    source: { he: 'מסמכי העמותה', en: 'New Spirit records' },
  },
  {
    value: '~50',
    label: { he: 'קהילות וקבוצות של צעירים בשכונות, עם כ-700 משתתפים', en: 'young communities and groups in neighborhoods, with about 700 participants' },
    period: { he: '2007–2016', en: '2007–2016' },
    source: { he: 'נתוני העמותה', en: 'New Spirit data' },
  },
];

/** נתוני מאקרו שחסרים – מוצגים רק בסביבת הפיתוח */
export const pendingStats: PendingStat[] = [
  { todo: 'נדרש להשלים: סך השטח במ"ר של כל הנכסים שהושמשו (תקופה ומקור)' },
  { todo: 'נדרש להשלים: מספר העסקים והיוצרים שפעלו במתחמים (תקופה ומקור)' },
  { todo: 'נדרש להשלים: מספר השותפים המוסדיים והעסקיים' },
  { todo: 'נדרש לאמת: שנת המדידה של נתון ה-65% ונתון ההשוואה (38%)' },
  { todo: 'נדרש לאמת: נתון תקציב הצעירים פי 5 מול נתוני העירייה' },
];

/** ציר התפתחות – שלושה שלבים */
export const stages: { years: string; title: L; text: L }[] = [
  {
    years: '2003–2014',
    title: { he: 'צעירים, תעסוקה וקהילה', en: 'Young adults, employment and community' },
    text: {
      he: 'פעילות לחיזוק מרכז ירושלים ולהשארת צעירים בעיר: קהילות בשכונות, תוכנית התמחויות לסטודנטים ורשתות מקצועיות. חלק מהתוכניות הועברו לעירייה, לרשות לפיתוח ירושלים ולקרן רוטשילד-קיסריה.',
      en: 'Work to strengthen downtown Jerusalem and keep young people in the city: neighborhood communities, a student internship program and professional networks. Some programs were taken over by the municipality, the Jerusalem Development Authority and the Rothschild Caesarea Foundation.',
    },
  },
  {
    years: '2015–2023',
    title: { he: 'מתחמים, מבנים ורחובות מסחריים', en: 'Hubs, buildings and commercial streets' },
    text: {
      he: 'הפעלת מבנים ריקים בשימוש ביניים, בהסכם עם בעלי הנכסים: בית אליאנס, בית רוח חדשה ביפו 161 והמפעל, וחלל העבודה ריסטריט במרכז העיר.',
      en: 'Running empty buildings in interim use, by agreement with their owners: Beit Alliance, Beit Ruach Hadasha at 161 Jaffa St. and HaMiffal, and the RE:STREET workspace downtown.',
    },
  },
  {
    years: '2024–2026',
    title: { he: 'ארבעה תחומי פעילות', en: 'Four areas of work' },
    text: {
      he: 'פעילות בתחומי הנכסים, המסחר, התעסוקה והקהילה, ועבודה עם רשויות בירושלים ומחוצה לה. המפעל ממשיך לפעול כחלק מהעמותה.',
      en: 'Work across properties, commerce, employment and community, with local authorities in Jerusalem and beyond. HaMiffal continues to operate as part of New Spirit.',
    },
  },
];

export const timeline: { years: string; title: L; text: L }[] = [
  {
    years: '2003',
    title: { he: 'הקמת העמותה', en: 'Founding' },
    text: {
      he: 'בשלהי האינתיפאדה השנייה, כשמרכז ירושלים התרוקן וצעירים עזבו את העיר, הקימו סטודנטים מהאוניברסיטה העברית ואנשי עסקים ירושלמים את רוח חדשה. היו"ר הראשון היה ניר ברקת; בין המייסדים יקיר שגב ורועי פולקמן.',
      en: 'At the end of the Second Intifada, as downtown Jerusalem emptied and young people left the city, Hebrew University students and Jerusalem businesspeople founded New Spirit. The first chair was Nir Barkat; founders included Yakir Segev and Roy Folkman.',
    },
  },
  {
    years: '2003–2008',
    title: { he: 'פרויקט המתמחים', en: 'The Interns Project' },
    text: {
      he: 'שיבוץ סטודנטים בהתמחויות אצל מעסיקים בירושלים. התוכנית הורחבה לתוכנית ארצית, והפעלתה הועברה בהדרגה לקרן רוטשילד-קיסריה ("הדבר הבא").',
      en: 'Placing students in internships with Jerusalem employers. The program was expanded nationally and its operation was gradually transferred to the Rothschild Caesarea Foundation (“HaDavar HaBa”).',
    },
  },
  {
    years: '2007–2014',
    title: { he: 'קהילות בשכונות ועבודה מול העירייה', en: 'Neighborhood communities and work with the municipality' },
    text: {
      he: 'הקמת קהילות צעירים בשכונות ומיזם "עושים שכונה" עם הרשות לפיתוח ירושלים. באותן שנים הקימה עיריית ירושלים רשות צעירים ומרכז צעירים, הגדילה את תקציב הצעירים והקימה את פרויקט "שכונה צעירה".',
      en: 'Young communities in neighborhoods and the “Osim Shchuna” initiative with the Jerusalem Development Authority. In the same years the Jerusalem Municipality set up a Youth Authority and a Youth Center, increased its youth budget and launched the “Young Neighborhood” project.',
    },
  },
  {
    years: '2015–2018',
    title: { he: 'מבנים ומתחמי עבודה', en: 'Buildings and workspaces' },
    text: {
      he: 'המפעל נפתח בבית היסטורי בבעלות העירייה (2015). בית אליאנס – 2,500 מ"ר בשוק מחנה יהודה, בהסכם עם JTLV (2016). ריסטריט במרכז העיר (2018).',
      en: 'HaMiffal opens in a municipally owned historic house (2015). Beit Alliance – 2,500 m² in Mahane Yehuda market, by agreement with JTLV (2016). RE:STREET downtown (2018).',
    },
  },
  {
    years: '2021–2023',
    title: { he: 'יפו 161 והעברת הפעלה', en: '161 Jaffa St. and handovers' },
    text: {
      he: 'בית רוח חדשה נפתח במתחם שערי צדק ההיסטורי, בהסכם עם ישראל קנדה. ב-2023 עברה הפעלת יפו 161 למרחב החברתי, וריסטריט עבר לניהול קרן ליכטאג. הפעילות בבית אליאנס הסתיימה לקראת שיפוץ המבנה.',
      en: 'Beit Ruach Hadasha opens in the historic Shaarei Tzedek complex, by agreement with Israel Canada. In 2023 operation of 161 Jaffa passed to Social Space and RE:STREET to the Leichtag Foundation. Activity at Beit Alliance ended ahead of renovation.',
    },
  },
  {
    years: '2024–2026',
    title: { he: 'ירושלים ומחוצה לה', en: 'Jerusalem and beyond' },
    text: {
      he: 'המפעל פועל כחלק מהעמותה. רוח חדשה מפתחת מיזמים חדשים בירושלים ועובדת עם רשויות וגופים מקומיים בגליל העליון ובנגב המערבי.',
      en: 'HaMiffal operates as part of New Spirit. New Spirit is developing new projects in Jerusalem and working with local authorities and bodies in the Upper Galilee and the western Negev.',
    },
  },
];

/**
 * שינויי מדיניות שהעמותה סייעה לקדם.
 * period = שנה/תקופה, change = מה השתנה, role = חלקה של רוח חדשה והשותפים.
 */
export const policyWins: { title: L; period: L; change: L; role: L; todo?: string }[] = [
  {
    title: { he: 'רשות הצעירים של עיריית ירושלים', en: 'The Jerusalem Municipality’s Youth Authority' },
    period: { he: '2008–2014', en: '2008–2014' },
    change: { he: 'העירייה הקימה רשות שאחראית על תחום הצעירים בעיר.', en: 'The municipality set up an authority responsible for young adults in the city.' },
    role: { he: 'ההחלטה וההקמה בידי העירייה. רוח חדשה קידמה את תחום הצעירים מול העירייה, ומייסדיה כיהנו באותן שנים בתפקידים בה – ניר ברקת כראש העיר ויקיר שגב כמחזיק תיק הצעירים.', en: 'The decision and setup were the municipality’s. New Spirit promoted youth issues with the municipality, and its founders held municipal roles in those years – Nir Barkat as mayor and Yakir Segev as council member responsible for young adults.' },
    todo: 'נדרש לאמת: שנת הקמת רשות הצעירים',
  },
  {
    title: { he: 'מרכז הצעירים העירוני למשפחות', en: 'The municipal Youth Center for young families' },
    period: { he: '2008–2014', en: '2008–2014' },
    change: { he: 'נפתח מרכז עירוני שמטפל בתחום המשפחות הצעירות.', en: 'A municipal center for young families was opened.' },
    role: { he: 'לפי מסמכי העמותה, המרכז החל לפעול בשכונות בעקבות פעילות העמותה בהן. את המרכז ניהל מנכ"ל לשעבר של רוח חדשה.', en: 'According to New Spirit’s records, the center began operating in neighborhoods following New Spirit’s work there. It was run by a former New Spirit CEO.' },
    todo: 'נדרש לאמת: שנת פתיחת מרכז הצעירים',
  },
  {
    title: { he: 'תקציב הצעירים העירוני גדל פי 5', en: 'Municipal youth budget grew fivefold' },
    period: { he: '2008–2014', en: '2008–2014' },
    change: { he: 'תקציב העירייה לתחום הצעירים גדל פי חמישה.', en: 'The municipality’s budget for young adults grew fivefold.' },
    role: { he: 'ההחלטה התקציבית התקבלה בעירייה. רוח חדשה הייתה אחד הגופים שקידמו את תחום הצעירים בעיר.', en: 'The budget decision was made by the municipality. New Spirit was one of the bodies that promoted youth issues in the city.' },
  },
  {
    title: { he: 'מיסוד "שכונה צעירה"', en: 'Institutionalizing “Young Neighborhood”' },
    period: { he: '2008–2014', en: '2008–2014' },
    change: { he: 'העירייה הקימה את פרויקט "שכונה צעירה", והרשות לפיתוח ירושלים כללה תקצוב לקהילות צעירות בתקציביה.', en: 'The municipality set up the “Young Neighborhood” project, and the Jerusalem Development Authority included funding for young communities in its budgets.' },
    role: { he: 'הפרויקט התבסס על השכונות שבהן פעלו קהילות הצעירים של רוח חדשה. השותפים: עיריית ירושלים והרשות לפיתוח ירושלים.', en: 'The project built on the neighborhoods where New Spirit’s young communities were active. Partners: the Jerusalem Municipality and the Jerusalem Development Authority.' },
  },
  {
    title: { he: 'פרויקט המתמחים הפך לתוכנית ארצית', en: 'The Interns Project became a national program' },
    period: { he: '2003–2008', en: '2003–2008' },
    change: { he: 'התוכנית הורחבה למספר מוקדים בארץ ופועלת בשם "הדבר הבא".', en: 'The program was expanded to several sites across Israel and runs as “HaDavar HaBa”.' },
    role: { he: 'רוח חדשה הקימה והפעילה את הפרויקט בירושלים. ההרחבה הארצית נעשתה ביוזמת קרן רוטשילד-קיסריה ושותפים נוספים, וההפעלה הועברה בהדרגה לקרן.', en: 'New Spirit set up and ran the project in Jerusalem. The national expansion was initiated by the Rothschild Caesarea Foundation and other partners, and operation was gradually transferred to the foundation.' },
    todo: 'נדרש לאמת: מועד העברת התוכנית לקרן',
  },
  {
    title: { he: 'סבסוד מנויי סטודנטים לתרבות', en: 'Subsidized student culture subscriptions' },
    period: { he: '', en: '' },
    change: { he: 'העירייה סבסדה מנויים לסטודנטים במוסדות התרבות בעיר.', en: 'The municipality subsidized student subscriptions at the city’s cultural institutions.' },
    role: { he: 'לפי מסמכי העמותה, הסבסוד התבסס על מודל שרוח חדשה הקימה והפעילה במשך כמה שנים.', en: 'According to New Spirit’s records, the subsidy was based on a model New Spirit set up and ran for several years.' },
    todo: 'נדרש להשלים: שנים ומקור לסבסוד מנויי הסטודנטים',
  },
];

export interface PressItem {
  outlet: L;
  date: L;
  title: string;
  lang: 'he' | 'en';
  url: string;
  /** מוצג בעמוד "אודות" */
  featured?: boolean;
}

/**
 * כתבות. TODO: להוסיף כתבות עדכניות (דה-מרקר, כלכליסט, גלובס) על בית אליאנס, יפו 161, ריסטריט, תעסוקה או הגירת צעירים.
 */
export const pressTodo = 'נדרש להשלים: 3–4 כתבות עדכניות (אחרי 2020) על פיתוח עירוני, תעסוקה, צעירים או המתחמים';

export const press: PressItem[] = [
  { outlet: { he: 'וואלה', en: 'Walla' }, date: { he: 'ינואר 2017', en: 'January 2017' }, title: '"להפוך את ירושלים לעיר בירה שדומה לוושינגטון"', lang: 'he', url: 'https://finance.walla.co.il/item/3029030', featured: true },
  { outlet: { he: 'Xnet (ynet)', en: 'Xnet (ynet)' }, date: { he: 'דצמבר 2016', en: 'December 2016' }, title: 'הבניינים הטובים של 2016 בישראל: תרבות לפני מזומנים בבית "אליאנס"', lang: 'he', url: 'https://xnet.ynet.co.il/articles/0,7340,L-4895209,00.html', featured: true },
  { outlet: { he: 'TheMarker', en: 'TheMarker' }, date: { he: 'מרץ 2012', en: 'March 2012' }, title: '"תארגנו לנו מחיר – ונביא אנשים": כך יוצרים לעצמם צעירים דיור בר השגה', lang: 'he', url: 'https://www.themarker.com/1.1660196', featured: true },
  { outlet: { he: 'כלכליסט', en: 'Calcalist' }, date: { he: 'ספטמבר 2009', en: 'September 2009' }, title: '"ירושלים היא לא רק דת"', lang: 'he', url: 'https://www.calcalist.co.il/articles/0,7340,L-3360476,00.html' },
  { outlet: { he: 'nrg / מקור ראשון', en: 'nrg / Makor Rishon' }, date: { he: 'מאי 2017', en: 'May 2017' }, title: '"בית החולמים" הפך את הקהילות היוצרות בירושלים למציאות', lang: 'he', url: 'https://www.makorrishon.co.il/nrg/online/1/ART2/879/440.html' },
  { outlet: { he: 'אייס', en: 'ice' }, date: { he: 'מרץ 2016', en: 'March 2016' }, title: 'עד שהתכניות ייצאו לדרך: יזמים תרמו זמנית מתחם בירושלים', lang: 'he', url: 'https://www.ice.co.il/media/news/article/426104', featured: true },
  { outlet: { he: 'מגזין מוזיאון ישראל', en: 'Israel Museum Magazine' }, date: { he: '', en: '' }, title: 'בית ריק – המפעל: אמנות כמחוללת ציבוריות (נטע מייזלס)', lang: 'he', url: 'https://museum.imj.org.il/magazine/?p=5196' },
  { outlet: { he: 'פורטפוליו', en: 'Portfolio' }, date: { he: 'ספטמבר 2017', en: 'September 2017' }, title: 'המפעל: בית ריק מלא בלב ירושלים', lang: 'he', url: 'https://www.prtfl.co.il/archives/97225' },
];

/**
 * שותפים – לפי תפקיד.
 * group: public = גופים ציבוריים · owners = יזמים ובעלי נכסים · funders = קרנות ושותפים פילנתרופיים · orgs = ארגונים שותפים ומפעילים
 * logo: קובץ ב-public/partners/. בלי לוגו מוצג שם השותף.
 * featured: מוצג ברצועה בדף הבית.
 * מקור הרשימה: "קורות חיים ועשייה – עמותת רוח חדשה (מעודכן 2026)" (שותפים ותורמים), ומקרי הבוחן באתר.
 */
export type PartnerGroup = 'public' | 'owners' | 'funders' | 'orgs';
export interface PartnerOrg { name: L; group: PartnerGroup; url?: string; logo?: string; logoEn?: string; featured?: boolean; todo?: string }
export const partnerGroups: { id: PartnerGroup; title: L }[] = [
  { id: 'public', title: { he: 'גופים ציבוריים', en: 'Public bodies' } },
  { id: 'owners', title: { he: 'יזמים ובעלי נכסים', en: 'Developers and property owners' } },
  { id: 'funders', title: { he: 'קרנות ושותפים פילנתרופיים', en: 'Foundations and philanthropic partners' } },
  { id: 'orgs', title: { he: 'ארגונים שותפים', en: 'Partner organizations' } },
];
export const partners: PartnerOrg[] = [
  { name: { he: 'עיריית ירושלים', en: 'Jerusalem Municipality' }, group: 'public', logo: 'jerusalem-municipality.png', featured: true },
  { name: { he: 'הרשות לפיתוח ירושלים', en: 'Jerusalem Development Authority' }, group: 'public', logo: 'jda.png', featured: true },
  { name: { he: 'מפעל הפיס', en: 'Mifal HaPais' }, group: 'public', logo: 'mifal-hapais.png', featured: true },
  { name: { he: 'JTLV', en: 'JTLV' }, group: 'owners', logo: 'jtlv.png', featured: true },
  { name: { he: 'ישראל קנדה', en: 'Israel Canada' }, group: 'owners', logo: 'israel-canada.png', featured: true },
  { name: { he: 'קרן אדמונד דה רוטשילד (רוטשילד-קיסריה)', en: 'Edmond de Rothschild Foundation (Rothschild Caesarea)' }, group: 'funders', logo: 'edrf-he.png', logoEn: 'edrf-en.png', featured: true },
  { name: { he: 'קרן שוסטרמן', en: 'Schusterman Foundation' }, group: 'funders', logo: 'schusterman.png', featured: true },
  { name: { he: 'קרן ליכטאג', en: 'Leichtag Foundation' }, group: 'funders', logo: 'leichtag.png', featured: true },
  { name: { he: 'הפדרציות היהודיות בצפון אמריקה', en: 'Jewish Federations of North America' }, group: 'funders', logo: 'jfna.png', featured: true },
  { name: { he: "קרן משפחת ג'ייקובסון", en: 'Jacobson Family Foundation' }, group: 'funders' },
  { name: { he: 'קרן ראסל ברי', en: 'Russell Berrie Foundation' }, group: 'funders', logo: 'russell-berrie.png' },
  { name: { he: 'המרחב החברתי', en: 'Social Space' }, group: 'orgs', logo: 'social-space.png' },
  { name: { he: 'יוזמת סמדר', en: 'Yozmat Smadar' }, group: 'orgs', logo: 'yozmat-smadar.png', url: 'https://www.yozmatsmadar.com/', todo: 'נדרש לאמת: תפקיד יוזמת סמדר בשותפות' },
  { name: { he: 'קואליציית הארגונים הירושלמית', en: 'Jerusalem Organizations Coalition' }, group: 'orgs', todo: 'נדרש לאמת: שם מדויק ותפקיד הקואליציה בשותפות' },
];
