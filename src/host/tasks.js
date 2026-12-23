// 个人工作台 · 任务与日程
import { newId, nowIso } from './store.js'
import { todayKey, addDays, daysBetween, blocksOverlap, expandOccurrences, isException, dateKeyOf } from './time.js'

// ---------------------------------------------------------------------------
// 任务
// ---------------------------------------------------------------------------

export const TASK_STATUSES = ['todo', 'doing', 'done', 'cancelled']

export function newTask(input = {}) {
  const now = nowIso()
  return {
    id: newId('task'),
    kind: 'task',
    title: String(input.title || '').trim(),
    notes: String(input.notes || ''),
    status: 'todo',
    priority: input.priority ?? 0,
    due: input.due ?? null,
    dueTime: input.dueTime ?? null,
    estimateMin: input.estimateMin ?? null,
    actualMin: input.actualMin ?? null,
    subtasks: Array.isArray(input.subtasks) ? input.subtasks.map((s) => ({ id: newId('sub'), title: String(s.title || s), done: Boolean(s.done) })) : [],
    tags: Array.isArray(input.tags) ? input.tags.map(String) : [],
    reminder: input.reminder ?? null,
    recurrence: input.recurrence ?? null,
    focus: false,
    focusOrder: null,
    goalIds: Array.isArray(input.goalIds) ? [...new Set(input.goalIds)] : [],
    inspirationIds: Array.isArray(input.inspirationIds) ? input.inspirationIds : [],
    createdAt: now,
    updatedAt: now,
    completedAt: null,
    archivedAt: null,
  }
}

export function createTask(db, input) {
  const t = newTask(input)
  db.tasks.push(t)
  return t
}

export function getTask(db, id) { return db.tasks.find((t) => t.id === id) || null }
export function listTasks(db) { return db.tasks.slice() }

export function updateTask(db, id, patch, opts = {}) {
  const t = getTask(db, id)
  if (!t) return { ok: false, error: '任务不存在' }
  const allowed = ['title', 'notes', 'status', 'priority', 'due', 'dueTime', 'estimateMin', 'actualMin', 'subtasks', 'tags', 'reminder', 'recurrence', 'goalIds', 'inspirationIds', 'archivedAt', 'focus', 'focusOrder']
  for (const k of allowed) {
    if (k in patch) {
      if (k === 'goalIds') t.goalIds = [...new Set(patch.goalIds)]
      else t[k] = patch[k]
    }
  }
  if (patch.status === 'done' && t.completedAt == null) t.completedAt = nowIso()
  if (patch.status && patch.status !== 'done') t.completedAt = null
  t.updatedAt = nowIso()
  return { ok: true, task: t }
}

export function completeTask(db, id) {
  const t = getTask(db, id)
  if (!t) return { ok: false, error: '任务不存在' }
  t.status = 'done'
  t.completedAt = nowIso()
  t.updatedAt = nowIso()
  // 重复任务：生成下一次实例
  let next = null
  if (t.recurrence && t.recurrence.freq && t.due) {
    const nextDue = nextOccurrenceDate(t.recurrence, t.due)
    if (nextDue) {
      next = createTask(db, { title: t.title, notes: t.notes, priority: t.priority, estimateMin: t.estimateMin, tags: t.tags, recurrence: t.recurrence, goalIds: t.goalIds, due: nextDue })
    }
  }
  return { ok: true, task: t, next }
}

function nextOccurrenceDate(rule, fromKey) {
  const until = addDays(fromKey, 366 * 2)
  const keys = expandOccurrences(rule, fromKey, addDays(fromKey, 1), until)
  const next = keys.find((k) => k !== fromKey && !isException(rule, k))
  return next || null
}

export function reopenTask(db, id) {
  const t = getTask(db, id)
  if (!t) return { ok: false, error: '任务不存在' }
  t.status = 'todo'; t.completedAt = null; t.updatedAt = nowIso()
  return { ok: true, task: t }
}

