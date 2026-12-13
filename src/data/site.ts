/**
 * ============================================================
 *  פרטי העמותה – קובץ אחד לעדכון כל פרטי הקשר באתר
 *  Organization details – single place to update contact info
 * ============================================================
 *  TODO (לאישור העמותה): כתובת דוא"ל, טלפון, כתובת משרד, מספר עמותה ורכז/ת נגישות.
 */
export const site = {
  email: 'info@new-spirit.org.il', // TODO: לאשר כתובת דוא"ל פעילה
  phone: '', // TODO: מספר טלפון, למשל '02-0000000'. ריק = לא מוצג
  address: { he: 'ירושלים', en: 'Jerusalem, Israel' }, // TODO: כתובת למשלוח דואר
  registrationNumber: '', // TODO: מספר עמותה (ע"ר). ריק = לא מוצג
  /** ממשל תאגידי – TODO: למלא. כל שדה ריק לא מוצג */
  governance: {
    properManagement: { he: '', en: '' }, // אישור ניהול תקין, למשל 'אישור ניהול תקין לשנת 2026'
    section46: { he: '', en: '' }, // אישור סעיף 46 לפקודת מס הכנסה, למשל 'תרומות מוכרות לפי סעיף 46'
  },
  /** פרטי קשר ישירים להנהלה – TODO: למלא */
  management: [
    { role: { he: 'מנכ"לית', en: 'CEO' }, name: { he: 'נטע מייזלס', en: 'Neta Meisels' }, email: '', phone: '' },
  ],
  accessibilityCoordinator: {
    name: { he: '', en: '' }, // TODO: שם רכז/ת הנגישות (חובה לפי תקנות הנגישות)
    email: 'info@new-spirit.org.il',
    phone: '',
  },
  social: [
    { name: 'Facebook', url: 'https://www.facebook.com/NewSpiritJLM/' },
    { name: 'Instagram', url: 'https://www.instagram.com/beitalliance/' },
    { name: 'YouTube', url: 'https://www.youtube.com/user/NewSpiritJerusalem' },
  ],
  /** Date of the last accessibility review, shown in the accessibility statement */
  accessibilityReviewDate: { he: 'נובמבר 2026', en: 'November 2026' },
};
