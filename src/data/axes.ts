/** ארבעת צירי ההתערבות של רוח חדשה + ציר העבודה המוניציפלי */
import type { L } from './projects';

export interface Axis { id: string; title: L; short: L; text: L; models: { name: L; text: L; slug?: string }[] }

export const axes: Axis[] = [
  {
    id: 'anchors',
    title: { he: 'השמשת נכסי עוגן ושימושי ביניים', en: 'Anchor properties & interim use' },
    short: { he: 'הפעלת נכסים ריקים והיסטוריים כמנועי פעילות – בשלושה מודלים נדל"ניים שונים.', en: 'Activating empty and historic properties as engines of activity – in three different real-estate models.' },
    text: { he: 'נכסים ריקים במרכזי ערים הם כשל שוק: הם מורידים את ערך הסביבה ומרחיקים מבקרים. רוח חדשה מפעילה נכסים כאלה בשותפות בעלי הנכס – פרטיים או ציבוריים – ומחזירה אליהם יוצרים, עסקים וקהל.', en: 'Empty downtown properties are a market failure: they drag down their surroundings and keep visitors away. New Spirit activates such properties together with their owners – private or public – bringing back creators, businesses and the public.' },
    models: [
      { slug: 'beit-alliance', name: { he: 'אשכול כלכלה יצירתית ויצרנות בלב מרחב מסחרי', en: 'A creative-economy and maker cluster in a commercial area' }, text: { he: 'בית אליאנס – 2,500 מ"ר בשוק מחנה יהודה, 130 יוצרים ועסקים ואקסלרטור, בשותפות קרן הנדל"ן JTLV.', en: 'Beit Alliance – 2,500 m² in Mahane Yehuda market, 130 creators and businesses and an accelerator, in partnership with the JTLV real-estate fund.' } },
      { slug: 'beit-ruach-hadasha', name: { he: 'שימוש ביניים (Interim Use) בנכס הממתין לפיתוח', en: 'Interim use of a property awaiting development' }, text: { he: 'בית רוח חדשה ביפו 161 – מתחם שערי צדק ההיסטורי, מול ישראל קנדה; האב אזרחי לעשרות ארגונים וקולקטיבים.', en: 'Beit Ruach Hadasha at 161 Jaffa St – the historic Shaarei Tzedek complex, with Israel Canada; a civic hub for dozens of organizations and collectives.' } },
      { slug: 'hamiffal', name: { he: 'מוסד תרבות ואמנות השתתפותי', en: 'A participatory arts & culture institution' }, text: { he: 'המפעל – השמשת מבנה היסטורי בלב העיר, מול עיריית ירושלים והרל"י.', en: 'HaMiffal – activating a historic building in the city center, with the Jerusalem Municipality and the Jerusalem Development Authority.' } },
    ],
  },
  {
    id: 'streets',
    title: { he: 'החייאת רחובות וחזיתות מסחריות', en: 'Reviving streets & commercial frontages' },
    short: { he: 'מודל "ריסטריט": חיבור בין בעלי נכסים, סוחרים ויזמים להחזרת פעילות ותנועת מבקרים למרכזי ערים.', en: 'The RE:STREET model: connecting property owners, merchants and entrepreneurs to bring activity and footfall back downtown.' },
    text: { he: 'תיווך וחיבור אופרטיבי בין בעלי נכסים ריקים, סוחרים ותיקים ויזמים או יוצרים – כדי להחזיר פעילות כלכלית ותנועת מבקרים (Footfall) למרכזי ערים.', en: 'Operational brokering between owners of empty properties, veteran merchants and entrepreneurs or creators – to bring economic activity and footfall back to city centers.' },
    models: [
      { slug: 'restreet', name: { he: 'ריסטריט', en: 'RE:STREET' }, text: { he: 'חלל עבודה ואירועים ברחוב שלומציון המלכה, שהועבר ב-2023 לניהול קרן ליכטאג.', en: 'A workspace and event venue on Shlomtzion HaMalka Street, handed over in 2023 to the Leichtag Foundation.' } },
    ],
  },
  {
    id: 'talent',
    title: { he: 'שימור הון אנושי ותעסוקת צעירים', en: 'Human capital retention & youth employment' },
    short: { he: 'שערי כניסה תעסוקתיים, התמחויות, אקסלרציה ורשתות מקצועיות – כמנוע להישארות בעיר.', en: 'Employment gateways, internships, acceleration and professional networks – as an engine for staying in the city.' },
    text: { he: 'בניית שערי כניסה תעסוקתיים, התמחויות ורשתות מקצועיות לצעירים וליוצרים, כמנוע להישארות בעיר ולצמיחה דמוגרפית.', en: 'Building employment gateways, internships and professional networks for young adults and creators, as an engine for staying in the city and for demographic growth.' },
    models: [
      { slug: 'interns', name: { he: 'פרויקט המתמחים / "הדבר הבא"', en: 'The Interns Project / “HaDavar HaBa”' }, text: { he: '2,000+ בוגרים, 65% נשארו בעיר; הורחב לתוכנית ארצית של קרן רוטשילד-קיסריה.', en: '2,000+ graduates, 65% stayed in the city; scaled into a national Rothschild Caesarea program.' } },
      { slug: 'toolbox', name: { he: 'ToolBox – האצה ליוצרים', en: 'ToolBox – acceleration for creators' }, text: { he: 'תוכנית האצה ליוצרים ויזמים בתעשיות היצירתיות.', en: 'An acceleration program for creators and entrepreneurs in the creative industries.' } },
      { slug: 'professional-networks', name: { he: 'רשתות מקצועיות', en: 'Professional networks' }, text: { he: 'רשתות של צעירים בתחומי עיסוק שונים בעיר.', en: 'Networks of young professionals across fields in the city.' } },
    ],
  },
  {
    id: 'neighborhoods',
    title: { he: 'פיתוח קהילתי-שכונתי', en: 'Community & neighborhood development' },
    short: { he: 'מודל "עושים שכונה" / "שכונה צעירה": תשתיות קהילתיות בשכונות שהוטמעו כמדיניות עירונית מתוקצבת.', en: 'The “Osim Shchuna” / “Young Neighborhood” model: community infrastructure in neighborhoods, embedded as funded municipal policy.' },
    text: { he: 'הקמת תשתיות קהילתיות בשכונות – קהילות צעירים וקבוצות משימה – והטמעתן כמדיניות עירונית מתוקצבת.', en: 'Building community infrastructure in neighborhoods – young communities and task groups – and embedding it as funded municipal policy.' },
    models: [
      { slug: 'young-communities', name: { he: 'קהילות צעירים ו"עושים שכונה"', en: 'Young communities & “Osim Shchuna”' }, text: { he: 'כ-50 קהילות וקבוצות משימה; המודל אומץ כמדיניות "שכונה צעירה".', en: 'About 50 communities and task groups; adopted as the “Young Neighborhood” policy.' } },
    ],
  },
];

