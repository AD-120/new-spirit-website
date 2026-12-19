/**
 * מקרי בוחן ופרויקטים.
 * כל פרויקט מקבל עמוד משלו בשתי השפות: /projects/<slug>/ ו-/en/projects/<slug>/
 * image = שם קובץ מתוך src/assets/photos (ללא סיומת)
 */
export type L = { he: string; en: string };

export interface Project {
  slug: string;
  /** anchor = מתחמי פעילות ונכסים · urban = כלכלה עירונית, תעסוקה וקהילה · program = תוכניות נוספות */
  kind: 'anchor' | 'urban' | 'program';
  name: L;
  years: L;
  status: L;
  image: string;
  imageAlt: L;
  summary: L;
  body: { he: string[]; en: string[] };
  facts: { he: string[]; en: string[] };
  /** Photo credit (required for Creative Commons photos) */
  credit?: L;
  secondImage?: string;
  secondImageAlt?: L;
  secondCredit?: L;
  /** Official website of the hub / project */
  website?: string;
  /**
   * מקרה בוחן – 5 שדות קבועים: הצורך | מה נעשה | השותפים (ותפקידם) | היקף הפעילות | תוצאות והמשך.
   */
  caseStudy?: { need: L; done: L; partners: L; scale: L; outcome: L };
  /** מי ממשיך את הפעילות היום / מה קרה לה (מוצג בכרטיס) */
  adoptedBy?: L;
  /** מידע חסר להשלמה ע"י העמותה – מוצג רק בסביבת הפיתוח (npm run dev), לא באתר המפורסם */
  todo?: string[];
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
    summary: { he: 'בית אבן מסוף המאה ה-19 בבעלות עיריית ירושלים, שמשמש מאז 2015 מרכז לאמנות ולתרבות: גלריה, בית קפה, סטודיו ומרחבי עבודה.', en: 'A late-19th-century stone house owned by the Jerusalem Municipality, used since 2015 as an arts and culture center: gallery, café, studio and workspaces.' },
    body: {
      he: [
        'המפעל שוכן בבית סרפין-לורנצו ברחוב המערביים 3, בשכונת מחנה ישראל, מאחורי מלון פאלאס ההיסטורי (כיום וולדורף אסטוריה). את הבית בנו בסוף המאה ה-19 האחים אנטון ופסקל סרפין, בני משפחה ערבית-נוצרית ירושלמית. לאורך השנים גרו ופעלו בו דיירים ומוסדות שונים, ובסופו של דבר הוא ננטש.',
        'ב-2015 נכנסה לבית קבוצת אמנים ירושלמים בשם "בית ריק". הקבוצה שיפצה אותו והקימה בו גלריה, בר-קפה, סדנה, חללי עבודה משותפים לבוגרי בתי הספר לאמנות בעיר ותוכנית שהות לאמנים מחו"ל. מאות יוצרים השתתפו מאז בעבודה על המבנה, והציבור מוזמן להצטרף, למשל במפגשים הקבועים בימי שלישי.',
        'כיום פועלים במקום גלריה עם תערוכות מתחלפות ותערוכת קבע, בר-קפה Room, חנות עיצוב ואמנות, סטודיו שיתופי וקורסים, מרחבי עבודה פתוחים, מרכז מבקרים ואירוח קבוצות, לצד הופעות תיאטרון, מחול ומוזיקה. הפעילות מתקיימת בעברית, בערבית ובאנגלית.',
        'המבנה בבעלות עיריית ירושלים. המפעל הוקם במסגרת עמותת בר-קיימא לתרבות, אמנות, מוסיקה ושלום, ופועל כיום כחלק מרוח חדשה, בתמיכת עיריית ירושלים ומשרד התרבות והספורט.',
      ],
      en: [
        'HaMiffal is housed in the Serafin-Lorenzo House at 3 HaMa’aravim Street in the Mahane Israel neighborhood, behind the historic Palace Hotel (today the Waldorf Astoria). The house was built in the late 19th century by brothers Anton and Pascal Serafin, of a Jerusalem Christian-Arab family. Over the years it housed various residents and institutions, and eventually it was abandoned.',
        'In 2015 a group of Jerusalem artists called “Empty House” (Bayit Reik) moved in. The group renovated the house and set up a gallery, a bar-café, a workshop, shared workspaces for graduates of the city’s art schools and a residency for artists from abroad. Hundreds of creators have since worked on the building, and the public can take part, for example at the regular Tuesday sessions.',
        'Today the house includes a gallery with changing and permanent exhibitions, the Room bar-café, a design and art shop, a shared studio and courses, open workspaces, a visitor center and group hosting, as well as theater, dance and music. Activities take place in Hebrew, Arabic and English.',
        'The building is owned by the Jerusalem Municipality. HaMiffal was founded within the Bar-Kayama Association for Culture, Art, Music and Peace, and today operates as part of New Spirit, with support from the Jerusalem Municipality and the Ministry of Culture and Sport.',
      ],
    },
    facts: {
      he: ['רחוב המערביים 3, ירושלים', 'בית מסוף המאה ה-19 בבעלות העירייה', 'גלריה, בר-קפה, חנות, סטודיו ומרחבי עבודה', 'פעילות בעברית, בערבית ובאנגלית'],
      en: ['3 HaMa’aravim St., Jerusalem', 'A late-19th-century house owned by the municipality', 'Gallery, bar-café, shop, studio and workspaces', 'Activities in Hebrew, Arabic and English'],
    },
    caseStudy: {
      need: { he: 'בית היסטורי בבעלות העירייה, במרכז העיר, שעמד נטוש.', en: 'A municipally owned historic house in the city center that stood abandoned.' },
      done: { he: 'שיפוץ הבית בידי קבוצת אמנים והפעלתו כמרכז לאמנות ולתרבות הפתוח לציבור.', en: 'The house was renovated by an artists’ group and is run as an arts and culture center open to the public.' },
      partners: { he: 'עיריית ירושלים – בעלת הנכס ותומכת בפעילות; משרד התרבות והספורט – תומך; עמותת בר-קיימא – הגוף שבמסגרתו הוקם המקום; קבוצת "בית ריק" – היוזמים והמפעילים בשטח.', en: 'Jerusalem Municipality – property owner and supporter; Ministry of Culture and Sport – supporter; Bar-Kayama Association – the body within which the place was founded; the “Empty House” group – initiators and on-site operators.' },
      scale: { he: 'בית בן שתי קומות עם גלריה, בר-קפה, חנות, סטודיו שיתופי, מרחבי עבודה ומרכז מבקרים.', en: 'A two-story house with a gallery, bar-café, shop, shared studio, workspaces and a visitor center.' },
      outcome: { he: 'פועל ברציפות מאז 2015, כיום כחלק מרוח חדשה.', en: 'Operating continuously since 2015, today as part of New Spirit.' },
    },
    adoptedBy: { he: 'פעיל, כחלק מרוח חדשה', en: 'Active, as part of New Spirit' },
    todo: ['נדרש להשלים: מספר מבקרים בשנה ומספר יוצרים פעילים במפעל', 'נדרש לאמת: שנת הפתיחה – ויקיפדיה מציינת 2016, אתר המפעל 2015'],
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
    summary: { he: 'שימוש ביניים במתחם שערי צדק ורשות השידור ברחוב יפו 161, עד לתחילת הפיתוח: מקום עבודה לעשרות קולקטיבים, ארגונים ועסקים.', en: 'Interim use of the Shaarei Tzedek and Broadcasting Authority complex at 161 Jaffa Street until development begins: a workplace for dozens of collectives, organizations and businesses.' },
    body: {
      he: [
        'בינואר 2021 נפתח בית רוח חדשה במתחם שערי צדק הישן ורשות השידור ברחוב יפו 161 בירושלים. חברת ישראל קנדה, שרכשה את המבנה, העמידה אותו לשימוש העמותה עד לתחילת הפיתוח במתחם.',
        'במבנה פעלו עשרות קולקטיבים של אמנים, יוצרים עצמאיים, ארגונים חברתיים וקהילתיים, מאיצי יזמות, סטארט-אפים ועסקים יצירתיים. בין היתר פעלו בו יוצרי קולנוע ואנימציה, גלריה של הביאנלה של ירושלים, תזמורת הבארוק ירושלים, סטודיו ליוגה, סדנת אופניים שיתופית ואולפני וידאו ופודקאסטים שהשתמשו בתשתיות רשות השידור.',
        'הדיירים היו שותפים בהפעלת המקום ובתוכנית הציבורית שלו. ב-2023 עברה ההפעלה לארגון המרחב החברתי, שממשיך בה.',
      ],
      en: [
        'In January 2021 Beit Ruach Hadasha opened in the former Shaarei Tzedek hospital and Broadcasting Authority complex at 161 Jaffa Street, Jerusalem. Israel Canada, which bought the building, made it available to New Spirit until development of the site begins.',
        'Dozens of artists’ collectives, independent creators, social and community organizations, accelerators, start-ups and creative businesses worked in the building. Among them were film and animation makers, a Jerusalem Biennale gallery, the Jerusalem Baroque Orchestra, a yoga studio, a cooperative bike workshop, and video and podcast studios using the Broadcasting Authority’s facilities.',
        'Tenants took part in running the place and its public program. In 2023 operation passed to Social Space, which continues it.',
      ],
    },
    facts: {
      he: ['מבנה היסטורי ברחוב יפו 161', 'עשרות קולקטיבים, ארגונים ועסקים', 'שימוש זמני עד לתחילת הפיתוח', 'ההפעלה הועברה למרחב החברתי ב-2023'],
      en: ['A historic building at 161 Jaffa St.', 'Dozens of collectives, organizations and businesses', 'Temporary use until development begins', 'Operation passed to Social Space in 2023'],
    },
    caseStudy: {
      need: { he: 'מתחם היסטורי גדול ברחוב יפו שעמד ריק עד לתחילת פיתוח נדל"ני.', en: 'A large historic complex on Jaffa Street standing empty until real-estate development begins.' },
      done: { he: 'הפעלת המבנה כמקום עבודה ופעילות לארגונים, ליוצרים ולעסקים, וניהול התוכנית הציבורית בו.', en: 'Running the building as a workplace and activity space for organizations, creators and businesses, and managing its public program.' },
      partners: { he: 'ישראל קנדה – בעלת הנכס, העמידה אותו לשימוש; המרחב החברתי – הגוף שקיבל את ההפעלה ב-2023; הביאנלה של ירושלים, תזמורת הבארוק ירושלים ועשרות ארגונים נוספים – דיירים.', en: 'Israel Canada – property owner, provided the building; Social Space – took over operation in 2023; the Jerusalem Biennale, the Jerusalem Baroque Orchestra and dozens of other organizations – tenants.' },
      scale: { he: 'עשרות קולקטיבים, ארגונים, מאיצים ועסקים יצירתיים, כולל אולפנים בתשתיות רשות השידור.', en: 'Dozens of collectives, organizations, accelerators and creative businesses, including studios in the Broadcasting Authority facilities.' },
      outcome: { he: 'פעל בניהול העמותה בשנים 2021–2023; מאז 2023 ההפעלה בידי המרחב החברתי.', en: 'Run by New Spirit in 2021–2023; operated by Social Space since 2023.' },
    },
    adoptedBy: { he: 'מאז 2023 בהפעלת המרחב החברתי', en: 'Operated by Social Space since 2023' },
    todo: ['נדרש להשלים: מספר הארגונים והעסקים שפעלו במבנה, שטח במ"ר ומספר אירועים או מבקרים'],
  },
  {
    slug: 'beit-alliance',
    kind: 'anchor',
    name: { he: 'בית אליאנס', en: 'Beit Alliance' },
    years: { he: '2016–2023', en: '2016–2023' },
    status: { he: 'הסתיים (2023), לקראת שיפוץ המבנה', en: 'Ended (2023) ahead of renovation' },
    image: 'tv-wall',
    imageAlt: {
      he: 'מבקרים בתערוכה מול קיר של מסכי טלוויזיה ישנים',
      en: 'Visitors at an exhibition facing a wall of old television screens',
    },
    summary: { he: '2,500 מ"ר בשלוש קומות בשוק מחנה יהודה, בשימוש ביניים: 130 יוצרים ועסקים, 7 סטודיואים ואקסלרטור, וכ-80 אירועי תרבות בשנה.', en: '2,500 m² over three floors in Mahane Yehuda market, in interim use: 130 creators and businesses, 7 studios, an accelerator and about 80 cultural events a year.' },
    body: {
      he: [
        'בית אליאנס ההיסטורי, בלב שוק מחנה יהודה, עמד ריק במשך 15 שנה. ב-2016 העמידו אותו אנשי העסקים עמיר בירם, נחום רוזנברגר וליאו נואי (JTLV, יזמי מתחם כי"ח) לשימוש זמני של רוח חדשה.',
        'העמותה הפעילה את שלוש קומות המבנה: 7 סטודיואים לקבוצות יוצרים, חללי עבודה למעצבים, לחוקרים ולאמנים, גלריות, הופעות ושוק אמנים שבועי. במבנה פעל גם אקסלרטור MassChallenge.',
        'ב-2021, במיזם משותף עם המרחב החברתי, הוסבה קומת הכניסה לחנות זמנית של יוצרים ירושלמים שעסקיהם נפגעו בתקופת הקורונה. ב-2023 הסתיימה הפעילות והחל שיפוץ המבנה. Xnet בחר בבית אליאנס כאחד "הבניינים הטובים של 2016 בישראל".',
      ],
      en: [
        'The historic Alliance building, in the heart of the Mahane Yehuda market, stood empty for 15 years. In 2016 businessmen Amir Biram, Nahum Rosenberger and Leo Noé (JTLV, developers of the Kiach complex) made it available to New Spirit for temporary use.',
        'New Spirit ran all three floors: 7 studios for artists’ groups, workspaces for designers, researchers and artists, galleries, performances and a weekly artists’ market. The MassChallenge accelerator also operated in the building.',
        'In 2021, in a joint venture with Social Space, the ground floor became a temporary store for Jerusalem makers whose businesses were hit during COVID-19. Activity ended in 2023 when renovation began. Xnet named Beit Alliance one of “the best buildings of 2016 in Israel”.',
      ],
    },
    facts: {
      he: ['2,500 מ"ר בשלוש קומות', '130 יוצרים ויזמים קבועים', 'כ-80 אירועי אמנות ותרבות בשנה', 'אקסלרטור MassChallenge'],
      en: ['2,500 m² over three floors', '130 resident creators and entrepreneurs', 'About 80 arts and culture events a year', 'MassChallenge accelerator'],
    },
    caseStudy: {
      need: { he: 'מבנה היסטורי בן שלוש קומות בשוק מחנה יהודה שעמד ריק 15 שנה, עד לפיתוחו.', en: 'A three-story historic building in Mahane Yehuda market that stood empty for 15 years, pending development.' },
      done: { he: 'הפעלת המבנה כמתחם עבודה ותרבות ליוצרים, לעסקים ולסטארט-אפים, עם תוכנית אירועים פתוחה לציבור.', en: 'Running the building as a work and culture hub for creators, businesses and start-ups, with a public events program.' },
      partners: { he: 'JTLV (עמיר בירם, נחום רוזנברגר, ליאו נואי) – בעלי הנכס, העמידו אותו לשימוש; MassChallenge – אקסלרטור שפעל במבנה; המרחב החברתי – שותף בחנות היוצרים הזמנית (2021).', en: 'JTLV (Amir Biram, Nahum Rosenberger, Leo Noé) – property owners, provided the building; MassChallenge – accelerator based in the building; Social Space – partner in the temporary makers’ store (2021).' },
      scale: { he: '2,500 מ"ר, 7 סטודיואים, 130 יוצרים ועסקים קבועים וכ-80 אירועי תרבות בשנה.', en: '2,500 m², 7 studios, 130 resident creators and businesses and about 80 cultural events a year.' },
      outcome: { he: 'המבנה פעל בשנים 2016–2023, עד לתחילת השיפוץ. נבחר לאחד הבניינים הטובים של 2016 (Xnet).', en: 'The building was active from 2016 to 2023, until renovation began. Named one of the best buildings of 2016 (Xnet).' },
    },
    adoptedBy: { he: 'שימוש ביניים עד לשיפוץ המבנה (2016–2023)', en: 'Interim use until renovation (2016–2023)' },
    todo: ['נדרש להשלים: מספר מבקרים בשנה ומספר העסקים שהמשיכו לפעול בעיר אחרי 2023'],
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
    summary: { he: 'חלל עבודה ואירועים לעצמאים, לעסקים יצירתיים ולארגונים ברחוב שלומציון המלכה במרכז ירושלים. מאז 2023 בניהול קרן ליכטאג.', en: 'A workspace and event venue for freelancers, creative businesses and organizations on Shlomtzion HaMalka Street in central Jerusalem. Managed by the Leichtag Foundation since 2023.' },
    body: {
      he: [
        'ריסטריט הוקם ב-2018, בשיתוף המודל הירושלמי, כדי לתת לעצמאים ולעסקים יצירתיים בירושלים מקום עבודה במרכז העיר.',
        'בחלל עבדו אדריכלים, פרילנסרים, קבוצות ועמותות ירושלמיות. התקיימו בו גם אירועים לרשת המקצועית של הדיירים.',
        'ב-2023 עבר ריסטריט לניהול קרן ליכטאג, שממשיכה להפעיל אותו.',
      ],
      en: [
        'RE:STREET was founded in 2018, together with the Jerusalem Model, to give Jerusalem freelancers and creative businesses a place to work in the city center.',
        'Architects, freelancers, Jerusalem groups and NGOs worked in the space. It also hosted events for the tenants’ professional network.',
        'In 2023 RE:STREET passed to the Leichtag Foundation, which continues to run it.',
      ],
    },
    facts: {
      he: ['רחוב שלומציון המלכה, מרכז העיר', 'חלל עבודה ואירועים', 'מאז 2023 בניהול קרן ליכטאג'],
      en: ['Shlomtzion HaMalka St., city center', 'Workspace and event venue', 'Managed by the Leichtag Foundation since 2023'],
    },
    caseStudy: {
      need: { he: 'מחסור במקומות עבודה במרכז העיר לעצמאים ולעסקים יצירתיים קטנים.', en: 'A shortage of workspace in the city center for freelancers and small creative businesses.' },
      done: { he: 'הקמה והפעלה של חלל עבודה ואירועים ברחוב שלומציון המלכה.', en: 'Setting up and running a workspace and event venue on Shlomtzion HaMalka Street.' },
      partners: { he: 'המודל הירושלמי – שותף בהקמה; קרן ליכטאג – מנהלת את המקום מאז 2023; עסקים וארגונים ירושלמיים – דיירים.', en: 'The Jerusalem Model – founding partner; Leichtag Foundation – has managed the space since 2023; Jerusalem businesses and organizations – tenants.' },
      scale: { he: 'חלל עבודה ואירועים לאדריכלים, לפרילנסרים, לקבוצות ולעמותות.', en: 'A workspace and event venue for architects, freelancers, groups and NGOs.' },
      outcome: { he: 'הוקם ב-2018; מאז 2023 בניהול קרן ליכטאג.', en: 'Founded in 2018; managed by the Leichtag Foundation since 2023.' },
    },
    adoptedBy: { he: 'מאז 2023 בניהול קרן ליכטאג', en: 'Managed by the Leichtag Foundation since 2023' },
    todo: ['נדרש להשלים: מספר העסקים והעצמאים שעבדו בריסטריט, שטח במ"ר, ואילו רחובות או חזיתות מסחריות נכללו בפעילות (אם הייתה פעילות מעבר לחלל העבודה)'],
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
    summary: { he: 'תוכנית האצה עסקית לבוגרי בתי ספר לאמנות ולעיצוב בירושלים: מלגה, ליווי אישי וסדנאות.', en: 'A business accelerator for graduates of Jerusalem art and design schools: stipend, personal mentoring and workshops.' },
    body: {
      he: [
        'ToolBox נפתחה ב-2012 כתוכנית להכשרה עסקית של אמנים צעירים. עם השנים היא התמקדה במקצועות העצמאיים: עיצוב גרפי, UX/UI, עיצוב תעשייתי ואיור. התוכנית פועלת בשיתוף הרשות לפיתוח ירושלים.',
        'בכל מחזור משתתפים 10–15 בוגרי בתי ספר לאמנות ולעיצוב בעיר. הם מקבלים מלגה, ליווי אישי וסדנאות, ונפגשים עם לקוחות ומשקיעים. המחזור מסתיים באירוע שבו מוצגות העבודות.',
        'מאז קיץ 2020 פועלת גם ToolBox Express – תוכנית קצרה לצעירים שרוצים לפתוח עסק עצמאי קטן לצד עבודה שכירה.',
      ],
      en: [
        'ToolBox opened in 2012 as a business training program for young artists. Over the years it has focused on freelance professions: graphic design, UX/UI, industrial design and illustration. It runs in partnership with the Jerusalem Development Authority.',
        'Each cohort includes 10–15 graduates of the city’s art and design schools. They receive a stipend, personal mentoring and workshops, and meet clients and investors. The cohort ends with a showcase of their work.',
        'Since summer 2020, ToolBox Express offers a short track for young people who want to open a small freelance business alongside salaried work.',
      ],
    },
    facts: {
      he: ['10–15 משתתפים בכל מחזור', 'מלגה, ליווי אישי וסדנאות', 'בשיתוף הרשות לפיתוח ירושלים'],
      en: ['10–15 participants per cohort', 'Stipend, mentoring and workshops', 'In partnership with the Jerusalem Development Authority'],
    },
    todo: ['נדרש להשלים: מספר מחזורים ובוגרים, ומספר הבוגרים שפתחו עסק בירושלים'],
  },
  {
    slug: 'interns',
    kind: 'urban',
    name: { he: 'פרויקט המתמחים', en: 'The Interns Project' },
    years: { he: '2003–2008', en: '2003–2008' },
    status: { he: 'הועבר לקרן רוטשילד-קיסריה ("הדבר הבא")', en: 'Transferred to the Rothschild Caesarea Foundation (“HaDavar HaBa”)' },
    image: 'courtyard-conference',
    imageAlt: {
      he: 'קהל צעירים יושב בחצר ומקשיב לכנס',
      en: 'An audience of young people sitting in a courtyard listening to a conference',
    },
    summary: { he: 'שיבוץ סטודנטים בשנה האחרונה לתואר בהתמחויות אצל מעסיקים בירושלים. יותר מ-2,000 בוגרים; התוכנית הורחבה לתוכנית ארצית של קרן רוטשילד-קיסריה.', en: 'Placing final-year students in internships with Jerusalem employers. Over 2,000 graduates; the program was expanded into a national Rothschild Caesarea Foundation program.' },
    body: {
      he: [
        'פרויקט המתמחים שיבץ סטודנטים בשנה האחרונה לתואר בהתמחויות אצל מעסיקים בירושלים, במגוון תחומים: ביו-מד, דיפלומטיה וממשל, כלכלה וניהול, הייטק, עיצוב, תקשורת ועוד. לפי מסמכי העמותה, זו הייתה התוכנית הראשונה מסוגה בישראל.',
        'יותר מ-2,000 בוגרים השתבצו בהתמחויות. לפי נתוני העמותה, 65% מהם נשארו לגור בירושלים לפחות שנה אחרי סיום התואר, לעומת כ-38% מכלל הסטודנטים בעיר. כמה מהבוגרים הקימו עסקים בעיר.',
        'בעקבות התוצאות, ביוזמת קרן רוטשילד-קיסריה ושותפים נוספים, הורחב הפרויקט לתוכנית ארצית במספר מוקדים. ההפעלה הועברה בהדרגה לקרן, שמפעילה את התוכנית בשם "הדבר הבא".',
      ],
      en: [
        'The Interns Project placed final-year students in internships with Jerusalem employers across fields: biomed, diplomacy and government, economics and management, high-tech, design, communications and more. According to New Spirit’s records, it was the first program of its kind in Israel.',
        'Over 2,000 graduates were placed. According to New Spirit data, 65% of them were still living in Jerusalem at least a year after graduating, compared with about 38% of all students in the city. Several graduates founded businesses in the city.',
        'Following these results, on the initiative of the Rothschild Caesarea Foundation and other partners, the project was expanded into a national program with several sites. Operation was gradually transferred to the foundation, which runs the program as “HaDavar HaBa”.',
      ],
    },
    facts: {
      he: ['2,000+ בוגרים שובצו', '65% נשארו בעיר לפחות שנה (לעומת כ-38%)', 'הורחב לתוכנית ארצית', 'מופעל כיום בידי קרן רוטשילד-קיסריה'],
      en: ['2,000+ graduates placed', '65% stayed in the city at least a year (vs. about 38%)', 'Expanded into a national program', 'Now run by the Rothschild Caesarea Foundation'],
    },
    caseStudy: {
      need: { he: 'בוגרי אוניברסיטאות ומכללות עזבו את ירושלים בתום הלימודים, בין היתר בגלל מחסור בהזדמנויות תעסוקה.', en: 'University and college graduates were leaving Jerusalem after their studies, partly for lack of job opportunities.' },
      done: { he: 'שיבוץ סטודנטים בהתמחויות אצל מעסיקים בעיר, וליווי שלהם לאורך ההתמחות.', en: 'Placing students in internships with city employers and supporting them through the internship.' },
      partners: { he: 'מעסיקים ירושלמים ממגוון תחומים – קלטו מתמחים; הרשות לפיתוח ירושלים – תקצבה את הרחבת הפרויקט; קרן רוטשילד-קיסריה – הובילה את ההרחבה הארצית ומפעילה כיום את התוכנית.', en: 'Jerusalem employers across fields – hosted interns; Jerusalem Development Authority – funded the project’s expansion; Rothschild Caesarea Foundation – led the national expansion and now runs the program.' },
      scale: { he: 'יותר מ-2,000 בוגרים שובצו בהתמחויות.', en: 'Over 2,000 graduates placed in internships.' },
      outcome: { he: 'לפי נתוני העמותה, 65% מהבוגרים נשארו לגור בירושלים לפחות שנה אחרי התואר, לעומת כ-38% מכלל הסטודנטים בעיר. התוכנית מופעלת היום בידי קרן רוטשילד-קיסריה ברמה ארצית.', en: 'According to New Spirit data, 65% of graduates were still living in Jerusalem at least a year after graduating, compared with about 38% of all students in the city. The program is now run nationally by the Rothschild Caesarea Foundation.' },
    },
    adoptedBy: { he: 'מופעל בידי קרן רוטשילד-קיסריה ("הדבר הבא")', en: 'Run by the Rothschild Caesarea Foundation (“HaDavar HaBa”)' },
    todo: ['נדרש לאמת: שנת המדידה, שיטת המדידה והמקור של נתון ה-65% ושל נתון ההשוואה (38%)', 'נדרש לאמת: מועד העברת התוכנית לקרן רוטשילד-קיסריה'],
  },
  {
    slug: 'young-communities',
    kind: 'urban',
    name: { he: 'קהילות צעירים ו"עושים שכונה"', en: 'Young Communities & “Osim Shchuna”' },
    years: { he: '2007–2016', en: '2007–2016' },
    status: { he: 'מוסד בפרויקט העירוני "שכונה צעירה"', en: 'Institutionalized in the municipal “Young Neighborhood” project' },
    image: 'kids-mural',
    imageAlt: {
      he: 'ילדים ומבוגרים מציירים יחד על קיר במסדרון',
      en: 'Children and adults painting together on a corridor wall',
    },
    summary: { he: 'קהילות של צעירים שגרו בשכונות בירושלים ופעלו בהן. כ-50 קהילות וקבוצות, כ-700 משתתפים; העירייה מיסדה את הגישה בפרויקט "שכונה צעירה".', en: 'Communities of young people who lived and worked in Jerusalem neighborhoods. About 50 communities and groups, some 700 participants; the municipality institutionalized the approach in the “Young Neighborhood” project.' },
    body: {
      he: [
        'ב-2007 התחילה העמותה להקים קהילות קטנות של צעירים שבחרו לגור בשכונות כמו קריית היובל, הקטמונים, הגבעה הצרפתית, גילה, מוסררה ונחלאות, ולפעול בהן יחד.',
        'במיזם "עושים שכונה", שהפעילו במשותף העמותה והרשות לפיתוח ירושלים, הקימו הקבוצות עשרות פרויקטים במרחב הציבורי: מועדוני נוער, גינות קהילתיות, מכינה קדם-צבאית, ספריות רחוב ועוד. כל חבר קבוצה התחייב ל-200 שעות פעילות בשנה, והמשתתפים קיבלו מלגות.',
        'לפי הערכת העמותה, בשכונות שבהן פעלו הקהילות ניכרה הגירה חיובית של צעירים ושיפור בדימוי השכונה. עיריית ירושלים הקימה את פרויקט "שכונה צעירה", שבמסגרתו השכונות האלה קיבלו השקעה עירונית בתחום הצעירים, והרשות לפיתוח ירושלים כללה את תקצוב הקהילות הצעירות בתקציביה.',
      ],
      en: [
        'In 2007 New Spirit began building small communities of young people who chose to live in neighborhoods such as Kiryat HaYovel, the Katamonim, French Hill, Gilo, Musrara and Nachlaot, and to work there together.',
        'In “Osim Shchuna” (Making a Neighborhood), run jointly by New Spirit and the Jerusalem Development Authority, the groups created dozens of public-space projects: youth clubs, community gardens, a pre-military academy, street libraries and more. Each group member committed to 200 hours of activity a year, and participants received scholarships.',
        'According to New Spirit’s assessment, neighborhoods where the communities worked saw positive migration of young people and an improved image. The Jerusalem Municipality set up the “Young Neighborhood” project, through which these neighborhoods received municipal investment for young adults, and the Jerusalem Development Authority included funding for young communities in its budgets.',
      ],
    },
    facts: {
      he: ['כ-50 קהילות וקבוצות', 'כ-700 משתתפים', 'עשרות פרויקטים במרחב הציבורי', 'מוסד בפרויקט העירוני "שכונה צעירה"'],
      en: ['About 50 communities and groups', 'About 700 participants', 'Dozens of public-space projects', 'Institutionalized in the municipal “Young Neighborhood” project'],
    },
    caseStudy: {
      need: { he: 'עזיבה של צעירים את העיר, ושכונות שבהן הלך ופחת מספר הצעירים הפעילים.', en: 'Young people leaving the city, and neighborhoods with a declining number of active young residents.' },
      done: { he: 'הקמה וליווי של קהילות צעירים שגרו בשכונות והפעילו בהן פרויקטים במרחב הציבורי.', en: 'Setting up and supporting young communities that lived in neighborhoods and ran public-space projects there.' },
      partners: { he: 'הרשות לפיתוח ירושלים (מיזם "עיר אקדמיה") – שותפה ב"עושים שכונה" ומממנת; עיריית ירושלים – הקימה את פרויקט "שכונה צעירה"; מפעל הפיס – מלגות למשתתפים; מינהלים קהילתיים בשכונות.', en: 'Jerusalem Development Authority (“City of Academia” initiative) – partner and funder of “Osim Shchuna”; Jerusalem Municipality – set up the “Young Neighborhood” project; Mifal HaPais – participant scholarships; neighborhood community councils.' },
      scale: { he: 'כ-50 קהילות וקבוצות, כ-700 משתתפים; 200 שעות פעילות למשתתף בשנה. תקציב "עושים שכונה" לפי ההסכם עם הרל"י: 3.4 מיליון ש"ח.', en: 'About 50 communities and groups, some 700 participants; 200 activity hours per participant a year. “Osim Shchuna” budget under the agreement with the Jerusalem Development Authority: NIS 3.4 million.' },
      outcome: { he: 'העירייה הקימה את פרויקט "שכונה צעירה", והרל"י תקצבה קהילות צעירות במסגרת תקציביה.', en: 'The municipality set up the “Young Neighborhood” project, and the Jerusalem Development Authority funded young communities within its budgets.' },
    },
    adoptedBy: { he: 'מוסד בפרויקט העירוני "שכונה צעירה"', en: 'Institutionalized in the municipal “Young Neighborhood” project' },
    todo: ['נדרש לאמת: שנות התקציב של הסכם "עושים שכונה" (3.4 מיליון ש"ח)', 'נדרש להשלים: נתוני הגירה לשכונות (מקור ושנים) – כרגע מוצג כהערכת העמותה'],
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
    summary: { he: 'רשתות מקצועיות לעובדי ממשלה צעירים, משפטנים, חוקרים, רופאים ואמנים בירושלים.', en: 'Professional networks for young civil servants, lawyers, researchers, doctors and artists in Jerusalem.' },
    body: {
      he: [
        'בשנים 2015–2017 הקימה העמותה רשתות מקצועיות לצעירים שעובדים בירושלים. העבודה התבססה על גישתו של פרופ׳ ריצ׳רד פלורידה, שלפיה ערים מצליחות למשוך ולהשאיר אנשים העוסקים במקצועות יצירתיים ובידע.',
        'הוקמו רשתות לעובדי מדינה צעירים, משפטנים, חוקרים ודוקטורנטים, רופאים ואמנים. הרשתות קיימו מפגשים ואירועים כמו "מנכ"לים על הבר" ו"משפטנים על הבר", כנסים שנתיים בנושא ממשל, בר זמני בקריית הממשלה ותוכנית הרדיו "מקדמיה".',
        'הרשתות קידמו גם פתרונות מעשיים לחברים בהן, כמו קבוצות רכישה לדיור ומעונות יום.',
      ],
      en: [
        'In 2015–2017 New Spirit set up professional networks for young people working in Jerusalem. The work drew on Prof. Richard Florida’s approach, according to which successful cities attract and retain people working in creative and knowledge professions.',
        'Networks were set up for young civil servants, lawyers, researchers and PhD candidates, doctors and artists. They held meetups and events such as “CEOs at the Bar” and “Lawyers at the Bar”, annual governance conferences, a pop-up bar in the government precinct and the radio show “Makdemia”.',
        'The networks also advanced practical solutions for their members, such as housing purchase groups and day-care.',
      ],
    },
    facts: {
      he: ['5 רשתות מקצועיות', 'מפגשים, כנסים ותוכנית רדיו', 'קבוצות רכישה לדיור ומעונות יום'],
      en: ['5 professional networks', 'Meetups, conferences and a radio show', 'Housing purchase groups and day-care'],
    },
    todo: ['נדרש להשלים: מספר חברים ברשתות'],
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
    summary: { he: 'פרויקטים של אמנים ותושבים לשיפור המרחב הציבורי בשכונות שונות בירושלים, בשיתוף חברת עדן.', en: 'Projects by artists and residents to improve public space in various Jerusalem neighborhoods, with the Eden Company.' },
    body: {
      he: [
        'מעשה עיר הוא סדרת פרויקטים לחידוש פיזי ויצירתי של המרחב הציבורי, שאמנים ותושבים מבצעים יחד.',
        'הפרויקטים התקיימו בשכונות חרדיות, בצפון העיר, במרכזה ובמזרחה ובאזורי תעסוקה, בשיתוף חברת עדן לפיתוח ירושלים.',
      ],
      en: [
        'Maase Ir is a series of projects for the physical and creative renewal of public space, carried out by artists and residents together.',
        'Projects took place in Haredi neighborhoods, in the north, center and east of the city and in business districts, in partnership with the Eden Company for the Development of Jerusalem.',
      ],
    },
    facts: {
      he: ['אמנים ותושבים עובדים יחד', 'פרויקטים בשכונות שונות בעיר', 'בשיתוף חברת עדן'],
      en: ['Artists and residents work together', 'Projects in various neighborhoods', 'With the Eden Company'],
    },
    todo: ['נדרש להשלים: שנות הפעילות ומספר הפרויקטים'],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
