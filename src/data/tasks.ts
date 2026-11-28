// Extra mock data for the task page ("סיכום תיק") in the offer follow-up area.
import { reactive } from 'vue'
import type { Role } from '@/stores/role'

export interface Field {
  label: string
  value: string
}

// Who "I" am in each role — the mockup has no login.
export const currentUser: Record<Role, { name: string; title: string }> = {
  coordinator: { name: 'נטע ברגר', title: 'רכזת קבלה' },
  lead: { name: 'יונתן גל', title: 'ראש צוות קבלה' },
  manager: { name: 'אורית סער', title: 'מנהלת המדור' },
}

// The person a task moves to when the current role recommends it onward.
export const nextStage: Record<Role, string> = {
  coordinator: 'ראש הצוות',
  lead: 'מנהלת המדור',
  manager: '',
}

export const taskHeader = {
  office: 'הנגב',
  statusReasonDate: '18.08.2025',
}

export const timeline = [
  { label: 'אין מענה ל-3\nפניות בכתב', date: '12.02.26' },
  { label: 'שיחת תזכורת', date: '12.03.26 (חייגן 1)' },
  { label: 'הודעת\nפקיעה' },
  { label: 'שיחה אחרי\nהודעת פקיעה' },
  { label: 'לא הגיע/ה\nליום הרישום' },
  { label: 'שיחת תזכורת' },
  { label: 'ביטול\nהצעת הקבלה' },
]

export const personal: Field[] = [
  { label: 'שם פרטי', value: '' },
  { label: 'שם משפחה', value: '' },
  { label: 'מספר מועמד', value: '12345678' },
  { label: 'תעודת זהות', value: '' },
  { label: 'ארץ לידה', value: 'ישראל' },
  { label: 'אזרחות', value: 'ישראלית' },
  { label: 'קמפוס', value: 'הנגב' },
  { label: 'תאריך ההצעה', value: '13.12.2025' },
  { label: 'תאריך לידה', value: '29.05.04' },
  { label: 'גיל', value: '21.4' },
  { label: 'מצב משפחתי', value: 'רווק' },
  { label: 'מסגרת לימודים', value: 'מלאה' },
  { label: 'תאריך עלייה', value: '-' },
  { label: 'שפת אם', value: 'אוקראינית' },
  { label: 'סיום צפוי', value: '00.00.0000' },
  { label: 'משך התואר', value: '3 שנים' },
]

export const candidateStatus: Field[] = [
  { label: 'מסלול קבלה', value: 'קבלה רגילה' },
  { label: 'סטטוס', value: 'הצעה נשלחה, ממתין לתשובה' },
  { label: 'סיבת סטטוס', value: 'רגיל' },
  { label: 'תוקף ההצעה', value: '26.06.2026' },
]

export const candidateScores: Field[] = [
  { label: 'מספר תיק', value: '00000000' },
  { label: 'נקודות זכות', value: '0' },
  { label: 'פטור שבת וחג', value: 'לא' },
  { label: '', value: '' },
  { label: 'פסיכומטרי', value: '-' },
  { label: 'ממוצע בגרות', value: '-' },
  { label: 'רמת אנגלית', value: '-' },
  { label: 'התאמות בבחינות', value: '-' },
]

export const address: Field[] = [
  { label: 'סמל יישוב', value: '6543' },
  { label: 'יישוב', value: 'באר שבע' },
  { label: 'סמל רחוב', value: '5322' },
  { label: 'רחוב', value: 'רגר' },
  { label: 'בית מס׳', value: '22' },
  { label: 'כניסה', value: 'ג' },
  { label: 'דירה', value: '15' },
]

// Pill colours used across the printout tables.
export type Tone = 'green' | 'red' | 'yellow' | 'grey'

export interface Column {
  key: string
  label: string
  sortable?: boolean
}

export interface PrintoutTable {
  key: string
  title: string
  columns: Column[]
  rows: Record<string, string>[]
  // Status cell: the label and its tone.
  status: (row: Record<string, string>) => { label: string; tone: Tone }
}

const indicatorTone: Record<string, Tone> = {
  'מאושר | נגישות': 'green',
  מאושר: 'green',
  בתהליך: 'yellow',
  'לא מאושר': 'red',
}
const appointmentTone: Record<string, Tone> = { 'לא הגיע/ה': 'red', אושר: 'green', בוטל: 'grey' }
const callTone: Record<string, Tone> = { בוצעה: 'green', 'אין מענה': 'red', 'ניתק באמצע': 'grey' }

