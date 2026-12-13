/**
 * מתחמים ופרויקטים – Hubs & projects.
 * כל פרויקט מקבל עמוד משלו בשתי השפות: /projects/<slug>/ ו-/en/projects/<slug>/
 * image = שם קובץ מתוך src/assets/photos (ללא סיומת)
 */
export type L = { he: string; en: string };

export interface Project {
  slug: string;
  /** anchor = מתחמי עוגן ונדל"ן · urban = כלכלה עירונית, דמוגרפיה וקהילה · program = תוכניות נוספות */
  kind: 'anchor' | 'urban' | 'program';
  name: L;
  years: L;
  status: L;
  image: string;
  imageAlt: L;
  summary: L;
  body: { he: string[]; en: string[] };
  facts: { he: string[]; en: string[] };
  /** What this project proves – the transferable lesson for partners */
  lesson: L;
  /** Photo credit (required for Creative Commons photos) */
  credit?: L;
  secondImage?: string;
  secondImageAlt?: L;
  secondCredit?: L;
  /** Official website of the hub / project */
  website?: string;
  /** Case study – 4 fixed fields: urban failure | partners | scale | outcome & embedding mechanism */
  caseStudy?: { failure: L; partners: L; scale: L; outcome: L };
  /** The institution that adopted / operates the model today (shown on cards) */
  adoptedBy?: L;
}