export const workflow: { title: L; text: L }[] = [
  { title: { he: 'אבחון ופרוגרמה כלכלית-מרחבית', en: 'Diagnosis & spatial-economic program' }, text: { he: 'מיפוי נכסים, חסמים דמוגרפיים ומסחריים, והגדרת מדדי הצלחה יחד עם הרשות.', en: 'Mapping properties and demographic and commercial barriers, and setting success metrics with the authority.' } },
  { title: { he: 'איגום משאבים רב-מגזרי', en: 'Cross-sector resource pooling' }, text: { he: 'חיבור תקציבי רשות וממשלה, בעלי נכסים ויזמים פרטיים וקרנות פילנתרופיות.', en: 'Combining municipal and government budgets, property owners and private developers, and philanthropic foundations.' } },
  { title: { he: 'הקמה והפעלה אופרטיבית', en: 'Build & operate' }, text: { he: 'השמשה מהירה של המרחב או התוכנית, גיוס עוגנים מקומיים והנעת פעילות כלכלית וציבורית.', en: 'Rapid activation of the space or program, recruiting local anchors and driving economic and public activity.' } },
  { title: { he: 'ייצוב והעברת מקל (BOT)', en: 'Stabilize & transfer (BOT)' }, text: { he: 'ביסוס מודל כלכלי בר-קיימא והעברה מסודרת להפעלת קבע עירונית, ממשלתית או מקומית.', en: 'Establishing a sustainable business model and an orderly handover to permanent municipal, government or local operation.' } },
];
