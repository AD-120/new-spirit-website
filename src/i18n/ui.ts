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
  { path: '/about/', he: 'הסיפור שלנו', en: 'Our Story' },
  { path: '/model/', he: 'המודל', en: 'The Model' },
  { path: '/network/', he: 'הרשת הארצית', en: 'National Network' },
  { path: '/projects/', he: 'מתחמים ופרויקטים', en: 'Hubs & Projects' },
  { path: '/impact/', he: 'השפעה', en: 'Impact' },
  { path: '/press/', he: 'כתבו עלינו', en: 'Press' },
] as const;

export const ui = {
  he: {
    siteName: 'רוח חדשה',
    siteTagline: 'תשתיות תרבות קהילתיות – מירושלים לכל הארץ',
    skip: 'דילוג לתוכן הראשי',
    menu: 'תפריט',
    closeMenu: 'סגירת תפריט',
    mainNav: 'ניווט ראשי',
    partnerCta: 'הצטרפו כשותפים',
    contact: 'צור קשר',
    switchLang: 'English',
    switchLangLabel: 'Switch to English',
    readMore: 'להמשך קריאה',
    backToProjects: 'חזרה לכל המתחמים והפרויקטים',
    footerAbout:
      'עמותת רוח חדשה (ע"ר) פועלת מאז 2003 לבניית תשתיות תרבות, יצירה וקהילה – ומכשירה כיום שותפים ברחבי הארץ להקים מרכזי תרבות השתתפותיים משלהם.',
    footerNav: 'ניווט',
    footerLegal: 'מידע ונגישות',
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
    form: {
      name: 'שם מלא',
      org: 'ארגון / רשות',
      role: 'תפקיד',
      email: 'דוא"ל',
      phone: 'טלפון',
      type: 'סוג השותפות',
      typeOptions: ['רשות מקומית', 'מוסד תרבות', 'קרן / תורם', 'יזם / בעל נכס', 'משרד ממשלתי', 'אחר'],
      message: 'ספרו לנו על המקום ועל החזון שלכם',
      required: 'שדה חובה',
      send: 'שליחה',
      sent: 'תודה! הפנייה התקבלה ונחזור אליכם בהקדם.',
      error: 'השליחה לא הצליחה. אפשר לכתוב לנו ישירות בדוא"ל.',
      mailtoNote: 'לחיצה על "שליחה" תפתח את תוכנת הדוא"ל שלכם עם הפרטים שמילאתם.',
      requiredNote: 'שדות המסומנים בכוכבית (*) הם שדות חובה.',
      privacyNote: 'הפרטים ישמשו רק לצורך מענה לפנייה.',
    },
  },
  en: {
    siteName: 'New Spirit',
    siteTagline: 'Community cultural infrastructure – from Jerusalem to all of Israel',
    skip: 'Skip to main content',
    menu: 'Menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    partnerCta: 'Become a Partner',
    contact: 'Contact',
    switchLang: 'עברית',
    switchLangLabel: 'מעבר לעברית',
    readMore: 'Read more',
    backToProjects: 'Back to all hubs & projects',
    footerAbout:
      'New Spirit (registered non-profit) has been building cultural, creative and community infrastructure since 2003 – and now trains partners across Israel to establish participatory cultural centers of their own.',
    footerNav: 'Navigate',
    footerLegal: 'Information & Accessibility',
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
    form: {
      name: 'Full name',
      org: 'Organization / municipality',
      role: 'Role',
      email: 'Email',
      phone: 'Phone',
      type: 'Type of partnership',
      typeOptions: ['Municipality', 'Cultural institution', 'Foundation / donor', 'Developer / property owner', 'Government ministry', 'Other'],
      message: 'Tell us about your place and your vision',
      required: 'Required field',
      send: 'Send',
      sent: 'Thank you! We received your message and will be in touch soon.',
      error: 'Sending failed. You can email us directly.',
      mailtoNote: 'Clicking "Send" will open your email app with the details you entered.',
      requiredNote: 'Fields marked with an asterisk (*) are required.',
      privacyNote: 'Your details will only be used to reply to you.',
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];
