/**
 * ארבעת תחומי הפעילות ושלבי העבודה עם רשות ושותפים.
 * השמות כאן הם המונחים האחידים לכל האתר - לא לשנות בעמוד אחד בלבד.
 */
import type { L } from './projects';

export interface Axis {
  id: string;
  title: L;
  /** משפט אחד לדף הבית */
  short: L;
  /** האתגר */
  challenge: L;
  /** מה רוח חדשה עושה */
  work: L;
  /** שותפים אפשריים */
  partners: L;
  /** דוגמאות מהפרויקטים */
  models: { name: L; text: L; slug?: string }[];
}

export const axes: Axis[] = [
  {
    id: 'properties',
    title: { he: 'השמשת נכסים ופיתוח מתחמי פעילות', en: 'Activating properties and developing activity hubs' },
    short: { he: 'הפעלה של מבנים ריקים או היסטוריים, בהסכם עם בעלי הנכס, כמקום עבודה ופעילות ליוצרים, לעסקים ולארגונים.', en: 'Running empty or historic buildings, by agreement with their owners, as places of work and activity for creators, businesses and organizations.' },
    challenge: { he: 'מבנים שעומדים ריקים במרכזי ערים, לעיתים שנים, עד לפיתוחם או לשיפוצם.', en: 'Buildings in city centers that stand empty, sometimes for years, until they are developed or renovated.' },
    work: { he: 'אנחנו מגיעים להסכם עם בעל הנכס, מכשירים את המבנה לשימוש, מאתרים דיירים - יוצרים, עסקים וארגונים - ומנהלים את המקום ואת התוכנית הציבורית בו. עבדנו בשלושה מצבים שונים: נכס פרטי שממתין לפיתוח, נכס פרטי בלב שוק פעיל, ומבנה היסטורי בבעלות העירייה.', en: 'We reach an agreement with the property owner, prepare the building for use, find tenants - creators, businesses and organizations - and manage the place and its public program. We have worked in three different situations: a private property awaiting development, a private property in a busy market, and a historic building owned by the municipality.' },
    partners: { he: 'בעלי נכסים ויזמי נדל"ן, רשות מקומית, קרנות.', en: 'Property owners and real-estate developers, local authorities, foundations.' },
    models: [
      { slug: 'beit-alliance', name: { he: 'בית אליאנס', en: 'Beit Alliance' }, text: { he: '2,500 מ"ר בשוק מחנה יהודה, 130 יוצרים ועסקים, בהסכם עם JTLV (2016-2023).', en: '2,500 m² in Mahane Yehuda market, 130 creators and businesses, by agreement with JTLV (2016-2023).' } },
      { slug: 'beit-ruach-hadasha', name: { he: 'בית רוח חדשה - יפו 161', en: 'Beit Ruach Hadasha - 161 Jaffa St.' }, text: { he: 'שימוש ביניים במתחם שערי צדק, בהסכם עם ישראל קנדה; עשרות ארגונים וקולקטיבים (2021-2023).', en: 'Interim use of the Shaarei Tzedek complex, by agreement with Israel Canada; dozens of organizations and collectives (2021-2023).' } },
      { slug: 'hamiffal', name: { he: 'המפעל', en: 'HaMiffal' }, text: { he: 'בית היסטורי בבעלות עיריית ירושלים שמשמש מרכז לאמנות ולתרבות (מאז 2015).', en: 'A historic house owned by the Jerusalem Municipality, used as an arts and culture center (since 2015).' } },
    ],
  },
  {
    id: 'streets',
    title: { he: 'החייאת רחובות ומרכזי מסחר', en: 'Reviving streets and commercial centers' },
    short: { he: 'פתיחת מקומות עבודה ופעילות במרכז העיר, כדי להחזיר לרחוב עסקים, עובדים ומבקרים.', en: 'Opening places of work and activity in the city center, to bring businesses, workers and visitors back to the street.' },
    challenge: { he: 'חנויות ומשרדים ריקים במרכזי ערים, ומעט מקומות עבודה זמינים לעצמאים ולעסקים קטנים.', en: 'Empty shops and offices in city centers, and few available workplaces for freelancers and small businesses.' },
    work: { he: 'אנחנו מחברים בין בעלי נכסים ריקים לבין עסקים, יוצרים ויזמים שמחפשים מקום, ומפעילים חללי עבודה ואירועים במרכז העיר.', en: 'We connect owners of empty properties with businesses, creators and entrepreneurs looking for space, and run workspaces and events in the city center.' },
    partners: { he: 'בעלי נכסים, סוחרים, רשות מקומית, חברות כלכליות, קרנות.', en: 'Property owners, merchants, local authorities, municipal development companies, foundations.' },
    models: [
      { slug: 'restreet', name: { he: 'ריסטריט', en: 'RE:STREET' }, text: { he: 'חלל עבודה ואירועים ברחוב שלומציון המלכה; מאז 2023 בניהול קרן ליכטאג.', en: 'A workspace and event venue on Shlomtzion HaMalka Street; managed by the Leichtag Foundation since 2023.' } },
    ],
  },
  {
    id: 'employment',
    title: { he: 'תעסוקה, יזמות ושימור צעירים בעיר', en: 'Employment, entrepreneurship and keeping young people in the city' },
    short: { he: 'תוכניות התמחות, הכשרה עסקית ורשתות מקצועיות, שעוזרות לצעירים ולבוגרים למצוא עבודה ולפתוח עסק בעיר.', en: 'Internships, business training and professional networks that help young people and graduates find work and start businesses in the city.' },
    challenge: { he: 'סטודנטים ובוגרים שעוזבים את העיר בתום הלימודים, בין היתר בגלל מחסור בהזדמנויות עבודה.', en: 'Students and graduates who leave the city after their studies, partly for lack of job opportunities.' },
    work: { he: 'אנחנו מחברים סטודנטים למעסיקים מקומיים, מפעילים תוכניות הכשרה עסקית ליוצרים ומקימים רשתות מקצועיות לצעירים שעובדים בעיר.', en: 'We connect students with local employers, run business training for creators and set up professional networks for young people working in the city.' },
    partners: { he: 'מעסיקים מקומיים, מוסדות להשכלה גבוהה, רשות מקומית, קרנות.', en: 'Local employers, higher-education institutions, local authorities, foundations.' },
    models: [
      { slug: 'interns', name: { he: 'פרויקט המתמחים / הדבר הבא', en: 'The Interns Project / HaDavar HaBa' }, text: { he: 'יותר מ-2,000 בוגרים שובצו בהתמחויות; התוכנית מופעלת כיום בידי קרן רוטשילד-קיסריה.', en: 'Over 2,000 graduates placed in internships; the program is now run by the Rothschild Caesarea Foundation.' } },
      { slug: 'toolbox', name: { he: 'ToolBox', en: 'ToolBox' }, text: { he: 'הכשרה עסקית לבוגרי בתי ספר לאמנות ולעיצוב, בשיתוף הרשות לפיתוח ירושלים.', en: 'Business training for art and design graduates, with the Jerusalem Development Authority.' } },
      { slug: 'professional-networks', name: { he: 'רשתות מקצועיות', en: 'Professional networks' }, text: { he: 'רשתות לעובדי ממשלה צעירים, משפטנים, חוקרים, רופאים ואמנים (2015-2017).', en: 'Networks for young civil servants, lawyers, researchers, doctors and artists (2015-2017).' } },
    ],
  },
  {
    id: 'neighborhoods',
    title: { he: 'פיתוח קהילתי בשכונות', en: 'Community development in neighborhoods' },
    short: { he: 'הקמה וליווי של קהילות צעירים שגרות בשכונות ופועלות בהן, בשיתוף העירייה.', en: 'Setting up and supporting young communities that live and work in neighborhoods, with the municipality.' },
    challenge: { he: 'שכונות שבהן מספר הצעירים הפעילים הולך וקטן.', en: 'Neighborhoods with a shrinking number of active young residents.' },
    work: { he: 'אנחנו מקימים קבוצות של צעירים שעוברים לגור בשכונה, מלווים אותן ומפעילים איתן פרויקטים במרחב הציבורי - מועדוני נוער, גינות קהילתיות, ספריות רחוב ועוד.', en: 'We form groups of young people who move into a neighborhood, support them and run public-space projects with them - youth clubs, community gardens, street libraries and more.' },
    partners: { he: 'רשות מקומית, מינהלים קהילתיים, חברות כלכליות, קרנות.', en: 'Local authorities, community councils, municipal development companies, foundations.' },
    models: [
      { slug: 'young-communities', name: { he: 'עושים שכונה / שכונה צעירה', en: 'Osim Shchuna / Young Neighborhood' }, text: { he: 'כ-50 קהילות וקבוצות, כ-700 משתתפים; העירייה מיסדה את הגישה בפרויקט "שכונה צעירה".', en: 'About 50 communities and groups, some 700 participants; the municipality institutionalized the approach in the “Young Neighborhood” project.' } },
    ],
  },
];