export const printoutTables: PrintoutTable[] = [
  {
    key: 'indications',
    title: 'סימונים בתיק',
    columns: [
      { key: 'code', label: 'קוד סימון' },
      { key: 'name', label: 'שם הסימון' },
      { key: 'start', label: 'תאריך התחלה' },
      { key: 'end', label: 'תאריך סיום' },
    ],
    rows: [
      { code: '01', name: 'התאמות בבחינות', start: '03.06.2024', end: '31.12.9999', status: 'מאושר | נגישות' },
      { code: '30', name: 'אין מענה לפניות', start: '02.06.2024', end: '31.12.9999', status: 'בתהליך' },
      { code: '28', name: 'מסמכים חסרים', start: '13.12.2023', end: '31.12.9999', status: 'מאושר' },
      { code: '16', name: 'התאמות בבחינות', start: '02.03.2020', end: '03.06.2024', status: 'לא מאושר' },
    ],
    status: (r) => ({ label: r.status!, tone: indicatorTone[r.status!] ?? 'grey' }),
  },
  {
    key: 'appointments',
    title: 'פגישות חובה',
    columns: [
      { key: 'name', label: 'שם הפגישה' },
      { key: 'date', label: 'תאריך הפגישה' },
      { key: 'reason', label: 'סיבת סטטוס' },
      { key: 'printed', label: 'תאריך שליחה' },
      { key: 'valid', label: 'ימי התראה' },
      { key: 'level', label: 'עדיפות' },
    ],
    rows: [
      { name: 'ראיון קבלה', date: '20.06.2025', reasonCode: '01', reason: 'רגיל', printed: '20.04.2025', valid: '20', level: '1', status: 'לא הגיע/ה' },
      { name: 'ראיון קבלה', date: '06.05.2025', reasonCode: '01', reason: 'רגיל', printed: '06.03.2025', valid: '2', level: '2', status: 'אושר' },
      { name: 'ראיון קבלה', date: '04.05.2025', reasonCode: '21', reason: 'בירור כתובת לפני פקיעה', printed: '04.03.2025', valid: '10', level: '2', status: 'לא הגיע/ה' },
      { name: 'ראיון קבלה', date: '20.04.2025', reasonCode: '22', reason: 'תזכורת לפני פקיעה', printed: '20.02.2025', valid: '7', level: '1', status: 'בוטל' },
    ],
    status: (r) => ({ label: r.status!, tone: appointmentTone[r.status!] ?? 'grey' }),
  },
  {
    key: 'calls',
    title: 'חייגנים',
    columns: [
      { key: 'date', label: 'תאריך שיחה' },
      { key: 'time', label: 'שעה' },
      { key: 'phone', label: 'מספר פלאפון' },
      { key: 'kind', label: 'סוג מספר' },
      { key: 'dialer', label: 'חייגן', sortable: true },
      { key: 'duration', label: 'משך שיחה' },
    ],
    rows: [
      { date: '20.06.2025', time: '18:24', phone: '054-0000000', kind: 'נייד פרטי', dialer: '1', duration: '00:11:33', status: 'בוצעה' },
      { date: '20.06.2025', time: '18:24', phone: '054-0000000', kind: 'בית', dialer: '1', duration: '-', status: 'אין מענה' },
      { date: '06.05.2025', time: '17:11', phone: '052-0000000', kind: 'נייד פרטי', dialer: '2', duration: '00:10:03', status: 'בוצעה' },
      { date: '04.05.2025', time: '16:32', phone: '055-0000000', kind: 'נייד אם', dialer: '2', duration: '-', status: 'אין מענה' },
      { date: '20.04.2025', time: '16:02', phone: '050-0000000', kind: 'נייד אב', dialer: '2', duration: '00:00:04', status: 'ניתק באמצע' },
    ],
    status: (r) => ({ label: r.status!, tone: callTone[r.status!] ?? 'grey' }),
  },
]

export const lapseTypes = ['לא השיב/ה למרות פניות', 'שוהה בחו״ל ללא בקשת דחייה', 'נרשם/ה למוסד אחר'] as const

// A single entry in an offer-cancellation process history.
export interface ProcessEntry {
  name: string
  title: string
  date: string
  badge: { label: string; tone: Tone }
  text: string
}

function seedHistory(): ProcessEntry[] {
  return [
    {
      name: 'נטע ברגר',
      title: 'רכזת קבלה',
      date: '18.03.26 בשעה 16:00',
      badge: { label: 'הועבר לטיפול ראש הצוות', tone: 'green' },
      text: 'ממליצה לשלוח הודעת פקיעה, פרטים בהמשך',
    },
    {
      name: 'יונתן גל',
      title: 'ראש צוות קבלה',
      date: '18.03.26 בשעה 16:23',
      badge: { label: 'הוחזר לתיקון', tone: 'red' },
      text: 'חסרים הדברים הבאים:\n1. לוודא שהמייל נשלח לכתובת העדכנית\n2. עוד שיחת תזכורת',
    },
  ]
}

export interface TaskProcess {
  history: ProcessEntry[]
  // Set once the current holder acted; the task then waits for someone else.
  outcome?: { label: string; tone: Tone }
}

// Per-task process state, created lazily so actions survive navigating away and back.
// The map itself isn't reactive (so creating an entry inside a computed doesn't re-trigger it);
// each entry is.
const processes = new Map<string, TaskProcess>()

export function getProcess(taskId: string): TaskProcess {
  let p = processes.get(taskId)
  if (!p) {
    p = reactive<TaskProcess>({ history: seedHistory() })
    processes.set(taskId, p)
  }
  return p
}

export function nowStamp() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${String(d.getFullYear()).slice(2)} בשעה ${p(d.getHours())}:${p(d.getMinutes())}`
}