export const projects: Project[] = [
  {
    slug: 'hamiffal',
    kind: 'anchor',
    name: { he: 'המפעל', en: 'HaMiffal' },
    years: { he: 'מאז 2015', en: 'Since 2015' },
    status: { he: 'מוסד קבע – פעיל', en: 'Permanent institution – active' },
    image: 'hamiffal-building',
    imageAlt: {
      he: 'בית האבן ההיסטורי של המפעל בשכונת מחנה ישראל, ומאחוריו מלון וולדורף אסטוריה',
      en: 'HaMiffal’s historic stone house in the Mahane Israel neighborhood, with the Waldorf Astoria hotel behind it',
    },
    credit: { he: 'צילום: שאולה הייטנר, פיקיויקי (CC BY 2.5)', en: 'Photo: Shaula Haitner, PikiWiki (CC BY 2.5)' },
    secondImage: 'hamiffal-interior',
    secondImageAlt: {
      he: 'חלל הכניסה של המפעל: תקרה מקומרת מצוירת, מזרקה במרכז ומבקרים יושבים לאורך הקירות',
      en: 'HaMiffal’s entrance hall: a painted vaulted ceiling, a fountain in the center and visitors seated along the walls',
    },
    secondCredit: { he: 'צילום: אושרה דיין, פיקיויקי (CC BY 2.5)', en: 'Photo: Oshra Dayan, PikiWiki (CC BY 2.5)' },
    website: 'https://hamiffal.com/',
    summary: {
      he: 'השמשת בית אבן היסטורי בבעלות עירונית בלב ירושלים למוסד תרבות ואמנות השתתפותי – מודל של שותפות עם העירייה והרל"י.',
      en: 'Activating a municipally owned historic stone house in the heart of Jerusalem as a participatory arts and culture institution – a model of partnership with the municipality and the Jerusalem Development Authority.',
    },
    body: {
      he: [
        'המפעל שוכן בבית סרפין-לורנצו ברחוב המערביים 3, בשכונת מחנה ישראל – מאחורי מלון פאלאס ההיסטורי (כיום וולדורף אסטוריה). את הבית הקימו בשלהי המאה ה-19 האחים אנטון ופסקל סרפין, בני אחת המשפחות הערביות-נוצריות הבולטות בירושלים, ולאורך השנים גרו ופעלו בו אוכלוסיות שונות – מדיירים ערבים ועד מוסדות חינוך יהודיים. הבית ננטש ונשכח.',
        'ב-2015 נכנסה למבנה קבוצת אמנים ירושלמים בשם "בית ריק", שיפצה אותו והפכה אותו לגלריה, לבר-קפה, לסדנה פעילה, לחללי עבודה משותפים לבוגרי בתי הספר לאמנות בעיר ולרזידנסי לאמנים מחו"ל. מאז, המקום עצמו הוא יצירת אמנות חיה ומתמשכת: קבוצת המייסדים ומאות יוצרים נוספים ממשיכים להוסיף לו שכבות, והציבור מוזמן לקחת חלק בתהליך – למשל במפגשים הקבועים בימי שלישי.',
        'היום המפעל כולל גלריה עם תערוכות מתחלפות ותערוכת קבע, בר-קפה Room הפתוח לכולם, חנות עיצוב ואמנות, סטודיו שיתופי וקורסים, מרחבי עבודה ציבוריים, מרכז מבקרים ואירוח קבוצות – לצד הפקות תיאטרון, פרפורמנס, מחול ומוזיקה. המקום פועל בעברית, בערבית ובאנגלית ומחבר בין קהילות מגוונות בעיר.',
        'המבנה בבעלות עיריית ירושלים. המפעל הוקם בעמותת בר-קיימא לתרבות, אמנות, מוסיקה ושלום, ופועל כיום כחלק מעמותת רוח חדשה, בתמיכת עיריית ירושלים ומשרד התרבות והספורט. המפעל מדגים את אחד משלושת המודלים הנדל"ניים של רוח חדשה: השמשת מבנה היסטורי בבעלות ציבורית כמוסד קבע, בשותפות העירייה.',
      ],
      en: [
        'HaMiffal is housed in the Serafin-Lorenzo House at 3 HaMa’aravim Street in the Mahane Israel neighborhood – behind the historic Palace Hotel (today the Waldorf Astoria). The house was built in the late 19th century by brothers Anton and Pascal Serafin, of one of Jerusalem’s prominent Christian-Arab families, and over the years it housed many communities – from Arab residents to Jewish educational institutions. Eventually it was abandoned and forgotten.',
        'In 2015 a group of Jerusalem artists called “Empty House” (Bayit Reik) entered the building, renovated it and turned it into a gallery, a bar-café, an active workshop, shared workspaces for graduates of the city’s art schools and a residency for artists from abroad. Ever since, the place itself has been a living, evolving artwork: the founding group and hundreds of other creators keep adding layers, and the public is invited to take part – for example at the regular Tuesday sessions.',
        'Today HaMiffal includes a gallery with changing and permanent exhibitions, the Room bar-café open to all, a design and art shop, a shared studio and courses, public workspaces, a visitor center and group hosting – alongside theater, performance, dance and music. It operates in Hebrew, Arabic and English and connects diverse communities in the city.',
        'The building is owned by the Jerusalem Municipality. HaMiffal was founded within the Bar-Kayama Association for Culture, Art, Music and Peace, and today operates as part of New Spirit, with the support of the Jerusalem Municipality and the Ministry of Culture and Sport. HaMiffal demonstrates one of New Spirit’s three real-estate models: activating a publicly owned historic building as a permanent institution, in partnership with the municipality.',
      ],
    },
    facts: {
      he: ['רחוב המערביים 3, ירושלים', 'בית היסטורי מהמאה ה-19 בבעלות העירייה', 'גלריה, בר-קפה, חנות, סטודיו ומרחבי עבודה', 'מאות יוצרים שותפים ביצירת המקום', 'פועל בעברית, בערבית ובאנגלית'],
      en: ['3 HaMa’aravim St., Jerusalem', 'A 19th-century historic house owned by the municipality', 'Gallery, bar-café, shop, studio and workspaces', 'Hundreds of creators share in shaping the place', 'Operates in Hebrew, Arabic and English'],
    },
    lesson: {
      he: 'בית נטוש בבעלות ציבורית יכול להפוך, בידי קהילת יוצרים ובליווי מקצועי, למרכז תרבות חי שכל העיר שותפה בו.',
      en: 'An abandoned public building can become – in the hands of a creative community, with professional support – a living cultural center the whole city shares in.',
    },
    caseStudy: {
      failure: { he: 'בית היסטורי מהמאה ה-19 בבעלות העירייה, בלב העיר, שעמד נטוש ומוזנח.', en: 'A municipally owned 19th-century historic house in the city center, abandoned and neglected.' },
      partners: { he: 'עיריית ירושלים (בעלת הנכס), הרשות לפיתוח ירושלים, משרד התרבות והספורט, עמותת בר-קיימא וקבוצת האמנים "בית ריק".', en: 'The Jerusalem Municipality (owner), the Jerusalem Development Authority, the Ministry of Culture and Sport, the Bar-Kayama Association and the “Empty House” artists’ group.' },
      scale: { he: 'בית בן שתי קומות: גלריה, בר-קפה, חנות, סטודיו שיתופי, מרחבי עבודה ומרכז מבקרים; מאות יוצרים שותפים בעיצוב המקום.', en: 'A two-story house: gallery, bar-café, shop, shared studio, workspaces and a visitor center; hundreds of creators have shaped the place.' },
      outcome: { he: 'מוסד תרבות ואמנות קבוע שפועל מאז 2015, כחלק מרוח חדשה ובתמיכה עירונית וממשלתית.', en: 'A permanent arts and culture institution operating since 2015, as part of New Spirit with municipal and government support.' },
    },
    adoptedBy: { he: 'מוסד קבע בתמיכת העירייה ומשרד התרבות', en: 'Permanent institution, backed by the municipality & Ministry of Culture' },
  },
  {
    slug: 'beit-ruach-hadasha',
    kind: 'anchor',
    name: { he: 'בית רוח חדשה', en: 'Beit Ruach Hadasha' },
    years: { he: '2021–2023', en: '2021–2023' },
    status: { he: 'הועבר להפעלת המרחב החברתי', en: 'Handed over to Social Space' },
    image: 'building-night',
    imageAlt: {
      he: 'חזית המבנה ההיסטורי של בית החולים שערי צדק ברחוב יפו, מוארת בלילה',
      en: 'The façade of the historic Shaarei Tzedek hospital building on Jaffa Street, lit at night',
    },
    summary: {
      he: 'שימוש ביניים ברחוב יפו 161 – בניין בית החולים שערי צדק ההיסטורי ורשות השידור, שהפך לבית של עשרות קולקטיבים, יוצרים וארגונים.',
      en: 'Interim use at 161 Jaffa Street – the historic Shaarei Tzedek hospital and Broadcasting Authority building, home to dozens of collectives, creators and organizations.',
    },
    body: {
      he: [
        'בינואר 2021 נפתח בית רוח חדשה במתחם שערי צדק הישן ורשות השידור ברחוב יפו 161 בירושלים. המבנה, שנרכש על ידי חברת ישראל קנדה, נתרם לשימוש העמותה עד לתחילת הפיתוח במתחם.',
        'בבית פעלו זה לצד זה עשרות קולקטיבים אמנותיים, יוצרים עצמאיים, ארגונים חברתיים וקהילתיים, מאיצי יזמות, סטארטאפים ועסקים יצירתיים – בהם יוצרי קולנוע ואנימציה, גלריה מבית הביאנלה של ירושלים, תזמורת הבארוק ירושלים, סטודיו יוגה, סדנת אופניים שיתופית ואולפני וידאו ופודקאסטים שעשו שימוש בתשתיות רשות השידור.',
        'צורת הניהול אפשרה לדיירים להיות יצרני התוכן, ברוח ערכי הבית לאורך 120 שנותיו: קהילתיות, קיימות ופעילות משותפת החוצה ארגונים ותחומים. ב-2023 עברה ההפעלה לארגון המרחב החברתי, שממשיך בה עד היום – דוגמה למודל של "הוכחת הצלחה והעברה".',
      ],
      en: [
        'In January 2021 Beit Ruach Hadasha opened in the former Shaarei Tzedek hospital and Broadcasting Authority complex at 161 Jaffa Street, Jerusalem. The building, purchased by Israel Canada, was donated for the organization’s use until development of the site begins.',
        'Dozens of art collectives, independent creators, social and community organizations, accelerators, start-ups and creative businesses worked side by side – among them film and animation makers, a gallery of the Jerusalem Biennale, the Jerusalem Baroque Orchestra, a yoga studio, a cooperative bike workshop, and video and podcast studios using the Broadcasting Authority’s infrastructure.',
        'The management model enabled residents to be the producers of content, in the spirit of the house’s 120-year values: community, sustainability and collaboration across organizations and disciplines. In 2023 operation was handed over to Social Space, which continues it to this day – an example of our “prove and hand over” model.',
      ],
    },
    facts: {
      he: ['מבנה היסטורי בן 120 שנה', 'עשרות קולקטיבים, ארגונים ועסקים יצירתיים', 'שימוש זמני בנכס עד לפיתוחו', 'הועבר בהצלחה להפעלת ארגון שותף'],
      en: ['A 120-year-old historic building', 'Dozens of collectives, organizations and creative businesses', 'Temporary use of a property pending development', 'Successfully handed over to a partner organization'],
    },
    lesson: {
      he: 'נכס שממתין לפיתוח יכול להפוך, בתוך חודשים, לעוגן תרבותי חי – לטובת העיר, התושבים וגם היזם.',
      en: 'A property awaiting development can become, within months, a living cultural anchor – benefiting the city, residents and the developer alike.',
    },
    caseStudy: {
      failure: { he: 'מתחם היסטורי רחב היקף ברחוב יפו (שערי צדק ורשות השידור) שעמד ריק עד לתחילת פיתוח נדל"ני.', en: 'A large historic complex on Jaffa Street (Shaarei Tzedek and the Broadcasting Authority) standing empty until real-estate development begins.' },
      partners: { he: 'ישראל קנדה (בעלת הנכס), המרחב החברתי, הביאנלה של ירושלים, תזמורת הבארוק ירושלים ועשרות ארגונים וקולקטיבים.', en: 'Israel Canada (owner), Social Space, the Jerusalem Biennale, the Jerusalem Baroque Orchestra and dozens of organizations and collectives.' },
      scale: { he: 'האב אזרחי לעשרות קולקטיבים, יוצרים, ארגונים חברתיים, מאיצים ועסקים יצירתיים, כולל אולפנים בתשתיות רשות השידור.', en: 'A civic hub for dozens of collectives, creators, social organizations, accelerators and creative businesses, including studios using Broadcasting Authority infrastructure.' },
      outcome: { he: 'שימוש ביניים 2021–2023, ולאחריו העברה מסודרת להפעלת המרחב החברתי, שממשיך את הפעילות.', en: 'Interim use 2021–2023, followed by an orderly handover to Social Space, which continues the activity.' },
    },
    adoptedBy: { he: 'הועבר להפעלת המרחב החברתי', en: 'Handed over to Social Space' },
  },
  {
    slug: 'beit-alliance',
    kind: 'anchor',
    name: { he: 'בית אליאנס', en: 'Beit Alliance' },
    years: { he: '2016–2023', en: '2016–2023' },
    status: { he: 'הושלם', en: 'Completed' },
    image: 'tv-wall',
    imageAlt: {
      he: 'מבקרים בתערוכה מול קיר של מסכי טלוויזיה ישנים',
      en: 'Visitors at an exhibition facing a wall of old television screens',
    },
    summary: {
      he: 'מתחם עוגן יוצר של 2,500 מ"ר בלב שוק מחנה יהודה – 130 יוצרים, אקסלרטור וכ-80 אירועי תרבות בשנה.',
      en: 'A 2,500 m² creative anchor in the heart of Mahane Yehuda market – 130 creators, an accelerator and some 80 cultural events a year.',
    },
    body: {
      he: [
        'בית אליאנס ההיסטורי עמד נטוש במשך 15 שנה בלב שוק מחנה יהודה. ב-2016 הוא נמסר לרוח חדשה לשימוש זמני על ידי אנשי העסקים עמיר בירם, נחום רוזנברגר וליאו נואי (חברת JTLV, המקימה את מתחם כי"ח).',
        'העמותה הפכה את שלוש הקומות של המבנה למרכז לאמנות ויצירה וחממה לקהילה יוזמת ומקצועית: 7 סטודיואים לקבוצות יוצרים, חללי עבודה למעצבים, חוקרים ואמנים, גלריות, הופעות, מסיבות ושוק אמנים שבועי – וכן אירוח של אקסלרטור MassChallenge.',
        'ב-2021 הוסבה קומת הכניסה, במיזם משותף עם המרחב החברתי, לקניון פופ-אפ של יוצרים ירושלמים שעסקיהם נפגעו בקורונה. ב-2023 הסתיימה הפעילות והחל שיפוץ המבנה. בית אליאנס נבחר על ידי Xnet לאחד "הבניינים הטובים של 2016 בישראל".',
      ],
      en: [
        'The historic Alliance building stood abandoned for 15 years in the heart of the Mahane Yehuda market. In 2016 it was given to New Spirit for temporary use by businessmen Amir Biram, Nahum Rosenberger and Leo Noé (JTLV, developers of the Kiach complex).',
        'New Spirit turned its three floors into an arts and creation center and an incubator for an entrepreneurial, professional community: 7 studios for artist groups, workspaces for designers, researchers and artists, galleries, performances, parties and a weekly artists’ market – and it hosted the MassChallenge accelerator.',
        'In 2021, in a joint venture with Social Space, the ground floor became a pop-up mall for Jerusalem makers whose businesses were hit by COVID-19. Activity ended in 2023 when renovation began. Xnet named Beit Alliance one of “the best buildings of 2016 in Israel”.',
      ],
    },
    facts: {
      he: ['2,500 מ"ר בשלוש קומות', '130 יוצרים וסטארטאפיסטים קבועים', 'כ-80 אירועי אמנות ותרבות בשנה', 'אירוח אקסלרטור MassChallenge'],
      en: ['2,500 m² over three floors', '130 resident creators and start-up founders', 'About 80 arts and culture events a year', 'Home to the MassChallenge accelerator'],
    },
    lesson: {
      he: 'שימוש ביניים בנכס נטוש מחייה שכונה שלמה – ומייצר ערך מוכח עוד לפני שהבנייה מתחילה.',
      en: 'Interim use of an abandoned property revives a whole neighborhood – creating proven value before construction even begins.',
    },
    caseStudy: {
      failure: { he: 'מבנה היסטורי בן שלוש קומות בלב שוק מחנה יהודה שעמד נטוש 15 שנה לפני פיתוחו.', en: 'A three-story historic building in the heart of Mahane Yehuda market, abandoned for 15 years before its development.' },
      partners: { he: 'קרן הנדל"ן JTLV (עמיר בירם, נחום רוזנברגר, ליאו נואי), אקסלרטור MassChallenge, המרחב החברתי (2021).', en: 'The JTLV real-estate fund (Amir Biram, Nahum Rosenberger, Leo Noé), the MassChallenge accelerator, Social Space (2021).' },
      scale: { he: '2,500 מ"ר, 7 סטודיואים, 130 יוצרים ועסקים קבועים, כ-80 אירועי תרבות בשנה וקניון פופ-אפ ליוצרים.', en: '2,500 m², 7 studios, 130 resident creators and businesses, about 80 cultural events a year and a makers’ pop-up mall.' },
      outcome: { he: 'אשכול כלכלה יצירתית פעיל 2016–2023 שהחזיר פעילות לנכס עד תחילת השיפוץ; נבחר לאחד הבניינים הטובים של 2016 (Xnet).', en: 'An active creative-economy cluster 2016–2023 that brought the property back to life until renovation began; named one of the best buildings of 2016 (Xnet).' },
    },
    adoptedBy: { he: 'שימוש ביניים עד לפיתוח הנכס', en: 'Interim use until development' },
  },
  {
    slug: 'restreet',
    kind: 'urban',
    name: { he: 'RE:STREET – ריסטריט', en: 'RE:STREET' },
    years: { he: '2018–2023', en: '2018–2023' },
    status: { he: 'הועבר לניהול קרן ליכטאג', en: 'Handed over to the Leichtag Foundation' },
    image: 'creator-workstation',
    imageAlt: {
      he: 'יוצר יושב מול עמדת עבודה עם מסכי מחשב בחלל עבודה משותף',
      en: 'A creator sitting at a workstation with computer screens in a shared workspace',
    },
    summary: {
      he: 'חלל עבודה משותף לעצמאים ועסקים יצירתיים ברחוב שלומציון המלכה – להזרים רוח צעירה למרכז העיר.',
      en: 'A coworking space for freelancers and creative businesses on Shlomtzion HaMalka Street – bringing young energy back to the city center.',
    },
    body: {
      he: [
        'ריסטריט הוקם ב-2018 מתוך צורך של קהילת העצמאים בירושלים במרחב עבודה במיקום מרכזי, בשיתוף עם המודל הירושלמי.',
        'בחלל עבדו אדריכלים, קבוצות ועמותות ירושלמיות ופרילנסרים, והתקיימו בו אירועים לרשת המקצועית של הדיירים, שעודדו שיתופי פעולה בין העסקים היצירתיים בעיר.',
        'מאז 2023 המקום מנוהל על ידי קרן ליכטאג – עוד פרויקט שהוקם, הוכיח את עצמו והועבר לשותף להמשך פעילות.',
      ],
      en: [
        'RE:STREET was founded in 2018 in response to Jerusalem freelancers’ need for a central workspace, in partnership with the Jerusalem Model.',
        'Architects, Jerusalem groups and NGOs and freelancers worked in the space, which hosted events for its professional network and encouraged collaboration among the city’s creative businesses.',
        'Since 2023 it has been managed by the Leichtag Foundation – another project that was established, proved itself and was handed over to a partner.',
      ],
    },
    facts: {
      he: ['חלל עבודה במרכז העיר', 'רשת מקצועית של עסקים יצירתיים', 'הועבר לניהול קרן ליכטאג'],
      en: ['A workspace in the city center', 'A professional network of creative businesses', 'Handed over to the Leichtag Foundation'],
    },
    lesson: {
      he: 'עסקים יצירתיים קטנים צריכים קהילה וכתובת – וכשהם מקבלים אותן, הם מחזירים חיים למרכז העיר.',
      en: 'Small creative businesses need a community and an address – and when they have them, they bring life back to the city center.',
    },
    caseStudy: {
      failure: { he: 'ירידה בפעילות הכלכלית ובתנועת המבקרים במרכז העיר, וחוסר במרחבי עבודה לעצמאים ולעסקים יצירתיים.', en: 'Declining economic activity and footfall downtown, and a shortage of workspace for freelancers and creative businesses.' },
      partners: { he: 'המודל הירושלמי, קרן ליכטאג, עסקים יצירתיים וארגונים ירושלמיים.', en: 'The Jerusalem Model, the Leichtag Foundation, creative businesses and Jerusalem organizations.' },
      scale: { he: 'חלל עבודה ואירועים ברחוב שלומציון המלכה לאדריכלים, פרילנסרים, קבוצות ועמותות.', en: 'A workspace and event venue on Shlomtzion HaMalka Street for architects, freelancers, groups and NGOs.' },
      outcome: { he: 'הוקם ב-2018 והועבר ב-2023 לניהול קבע של קרן ליכטאג.', en: 'Founded in 2018 and handed over in 2023 to permanent management by the Leichtag Foundation.' },
    },
    adoptedBy: { he: 'בניהול קרן ליכטאג', en: 'Managed by the Leichtag Foundation' },
  },
  {
    slug: 'toolbox',
    kind: 'program',
    name: { he: 'ToolBox – תוכנית האצה ליוצרים', en: 'ToolBox Accelerator' },
    years: { he: 'מאז 2012', en: 'Since 2012' },
    status: { he: 'תוכנית', en: 'Program' },
    image: 'painter-studio',
    imageAlt: {
      he: 'אמן עומד בסטודיו ליד כן ציור ועבודות תלויות על הקיר',
      en: 'An artist standing in a studio beside an easel with works hanging on the wall',
    },
    summary: {
      he: 'תוכנית האצה עסקית למעצבים, מאיירים ואנשי מדיה – "שנה ד׳" שמלמדת את מה שלא מלמדים באקדמיה.',
      en: 'A business accelerator for designers, illustrators and media creators – a “fourth year” teaching what art school doesn’t.',
    },
    body: {
      he: [
        'ToolBox נפתחה ב-2012 כתוכנית להכשרה עסקית-אמנותית של אמנים צעירים, ובמשך השנים הפכה לאקסלרטור למקצועות העצמאיים: עיצוב גרפי, UX/UI, עיצוב תעשייתי ואיור. התוכנית פועלת בשיתוף הרשות לפיתוח ירושלים.',
        'בכל מחזור נבחרים 10–15 בוגרי בתי ספר לאמנות ולעיצוב בעיר, שמקבלים מלגה, ליווי אישי, סדנאות וחשיפה ללקוחות ולמשקיעים. התוכנית מסתיימת באירוע תוצרים ובהצטרפות לקהילת הבוגרים.',
        'מאז קיץ 2020 פועלת גם ToolBox Express – תוכנית קצרה וממוקדת לצעירים המעוניינים לפתוח עסק עצמאי קטן לצד עבודה שכירה.',
      ],
      en: [
        'ToolBox opened in 2012 as a business-and-arts training program for young artists and has since become an accelerator for freelance professions: graphic design, UX/UI, industrial design and illustration. It runs in partnership with the Jerusalem Development Authority.',
        'Each cohort selects 10–15 graduates of the city’s art and design schools, who receive a stipend, personal mentoring, workshops and exposure to clients and investors. The program ends with a showcase and entry into the alumni community.',
        'Since summer 2020, ToolBox Express offers a short, focused track for young people who want to open a small freelance business alongside salaried work.',
      ],
    },
    facts: {
      he: ['10–15 משתתפים בכל מחזור', 'מלגה, מנטורינג וסדנאות', 'בשיתוף הרשות לפיתוח ירושלים'],
      en: ['10–15 participants per cohort', 'Stipend, mentoring and workshops', 'In partnership with the Jerusalem Development Authority'],
    },
    lesson: {
      he: 'כדי שיוצרים יישארו בעיר, הם צריכים פרנסה. הכשרה עסקית ממוקדת הופכת כישרון לעסק מקומי.',
      en: 'For creators to stay, they need a livelihood. Focused business training turns talent into a local business.',
    },
  },
  {
    slug: 'interns',
    kind: 'urban',
    name: { he: 'פרויקט המתמחים', en: 'The Interns Project' },
    years: { he: '2003–2008', en: '2003–2008' },
    status: { he: 'הפך לתוכנית ארצית ("הדבר הבא")', en: 'Became a national program (“HaDavar HaBa”)' },
    image: 'courtyard-conference',
    imageAlt: {
      he: 'קהל צעירים יושב בחצר ומקשיב לכנס',
      en: 'An audience of young people sitting in a courtyard listening to a conference',
    },
    summary: {
      he: 'התוכנית הראשונה בישראל ששידכה סטודנטים לתעסוקה בעירם – 65% מהבוגרים נשארו בירושלים.',
      en: 'Israel’s first program matching students with jobs in their city – 65% of graduates stayed in Jerusalem.',
    },
    body: {
      he: [
        'פרויקט המתמחים הירושלמי היה הראשון מסוגו בישראל: שידוך בין סטודנטים בשנה האחרונה לתואר לבין מעסיקים ירושלמים ממגוון סקטורים – ביו-מד, דיפלומטיה וממשל, כלכלה וניהול, הייטק, עיצוב, תקשורת ועוד.',
        'יותר מ-2,000 בוגרים הושמו בהתמחויות. 65% מהם נשארו לגור בירושלים לפחות שנה לאחר התואר – לעומת כ-38% בקרב כלל הסטודנטים. חלקם הקימו עסקים יצירתיים חדשים בעיר.',
        'בעקבות ההצלחה, ולבקשת השותפים, הובילה העמותה את הפיכת הפרויקט לתוכנית ארצית במספר מוקדים – ולאחר מכן ביצעה "אקזיט" הדרגתי לקרן רוטשילד-קיסריה, שמפעילה אותו כתוכנית "הדבר הבא".',
      ],
      en: [
        'The Jerusalem Interns Project was the first of its kind in Israel: matching final-year students with Jerusalem employers across sectors – biomed, diplomacy and government, economics and management, high-tech, design, communications and more.',
        'Over 2,000 graduates were placed in internships. 65% of them stayed in Jerusalem at least a year after graduating – compared to about 38% of students overall. Some went on to found new creative businesses in the city.',
        'Following its success, and at partners’ request, New Spirit led its expansion into a national program with several hubs – then completed a gradual “exit” to the Rothschild Caesarea Foundation, which runs it as “HaDavar HaBa” (The Next Thing).',
      ],
    },
    facts: {
      he: ['2,000+ בוגרים הושמו', '65% נשארו בעיר (לעומת 38%)', 'הורחב לתוכנית ארצית', 'הועבר לקרן רוטשילד-קיסריה'],
      en: ['2,000+ graduates placed', '65% stayed in the city (vs. 38%)', 'Scaled into a national program', 'Handed over to the Rothschild Caesarea Foundation'],
    },
    lesson: {
      he: 'מודל מקומי שמוכיח את עצמו יכול לגדול לתוכנית ארצית – ולעבור לידיים של שותף גדול ממנו.',
      en: 'A local model that proves itself can grow into a national program – and pass into the hands of a larger partner.',
    },
    caseStudy: {
      failure: { he: 'בריחת בוגרי אקדמיה מירושלים בתום הלימודים – בשנת 2011 לבדה עזבו את העיר 5,101 צעירים.', en: 'Graduates leaving Jerusalem after their studies – in 2011 alone, 5,101 young adults left the city.' },
      partners: { he: 'מעסיקים ירושלמים ממגוון סקטורים, הרשות לפיתוח ירושלים וקרן רוטשילד-קיסריה.', en: 'Jerusalem employers across sectors, the Jerusalem Development Authority and the Rothschild Caesarea Foundation.' },
      scale: { he: 'יותר מ-2,000 בוגרים הושמו; כ-500 מתמחים בשנה בשמונה מסלולים מקצועיים.', en: 'Over 2,000 graduates placed; about 500 interns a year across eight professional tracks.' },
      outcome: { he: '65% מהבוגרים נשארו בעיר (לעומת כ-38%). הפרויקט הורחב לתוכנית ארצית והועבר לקרן רוטשילד-קיסריה ("הדבר הבא").', en: '65% of graduates stayed in the city (vs. about 38%). The project scaled nationally and was handed over to the Rothschild Caesarea Foundation (“HaDavar HaBa”).' },
    },
    adoptedBy: { he: 'תוכנית ארצית של קרן רוטשילד-קיסריה', en: 'A national Rothschild Caesarea program' },
  },
  {
    slug: 'young-communities',
    kind: 'urban',
    name: { he: 'קהילות צעירים ו"עושים שכונה"', en: 'Young Communities & “Osim Shchuna”' },
    years: { he: '2007–2016', en: '2007–2016' },
    status: { he: 'הוטמע במדיניות העירונית', en: 'Embedded in municipal policy' },
    image: 'kids-mural',
    imageAlt: {
      he: 'ילדים ומבוגרים מציירים יחד על קיר במסדרון',
      en: 'Children and adults painting together on a corridor wall',
    },
    summary: {
      he: 'כ-50 קהילות וקבוצות משימה – כ-700 צעירים, סטודנטים ואמנים – שהתיישבו בשכונות והובילו בהן פרויקטים במרחב הציבורי.',
      en: 'About 50 communities and task groups – some 700 young people, students and artists – who settled in neighborhoods and led public-space projects.',
    },
    body: {
      he: [
        'במקום מבצעי התנדבות חד-פעמיים, החלה העמותה ב-2007 לבסס קהילות קטנות ואורגניות של צעירים שבחרו לגור בשכונות שבהן נדרש חיזוק – קריית היובל, הקטמונים, הגבעה הצרפתית, גילה, מוסררה, נחלאות ועוד – ולעסוק בהן בעשייה משותפת.',
        'במיזם "עושים שכונה", שהופעל במשותף עם הרשות לפיתוח ירושלים, קמו עשרות פרויקטים פיזיים וחברתיים במרחב הציבורי: מועדוני נוער, גינות קהילתיות, מכינה קדם-צבאית, ספריות רחוב, "המירוץ למפלצת" ועוד. כל חבר קבוצה התחייב ל-200 שעות עשייה בשנה.',
        'בשכונות שבהן פעלו הקהילות נרשמה הגירה חיובית של צעירים ושיפור בדימוי השכונה. המודל הוטמע במדיניות העירונית כ"שכונה צעירה", ובשנת 2010 זכתה קבוצת רוכשים צעירים בהובלת העמותה במכרז לבניית 80 דירות בעיר.',
      ],
      en: [
        'Instead of one-off volunteering drives, in 2007 New Spirit began building small, organic communities of young people who chose to live in neighborhoods that needed strengthening – Kiryat HaYovel, the Katamonim, French Hill, Gilo, Musrara, Nachlaot and more – and to work there together.',
        'In “Osim Shchuna” (Making a Neighborhood), run jointly with the Jerusalem Development Authority, dozens of physical and social projects were created in public space: youth clubs, community gardens, a pre-military academy, street libraries, “The Monster Race” and more. Each group member committed to 200 hours of action a year.',
        'Neighborhoods where the communities worked saw positive migration of young people and an improved image. The model was adopted into municipal policy as “Young Neighborhood”, and in 2010 a young buyers’ group led by New Spirit won a tender to build 80 apartments in the city.',
      ],
    },
    facts: {
      he: ['כ-50 קהילות וקבוצות משימה', 'כ-700 משתתפים', 'עשרות פרויקטים במרחב הציבורי', 'אומץ כמדיניות "שכונה צעירה"'],
      en: ['About 50 communities and task groups', 'About 700 participants', 'Dozens of public-space projects', 'Adopted as “Young Neighborhood” policy'],
    },
    lesson: {
      he: 'קהילה היא הכלי האפקטיבי ביותר להשאיר צעירים בעיר – ושכונה שבה יש קהילה צעירה פעילה הופכת למוקד משיכה.',
      en: 'Community is the most effective tool for keeping young people in a city – and a neighborhood with an active young community becomes a magnet.',
    },
    caseStudy: {
      failure: { he: 'הגירה שלילית של צעירים ושכונות שאיבדו אוכלוסייה צעירה ופעילה.', en: 'Negative migration of young people, and neighborhoods losing their young, active population.' },
      partners: { he: 'הרשות לפיתוח ירושלים ("עיר אקדמיה"), עיריית ירושלים, מפעל הפיס (מלגות) ועשרות קבוצות צעירים.', en: 'The Jerusalem Development Authority (“City of Academia”), the Jerusalem Municipality, Mifal HaPais (scholarships) and dozens of young groups.' },
      scale: { he: 'כ-50 קהילות וקבוצות משימה, כ-700 משתתפים; תקציב "עושים שכונה" 3.4 מיליון ש"ח (2014–2015), 200 שעות עשייה למשתתף בשנה.', en: 'About 50 communities and task groups, some 700 participants; “Osim Shchuna” budget of NIS 3.4 million (2014–2015), 200 hours of action per participant per year.' },
      outcome: { he: 'הגירה חיובית של צעירים לשכונות; המודל הוטמע כמדיניות העירונית המתוקצבת "שכונה צעירה".', en: 'Positive migration of young people into the neighborhoods; the model was embedded as the funded municipal policy “Young Neighborhood”.' },
    },
    adoptedBy: { he: 'מדיניות עירונית: "שכונה צעירה"', en: 'Municipal policy: “Young Neighborhood”' },
  },
  {
    slug: 'professional-networks',
    kind: 'program',
    name: { he: 'רשתות מקצועיות', en: 'Professional Networks' },
    years: { he: '2015–2017', en: '2015–2017' },
    status: { he: 'הושלם', en: 'Completed' },
    image: 'opening-crowd',
    imageAlt: {
      he: 'קהל רב עומד ומקשיב לנאום בערב פתיחה',
      en: 'A large crowd standing and listening to a speech at an opening evening',
    },
    summary: {
      he: 'רשתות של עובדי ממשל צעירים, משפטנים, חוקרים, רופאים ואמנים – יישום תיאוריית "המעמד היצירתי" בירושלים.',
      en: 'Networks of young civil servants, lawyers, researchers, doctors and artists – applying “creative class” theory in Jerusalem.',
    },
    body: {
      he: [
        'בהשראת תיאוריית "המעמד היצירתי" של פרופ׳ ריצ׳רד פלורידה, התמקדה העמותה ב"מחוללי שינוי" – כ-5% מהצעירים, שבכוחם להשפיע על הסביבה כולה – בארבעה אשכולות: אמנויות ומדעי הרוח, כלכלה יצירתית, ממשל ושינוי חברתי, וחדשנות באורח חיים.',
        'הוקמו רשתות ייעודיות לעובדי מדינה צעירים, משפטנים, חוקרים ודוקטורנטים, רופאים ואמנים, לצד אירועי תוכן ומיתוג כמו "מנכ"לים על הבר", "משפטנים על הבר", ועידות ממשל שנתיות, פופ-אפ בר בקריית הממשלה ותוכנית הרדיו "מקדמיה".',
        'הרשתות קידמו גם פתרונות מעשיים לצעירים – קבוצות רכישה לדיור ומעונות יום מותאמים – במטרה למתג את ירושלים כ"עיר ממשל" אטרקטיבית.',
      ],
      en: [
        'Inspired by Prof. Richard Florida’s “creative class” theory, New Spirit focused on “change makers” – about 5% of young people, who can influence their whole environment – in four clusters: arts and humanities, the creative economy, governance and social change, and lifestyle innovation.',
        'Dedicated networks were built for young civil servants, lawyers, researchers and PhD candidates, doctors and artists, alongside content and branding events such as “CEOs at the Bar”, “Lawyers at the Bar”, annual governance conferences, a pop-up bar in the government precinct and the radio show “Makdemia”.',
        'The networks also advanced practical solutions for young people – housing purchase groups and tailored day-care – aiming to brand Jerusalem as an attractive “capital of governance”.',
      ],
    },
    facts: {
      he: ['5 רשתות מקצועיות', '4 אשכולות של "המעמד היצירתי"', 'אירועי תוכן, ועידות ותוכנית רדיו'],
      en: ['5 professional networks', '4 “creative class” clusters', 'Content events, conferences and a radio show'],
    },
    lesson: {
      he: 'עבודה ממוקדת עם קבוצה קטנה של מובילים משפיעה על קהל רחב בהרבה.',
      en: 'Focused work with a small group of leaders influences a much wider public.',
    },
  },
  {
    slug: 'maase-ir',
    kind: 'program',
    name: { he: 'מעשה עיר – מרחב ציבורי', en: 'Maase Ir – Placemaking' },
    years: { he: 'פרויקט רב-שנתי', en: 'Multi-year project' },
    status: { he: 'בשיתוף חברת עדן', en: 'With the Eden Company' },
    image: 'muralist',
    imageAlt: {
      he: 'אמנית מציירת ציור קיר צבעוני',
      en: 'An artist painting a colorful mural',
    },
    summary: {
      he: 'סדרת פרויקטים להתחדשות פיזית-יצירתית במרחב הציבורי – פרי שיתוף פעולה בין אמנים לתושבי השכונות.',
      en: 'A series of creative physical renewal projects in public space – created together by artists and neighborhood residents.',
    },
    body: {
      he: [
        'מעשה עיר הוא סדרת פרויקטים של Placemaking – התחדשות פיזית-יצירתית של המרחב הציבורי, שנעשית במשותף על ידי אמנים ותושבים.',
        'הפרויקטים פזורים ברחבי ירושלים: בשכונות חרדיות, בצפון, במרכז ובמזרח העיר ובאזורי תעשייה – בשיתוף חברת עדן לפיתוח ירושלים.',
      ],
      en: [
        'Maase Ir is a series of placemaking projects – creative physical renewal of public space, carried out jointly by artists and residents.',
        'The projects are spread across Jerusalem: in Haredi neighborhoods, in the north, center and east of the city and in industrial zones – in partnership with the Eden Company for the development of Jerusalem.',
      ],
    },
    facts: {
      he: ['אמנים ותושבים יוצרים יחד', 'פריסה בכל חלקי העיר', 'בשיתוף חברת עדן'],
      en: ['Artists and residents create together', 'Across all parts of the city', 'With the Eden Company'],
    },
    lesson: {
      he: 'אמנות במרחב הציבורי היא שפה משותפת שמחברת בין קהילות שונות מאוד.',
      en: 'Art in public space is a shared language that connects very different communities.',
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