export function archiveTask(db, id) {
  const t = getTask(db, id)
  if (!t) return { ok: false, error: '任务不存在' }
  t.archivedAt = nowIso(); t.updatedAt = nowIso()
  return { ok: true }
}

export function restoreTask(db, id) {
  const t = getTask(db, id)
  if (!t) return { ok: false, error: '任务不存在' }
  t.archivedAt = null; t.updatedAt = nowIso()
  return { ok: true }
}

/** 昨日遗留：截止日期早于 today、未完成且未归档/取消的任务。 */
export function listCarryover(db, today = todayKey(), tz) {
  return db.tasks.filter((t) => !t.archivedAt && t.status !== 'done' && t.status !== 'cancelled' && t.due && daysBetween(t.due, today) > 0)
}

/** 逾期任务 */
export function listOverdue(db, today = todayKey()) {
  return db.tasks.filter((t) => !t.archivedAt && t.status !== 'done' && t.status !== 'cancelled' && t.due && daysBetween(t.due, today) > 0)
}

/** 今天到期 / 今天计划 */
export function tasksForDate(db, key) {
  return db.tasks.filter((t) => !t.archivedAt && t.due === key)
}

/** 设置“今天三件事”（最多 3 件，按顺序）。 */
export function setFocusToday(db, ids) {
  for (const t of db.tasks) { t.focus = false; t.focusOrder = null }
  ;(ids || []).slice(0, 3).forEach((id, i) => {
    const t = getTask(db, id)
    if (t) { t.focus = true; t.focusOrder = i }
  })
  return focusTasks(db)
}

/** 今天三件事（按 focusOrder 排序）。 */
export function focusTasks(db) {
  return db.tasks.filter((t) => t.focus && !t.archivedAt && t.status !== 'done' && t.status !== 'cancelled').sort((a, b) => (a.focusOrder ?? 9) - (b.focusOrder ?? 9))
}

// ---------------------------------------------------------------------------
// 日程事件
// ---------------------------------------------------------------------------

export function newEvent(input = {}) {
  const now = nowIso()
  const startDate = input.startDate || todayKey()
  const startTime = input.allDay ? null : (input.startTime || '09:00')
  const dur = Math.max(0, input.durationMin ?? 60)
  return {
    id: newId('evt'),
    kind: 'event',
    title: String(input.title || '').trim(),
    notes: String(input.notes || ''),
    allDay: Boolean(input.allDay),
    startDate,
    startTime,
    endDate: input.endDate || startDate,
    endTime: input.allDay ? null : (input.endTime || endTimeOf(startTime, dur)),
    timezone: input.timezone || 'Asia/Shanghai',
    recurrence: input.recurrence ?? null,
    reminder: input.reminder ?? null,
    taskId: input.taskId ?? null,
    tags: Array.isArray(input.tags) ? input.tags.map(String) : [],
    createdAt: now,
    updatedAt: now,
  }
}

