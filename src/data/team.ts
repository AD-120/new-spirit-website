/**
 * הנהלה וועד מנהל.
 * TODO (העמותה): להשלים שמות, תפקידים, רקע מקצועי קצר ותמונות של המנכ"לית, צוות ההנהלה וחברי הוועד המנהל.
 * photo: שם קובץ בתיקייה src/assets/photos/ (בלי סיומת). ריק = מוצגים ראשי תיבות.
 */
import type { L } from './projects';

export interface Person { name: L; role: L; bio?: L; photo?: string }

export const management: Person[] = [
  { name: { he: 'נטע מייזלס', en: 'Neta Meisels' }, role: { he: 'מנכ"לית', en: 'CEO' } },
];

export const board: Person[] = [
  { name: { he: 'עמיר בירם', en: 'Amir Biram' }, role: { he: 'יו"ר הוועד המנהל', en: 'Chair of the Board' } },
];