export const workflow: { title: L; text: L }[] = [
  { title: { he: 'אבחון ותכנון כלכלי ומרחבי', en: 'Economic and spatial assessment and planning' }, text: { he: 'מיפוי נכסים והזדמנויות, זיהוי חסמים מסחריים ודמוגרפיים, והגדרת מטרות ומדדי הצלחה יחד עם הרשות.', en: 'Mapping properties and opportunities, identifying commercial and demographic barriers, and setting goals and success measures with the authority.' } },
  { title: { he: 'חיבור שותפים ומשאבים', en: 'Bringing partners and resources together' }, text: { he: 'חיבור בין הרשות המקומית, משרדי ממשלה, בעלי נכסים, יזמים, קרנות וגורמים מקומיים, וגיבוש המשאבים הדרושים.', en: 'Bringing together the local authority, government ministries, property owners, developers, foundations and local bodies, and securing the resources needed.' } },
  { title: { he: 'הקמה והפעלה', en: 'Setup and operation' }, text: { he: 'הוצאה לפועל של התוכנית: השמשת נכסים ומרחבים, חיבור עסקים וארגונים, גיוס פעילות והפעלת יוזמות כלכליות וציבוריות.', en: 'Carrying out the plan: activating properties and spaces, connecting businesses and organizations, bringing in activity and running economic and public initiatives.' } },
  { title: { he: 'ביסוס והעברה להפעלה קבועה', en: 'Consolidation and handover to permanent operation' }, text: { he: 'בניית מודל כלכלי ותפעולי שיכול להמשיך לאורך זמן, והעברת האחריות לגוף עירוני, ממשלתי או מקומי מתאים.', en: 'Building an economic and operating model that can last, and handing responsibility to a suitable municipal, government or local body.' } },
];