function endTimeOf(start, durMin) {
  const [h, m] = start.split(':').map(Number)
  const total = h * 60 + m + durMin
  const eh = Math.floor(total / 60) % 24
  return `${String(eh).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

export function createEvent(db, input) {
  const e = newEvent(input)
  db.events.push(e)
  return e
}

export function getEvent(db, id) { return db.events.find((e) => e.id === id) || null }

export function updateEvent(db, id, patch) {
  const e = getEvent(db, id)
  if (!e) return { ok: false, error: '日程不存在' }
  const allowed = ['title', 'notes', 'allDay', 'startDate', 'startTime', 'endDate', 'endTime', 'timezone', 'recurrence', 'reminder', 'taskId', 'tags']
  for (const k of allowed) if (k in patch) e[k] = patch[k]
  if (patch.durationMin != null && e.startTime) e.endTime = endTimeOf(e.startTime, patch.durationMin)
  e.updatedAt = nowIso()
  return { ok: true, event: e }
}

export function deleteEvent(db, id) {
  const i = db.events.findIndex((e) => e.id === id)
  if (i < 0) return { ok: false, error: '日程不存在' }
  db.events.splice(i, 1)
  return { ok: true }
}

/** 编辑单个发生日：mode='series' 改整个系列；'this' 跳过本次并新建一次性日程。 */
export function editOccurrence(db, eventId, { instanceDate, mode = 'series', patch }) {
  const e = getEvent(db, eventId)
  if (!e) return { ok: false, error: '日程不存在' }
  if (mode === 'series' || !e.recurrence || !e.recurrence.freq) {
    return updateEvent(db, eventId, patch)
  }
  // 仅本次：原系列跳过该日，新建一次性日程（不改变任务截止日期）
  e.recurrence.exceptionDates = [...new Set([...(e.recurrence.exceptionDates || []), instanceDate])]
  e.updatedAt = nowIso()
  const startDate = patch.startDate || instanceDate
  const allDay = patch.allDay ?? e.allDay
  const startTime = allDay ? null : (patch.startTime ?? e.startTime)
  const endTime = allDay ? null : (patch.endTime ?? e.endTime)
  const span = e.endDate ? Math.max(0, daysBetween(e.startDate, e.endDate)) : 0
  const endDate = allDay ? startDate : (patch.endDate || (startDate === instanceDate ? (e.endDate || startDate) : addDays(startDate, span)))
  const oneoff = createEvent(db, {
    title: patch.title ?? e.title, notes: patch.notes ?? e.notes, allDay,
    startDate, startTime, endTime, endDate,
    durationMin: patch.durationMin,
    tags: patch.tags ?? e.tags, taskId: e.taskId, timezone: e.timezone, reminder: patch.reminder ?? e.reminder,
  })
  return { ok: true, event: oneoff }
}

/** 仅删除某个重复发生日：把该日加入例外列表，不改动其他日。 */
export function deleteOccurrence(db, eventId, instanceDate) {
  const e = getEvent(db, eventId)
  if (!e) return { ok: false, error: '日程不存在' }
  if (!e.recurrence || !e.recurrence.freq) return { ok: false, error: '不是重复日程' }
  e.recurrence.exceptionDates = [...new Set([...(e.recurrence.exceptionDates || []), instanceDate])]
  e.updatedAt = nowIso()
  return { ok: true, event: e }
}

/** 展开某范围内（含重复）的日程实例。返回带 instanceKey 的视图对象。 */
export function expandEvents(db, fromKey, toKey) {
  const out = []
  for (const e of db.events) {
    const inst = instancesForEvent(e, fromKey, toKey)
    for (const [dateKey, item] of inst) {
      out.push({
        ...e, instanceDate: dateKey, instanceId: `${e.id}@${dateKey}`,
        startDate: dateKey, endDate: item.endDate || dateKey,
        seriesStartDate: e.startDate, seriesEndDate: e.endDate,
      })
    }
  }
  return out
}

function instancesForEvent(e, fromKey, toKey) {
  const base = e.startDate
  if (e.recurrence && e.recurrence.freq) {
    const keys = expandOccurrences(e.recurrence, base, fromKey, toKey)
    return keys.filter((k) => !isException(e.recurrence, k)).map((k) => [k, e])
  }
  if (daysBetween(base, fromKey) <= 0 && daysBetween(base, toKey) >= 0) return [[base, e]]
  return []
}

/** 冲突检测：给定范围检查是否与其他日程重叠（未确认则不覆盖）。 */
export function findConflicts(db, { startDate, endDate, startTime, endTime, allDay, excludeId, instanceDate }, tz) {
  const conflicts = []
  const aStart = allDay ? '00:00' : (startTime || '00:00')
  const aEnd = allDay ? '24:00' : (endTime || '24:00')
  const from = startDate, to = endDate || startDate
  const candidates = expandEvents(db, from, to)
  for (const c of candidates) {
    if (c.id === excludeId) continue
    const cStart = c.allDay ? '00:00' : (c.startTime || '00:00')
    const cEnd = c.allDay ? '24:00' : (c.endTime || '24:00')
    if (blocksOverlap({ start: aStart, end: aEnd }, { start: cStart, end: cEnd })) {
      conflicts.push(c)
    }
  }
  return conflicts
}
