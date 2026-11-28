// "הצעה חכמה" for the comment box on an offer follow-up task: drafts a recommendation — always worded
// as a recommendation (ממליץ/ה…), never as a decision — from the
// task's own data (required appointments, dialer calls, indications) and the last step in its history.
// Like the rest of the assistant it runs on the mockup's data — no model or backend.
import type { FollowUpTask } from '@/data/followUp'
import { printoutTables, type ProcessEntry } from '@/data/tasks'
import type { Role } from '@/stores/role'

const rows = (key: string) => printoutTables.find((t) => t.key === key)?.rows ?? []

interface Context {
  task: FollowUpTask
  role: Role
  history: ProcessEntry[]
  lapseType?: string
}

export function suggestComment({ task, role, history, lapseType }: Context): string {
  const female = task.gender === 'נקבה'
  const missed = rows('appointments').filter((r) => r.status === 'לא הגיע/ה')
  const lastMissed = missed[0]?.date
  const calls = rows('calls')
  const reached = calls.filter((r) => r.status === 'בוצעה').length
  const access = rows('indications').some((r) => r.status?.includes('נגישות'))
  const kind = task.declarationType
  const didNotShow = female ? 'לא הגיעה' : 'לא הגיע'
  const last = history[history.length - 1]
  const wasReturned = last?.badge.label.includes('תיקון')

  const facts = `${didNotShow} ל־${missed.length} פגישות חובה (אחרונה ${lastMissed}); בוצעו ${reached} שיחות חייגן מתוך ${calls.length}`

  if (role === 'manager') {
    const type = lapseType ? ` — ${lapseType}` : ''
    return `לאחר בחינת התיק: ${facts}, ללא תשובה להצעה. ${access ? 'בקשת ההתאמות נבדקה ואינה מונעת את הביטול. ' : ''}ממליץ/ה על ${kind}${type}.`
  }

  if (role === 'lead') {
    return `${wasReturned ? 'התיקונים שהתבקשו בוצעו. ' : ''}מצטרף/ת להמלצת הרכז/ת: ${facts}. ${access ? 'בקשת התאמות מאושרת נבדקה ואינה חוסמת. ' : ''}ממליץ/ה להעביר למנהל/ת המדור ל${kind}.`
  }

  // רכז/ת
  return `${wasReturned ? `בהמשך להערות ${last!.name}: הושלמו הבדיקות שהתבקשו. ` : ''}${female ? 'המועמדת' : 'המועמד'} ${facts}. סיבת הסטטוס: ${task.statusReasonCode} ${task.statusReason}. ממליץ/ה על ${kind}.`
}
