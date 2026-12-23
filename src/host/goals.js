// 个人工作台 · 目标与计划（层级 + 五种进度类型 + 去重 + 习惯周期）
import { newId, nowIso } from './store.js'
import { todayKey, dateKeyOf, addDays, habitPeriodKey } from './time.js'

export const HORIZONS = ['vision', 'year', 'quarter', 'project', 'milestone']
export const PROGRESS_TYPES = ['numeric', 'task', 'milestone', 'habit', 'manual']

export function newGoal(input = {}) {
  const now = nowIso()
  return {
    id: newId('goal'),
    kind: 'goal',
    title: String(input.title || '').trim(),
    description: String(input.description || ''),
    horizon: HORIZONS.includes(input.horizon) ? input.horizon : null,
    parentId: input.parentId ?? null,
    due: input.due ?? null,
    status: 'active',
    notes: String(input.notes || ''),
    progressType: PROGRESS_TYPES.includes(input.progressType) ? input.progressType : 'task',
    numeric: { current: input.numeric?.current ?? 0, target: input.numeric?.target ?? 0, unit: input.numeric?.unit || '次' },
    milestones: Array.isArray(input.milestones) ? input.milestones.map((m) => ({ id: newId('ms'), title: String(m.title || m), weight: m.weight ?? 1, done: Boolean(m.done) })) : [],
    habit: { targetPerPeriod: input.habit?.targetPerPeriod ?? 0, period: input.habit?.period ?? 'day', checkins: {} },
    manual: { percent: input.manual?.percent ?? 0, note: input.manual?.note || '' },
    nextStep: String(input.nextStep || ''),
    lastAdvancedAt: null,
    history: [],
    createdAt: now,
    updatedAt: now,
  }
}

export function createGoal(db, input) {
  const g = newGoal(input)
  db.goals.push(g)
  return g
}

export function getGoal(db, id) { return db.goals.find((g) => g.id === id) || null }

export function updateGoal(db, id, patch) {
  const g = getGoal(db, id)
  if (!g) return { ok: false, error: '目标不存在' }
  const top = ['title', 'description', 'horizon', 'parentId', 'due', 'status', 'notes', 'progressType', 'nextStep']
  for (const k of top) if (k in patch) g[k] = patch[k]
  if (patch.numeric) Object.assign(g.numeric, patch.numeric)
  if (patch.manual) Object.assign(g.manual, patch.manual)
  if (patch.habit) Object.assign(g.habit, patch.habit)
  if (patch.milestones) g.milestones = patch.milestones.map((m) => ({ id: m.id || newId('ms'), title: String(m.title || m), weight: m.weight ?? 1, done: Boolean(m.done) }))
  if (patch.status === 'done' || patch.status === 'archived') g.lastAdvancedAt = nowIso()
  g.updatedAt = nowIso()
  return { ok: true, goal: g }
}

export function childrenOf(db, id) { return db.goals.filter((g) => g.parentId === id) }

export function descendantsOf(db, id) {
  const out = new Set([id])
  let changed = true
  while (changed) {
    changed = false
    for (const g of db.goals) {
      if (g.parentId && out.has(g.parentId) && !out.has(g.id)) { out.add(g.id); changed = true }
    }
  }
  out.delete(id)
  return [...out]
}

/** 到达某目标的“有效任务”：直接关联 + 任一后代目标关联，按 id 去重。 */
export function effectiveTasksOf(db, goalId) {
  const ids = new Set([goalId, ...descendantsOf(db, goalId)])
  const out = new Map()
  for (const t of db.tasks) {
    if (t.archivedAt) continue
    if (t.goalIds && t.goalIds.some((gid) => ids.has(gid))) out.set(t.id, t)
  }
  return [...out.values()]
}

// ---------------------------------------------------------------------------
// 进度计算
// ---------------------------------------------------------------------------

