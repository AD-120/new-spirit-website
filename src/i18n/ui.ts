/**
 * Interface strings + routing helpers for the bilingual site.
 * Hebrew is the default language (served at "/"), English is served at "/en/".
 * Page slugs are identical in both languages, so switching language keeps the same page.
 */
export const languages = { he: 'עברית', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'he';

export const dir = (lang: Lang) => (lang === 'he' ? 'rtl' : 'ltr');

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Build an internal link for a language. path like "/about/" */
export function href(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const prefixed = lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
  return `${BASE}${prefixed}`;
}

/** Strip base + language prefix to get the language-neutral path */
export function neutralPath(pathname: string): string {
  let p = pathname;
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length) || '/';
  p = p.replace(/^\/en(\/|$)/, '/');
  return p || '/';
}

export const nav = [
  { path: '/model/', he: 'מודלים ומתודולוגיה', en: 'Models & Methodology' },
  { path: '/projects/', he: 'מקרי בוחן ופרויקטים', en: 'Case Studies' },
  { path: '/impact/', he: 'דאטה ושינוי מדיניות', en: 'Data & Policy Change' },
  { path: '/about/', he: 'אודות, הנהלה וצור קשר', en: 'About, Leadership & Contact' },
] as const;

export const ui = {
  he: {
    siteName: 'רוח חדשה',
    siteTagline: 'מעבדה לפעולה עירונית, כלכלה יצירתית וצמיחה דמוגרפית',
    skip: 'דילוג לתוכן הראשי',
    menu: 'תפריט',
    closeMenu: 'סגירת תפריט',
    mainNav: 'ניווט ראשי',
    contact: 'צור קשר',
    switchLang: 'English',
    switchLangLabel: 'Switch to English',
    readMore: 'להמשך קריאה',
    backToProjects: 'חזרה לכל מקרי הבוחן',
    footerAbout:
      'רוח חדשה – מעבדה לפעולה עירונית, כלכלה יצירתית וצמיחה דמוגרפית. מאז 2003 העמותה מקימה ומפעילה מודלים עירוניים בשותפות רשויות, ממשלה, יזמים ופילנתרופיה, ומעבירה אותם להפעלת קבע ולמדיניות.',
    footerNav: 'ניווט',
    footerLegal: 'מידע ונגישות',
    press: 'כתבו עלינו',
    governance: 'ממשל תאגידי',
    accessibility: 'הצהרת נגישות',
    privacy: 'מדיניות פרטיות',
    followUs: 'עקבו אחרינו',
    rights: 'כל הזכויות שמורות לעמותת רוח חדשה',
    opensNewTab: '(נפתח בלשונית חדשה)',
    status: 'סטטוס',
    years: 'שנים',
    a11y: {
      open: 'תפריט נגישות',
      title: 'התאמות נגישות',
      bigger: 'הגדלת טקסט',
      smaller: 'הקטנת טקסט',
      contrast: 'ניגודיות גבוהה',
      links: 'הדגשת קישורים',
      font: 'גופן קריא',
      motion: 'עצירת אנימציות',
      reset: 'איפוס הגדרות',
      statement: 'להצהרת הנגישות',
      close: 'סגירה',
    },
  },
  en: {
    siteName: 'New Spirit',
    siteTagline: 'A lab for urban action, creative economy and demographic growth',
    skip: 'Skip to main content',
    menu: 'Menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    contact: 'Contact',
    switchLang: 'עברית',
    switchLangLabel: 'מעבר לעברית',
    readMore: 'Read more',
    backToProjects: 'Back to all case studies',
    footerAbout:
      'New Spirit – a lab for urban action, creative economy and demographic growth. Since 2003 we have built and operated urban models in partnership with local authorities, government, developers and philanthropy, and handed them over to permanent operation and policy.',
    footerNav: 'Navigate',
    footerLegal: 'Information & Accessibility',
    press: 'Press',
    governance: 'Corporate governance',
    accessibility: 'Accessibility Statement',
    privacy: 'Privacy Policy',
    followUs: 'Follow us',
    rights: 'All rights reserved to New Spirit',
    opensNewTab: '(opens in a new tab)',
    status: 'Status',
    years: 'years',
    a11y: {
      open: 'Accessibility menu',
      title: 'Accessibility settings',
      bigger: 'Increase text',
      smaller: 'Decrease text',
      contrast: 'High contrast',
      links: 'Highlight links',
      font: 'Readable font',
      motion: 'Stop animations',
      reset: 'Reset settings',
      statement: 'Accessibility statement',
      close: 'Close',
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];