export function computeProgress(db, goal) {
  if (!goal) return { percent: null, label: '待设置', detail: {}, type: null }
  const type = goal.progressType
  if (type === 'numeric') {
    const { current, target, unit } = goal.numeric || {}
    if (!target || target <= 0) return { percent: null, label: '待设置', detail: { current, target, unit }, type }
    const percent = Math.min(100, Math.round((current / target) * 1000) / 10)
    return { percent, label: `${current}/${target} ${unit}`, detail: { current, target, unit, raw: current / target }, type }
  }
  if (type === 'task') {
    const tasks = effectiveTasksOf(db, goal.id)
    const valid = tasks.filter((t) => t.status !== 'cancelled')
    const done = valid.filter((t) => t.status === 'done')
    if (valid.length === 0) return { percent: null, label: '待设置', detail: { done: 0, total: 0 }, type }
    const percent = Math.round((done.length / valid.length) * 1000) / 10
    return { percent, label: `${done.length}/${valid.length}`, detail: { done: done.length, total: valid.length }, type }
  }
  if (type === 'milestone') {
    const ms = goal.milestones || []
    const totalW = ms.reduce((s, m) => s + (m.weight ?? 1), 0)
    if (!ms.length || totalW <= 0) return { percent: null, label: '待设置', detail: { done: 0, total: 0 }, type }
    const doneW = ms.filter((m) => m.done).reduce((s, m) => s + (m.weight ?? 1), 0)
    const percent = Math.round((doneW / totalW) * 1000) / 10
    return { percent, label: `${ms.filter((m) => m.done).length}/${ms.length}`, detail: { done: ms.filter((m) => m.done).length, total: ms.length, weight: doneW, totalWeight: totalW }, type }
  }
  if (type === 'habit') {
    const habit = goal.habit || {}
    const key = habitPeriodKey(new Date(), habit.period)
    const count = habit.checkins?.[key] || 0
    const target = habit.targetPerPeriod || 0
    if (target <= 0) return { percent: null, label: '待设置', detail: { count, target, period: habit.period }, type }
    const percent = Math.min(100, Math.round((count / target) * 1000) / 10)
    return { percent, label: `${count}/${target}`, detail: { count, target, period: habit.period, history: habit.checkins || {} }, type }
  }
  if (type === 'manual') {
    const p = goal.manual?.percent ?? 0
    return { percent: Math.min(100, Math.max(0, p)), label: `${p}%`, detail: { note: goal.manual?.note || '' }, type }
  }
  return { percent: null, label: '待设置', detail: {}, type }
}

/** 习惯周期键：day → YYYY-MM-DD；week → 该周周一的日期；month → YYYY-MM。 */
export { habitPeriodKey } from './time.js'

export function checkinHabit(db, id, opts = {}) {
  const g = getGoal(db, id)
  if (!g) return { ok: false, error: '目标不存在' }
  if (g.progressType !== 'habit') return { ok: false, error: '该目标不是习惯型' }
  const habit = g.habit || (g.habit = { targetPerPeriod: 0, period: 'day', checkins: {} })
  habit.checkins = habit.checkins || {}
  const d = opts.date ? new Date(opts.date + 'T00:00:00') : new Date()
  const key = habitPeriodKey(d, habit.period)
  const delta = opts.count ?? 1
  habit.checkins[key] = Math.max(0, (habit.checkins[key] || 0) + delta)
  g.updatedAt = nowIso()
  g.lastAdvancedAt = nowIso()
  pushHistory(g, `习惯打卡 ${key}：${habit.checkins[key]} 次`)
  return { ok: true, goal: g, progress: computeProgress(db, g) }
}

export function setMilestoneDone(db, goalId, milestoneId, done) {
  const g = getGoal(db, goalId)
  if (!g) return { ok: false, error: '目标不存在' }
  const m = (g.milestones || []).find((x) => x.id === milestoneId)
  if (!m) return { ok: false, error: '里程碑不存在' }
  m.done = done
  g.updatedAt = nowIso()
  g.lastAdvancedAt = nowIso()
  return { ok: true, goal: g, progress: computeProgress(db, g) }
}

export function setNumericValue(db, id, current) {
  const g = getGoal(db, id)
  if (!g) return { ok: false, error: '目标不存在' }
  g.numeric = g.numeric || { current: 0, target: 0, unit: '次' }
  g.numeric.current = current
  g.updatedAt = nowIso()
  g.lastAdvancedAt = nowIso()
  return { ok: true, goal: g, progress: computeProgress(db, g) }
}

function pushHistory(g, note) {
  g.history = g.history || []
  g.history.push({ at: nowIso(), note })
  if (g.history.length > 200) g.history = g.history.slice(-200)
}

/** 目标树（用于侧栏层级展示） */
export function goalTree(db) {
  const byParent = new Map()
  for (const g of db.goals) {
    const k = g.parentId || 'ROOT'
    if (!byParent.has(k)) byParent.set(k, [])
    byParent.get(k).push(g)
  }
  return { roots: (byParent.get('ROOT') || []).slice(), byParent }
}

export function activeGoals(db) { return db.goals.filter((g) => g.status === 'active' || g.status === 'paused') }
