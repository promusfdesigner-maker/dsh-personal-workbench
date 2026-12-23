// 个人工作台 · 第三阶段：个人资料库与写作风格、项目实验室、决策记录、想法孵化器、自动化与长期分析
import { newId, nowIso } from './store.js'
import { todayKey, addDays, dateKeyOf } from './time.js'
import { rangeStats } from './phase2.js'
import { createCapture } from './captures.js'

// ---------------------------------------------------------------------------
// 个人资料库
// ---------------------------------------------------------------------------

export function newLibraryItem(input = {}) {
  return {
    id: newId('lib'),
    kind: 'libraryItem',
    title: String(input.title || '').trim(),
    content: String(input.content || ''),
    source: input.source ?? 'local',
    sourceUrl: input.sourceUrl ?? null,
    authScope: input.authScope ?? 'private', // private：私人日记等，默认不发给外部模型
    syncStatus: input.source !== 'local' ? 'pending' : 'local',
    lastSyncAt: null,
    tags: Array.isArray(input.tags) ? input.tags.map(String) : [],
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
}

export function createLibraryItem(db, input) { const l = newLibraryItem(input); db.libraryItems.push(l); return l }
export function getLibraryItem(db, id) { return db.libraryItems.find((x) => x.id === id) || null }

export function updateLibraryItem(db, id, patch) {
  const l = getLibraryItem(db, id)
  if (!l) return { ok: false, error: '资料不存在' }
  const top = ['title', 'content', 'source', 'sourceUrl', 'authScope', 'syncStatus', 'lastSyncAt', 'tags']
  for (const k of top) if (k in patch) l[k] = patch[k]
  l.updatedAt = nowIso()
  return { ok: true, item: l }
}

export function deleteLibraryItem(db, id) {
  const i = db.libraryItems.findIndex((x) => x.id === id)
  if (i < 0) return { ok: false, error: '资料不存在' }
  db.libraryItems.splice(i, 1)
  return { ok: true }
}

// ---------------------------------------------------------------------------
// 写作风格
// ---------------------------------------------------------------------------

export function newStyle(input = {}) {
  return {
    id: newId('style'),
    kind: 'style',
    name: String(input.name || '').trim(),
    description: String(input.description || ''),
    samples: Array.isArray(input.samples) ? input.samples : [],
    profile: input.profile || { vocabulary: [], sentence: '', structure: '', voice: '', rhythm: '', examples: [], banned: [] },
    status: 'draft',
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
}

export function createStyle(db, input) { const s = newStyle(input); db.styles.push(s); return s }
export function getStyle(db, id) { return db.styles.find((x) => x.id === id) || null }

export function updateStyle(db, id, patch) {
  const s = getStyle(db, id)
  if (!s) return { ok: false, error: '风格档案不存在' }
  const top = ['name', 'description', 'samples', 'profile', 'status']
  for (const k of top) if (k in patch) s[k] = patch[k]
  s.updatedAt = nowIso()
  return { ok: true, style: s }
}

// ---------------------------------------------------------------------------
// 项目实验室
// ---------------------------------------------------------------------------

export function newLab(input = {}) {
  return {
    id: newId('lab'),
    kind: 'lab',
    title: String(input.title || '').trim(),
    idea: String(input.idea || ''),
    targetUser: String(input.targetUser || ''),
    painPoint: String(input.painPoint || ''),
    businessModel: String(input.businessModel || ''),
    keyAssumptions: Array.isArray(input.keyAssumptions) ? input.keyAssumptions : [],
    validation: String(input.validation || ''),
    successCriteria: String(input.successCriteria || ''),
    budget: input.budget ?? null,
    actualCost: input.actualCost ?? null,
    revenue: input.revenue ?? null,
    progress: String(input.progress || ''),
    status: input.status ?? 'idea',
    reason: '',
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
}

export function createLab(db, input) { const l = newLab(input); db.labs.push(l); return l }
export function getLab(db, id) { return db.labs.find((x) => x.id === id) || null }

export function updateLab(db, id, patch) {
  const l = getLab(db, id)
  if (!l) return { ok: false, error: '实验不存在' }
  const top = ['title', 'idea', 'targetUser', 'painPoint', 'businessModel', 'keyAssumptions', 'validation', 'successCriteria', 'budget', 'actualCost', 'revenue', 'progress', 'status', 'reason']
  for (const k of top) if (k in patch) l[k] = patch[k]
  l.updatedAt = nowIso()
  return { ok: true, lab: l }
}

// ---------------------------------------------------------------------------
// 决策记录
// ---------------------------------------------------------------------------

export function newDecision(input = {}) {
  return {
    id: newId('dec'),
    kind: 'decision',
    title: String(input.title || '').trim(),
    background: String(input.background || ''),
    options: Array.isArray(input.options) ? input.options : [],
    criteria: String(input.criteria || ''),
    choice: input.choice ?? null,
    expectation: String(input.expectation || ''),
    risks: String(input.risks || ''),
    reviewDate: input.reviewDate ?? null,
    result: '',
    nextSteps: '',
    history: [],
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
}

export function createDecision(db, input) { const d = newDecision(input); db.decisions.push(d); return d }
export function getDecision(db, id) { return db.decisions.find((x) => x.id === id) || null }

export function updateDecision(db, id, patch) {
  const d = getDecision(db, id)
  if (!d) return { ok: false, error: '决策记录不存在' }
  const top = ['title', 'background', 'options', 'criteria', 'choice', 'expectation', 'risks', 'reviewDate', 'result', 'nextSteps']
  const before = JSON.stringify(d)
  for (const k of top) if (k in patch) d[k] = patch[k]
  d.history = d.history || []
  d.history.push({ at: nowIso(), change: patch })
  if (d.history.length > 200) d.history = d.history.slice(-200)
  d.updatedAt = nowIso()
  return { ok: true, decision: d }
}

// ---------------------------------------------------------------------------
// 想法孵化器
// ---------------------------------------------------------------------------

export function newIncubation(input = {}) {
  return {
    id: newId('inc'),
    kind: 'incubation',
    title: String(input.title || '').trim(),
    content: String(input.content || ''),
    sourceInspirationId: input.sourceInspirationId ?? null,
    status: 'incubating', // incubating | converted | ignored
    remindAt: input.remindAt ?? null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
}

export function createIncubation(db, input) { const i = newIncubation(input); db.incubations.push(i); return i }
export function getIncubation(db, id) { return db.incubations.find((x) => x.id === id) || null }

export function updateIncubation(db, id, patch) {
  const i = getIncubation(db, id)
  if (!i) return { ok: false, error: '孵化想法不存在' }
  const top = ['title', 'content', 'sourceInspirationId', 'status', 'remindAt']
  for (const k of top) if (k in patch) i[k] = patch[k]
  i.updatedAt = nowIso()
  return { ok: true, incubation: i }
}

/** 新资料出现时推荐相关孵化想法（授权范围内）。 */
export function recommendIncubations(db, libraryItem, limit = 5) {
  const text = (libraryItem.content || libraryItem.title || '')
  return db.incubations
    .filter((i) => i.status === 'incubating')
    .map((i) => ({ ...i, score: overlapScore(text, (i.content || i.title || '')) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}

function overlapScore(a, b) {
  const sa = new Set(String(a || '').toLowerCase().match(/[\u4e00-\u9fa5a-z0-9]/g) || [])
  const sb = new Set(String(b || '').toLowerCase().match(/[\u4e00-\u9fa5a-z0-9]/g) || [])
  let inter = 0
  for (const c of sa) if (sb.has(c)) inter++
  return sb.size ? inter / sb.size : 0
}

// ---------------------------------------------------------------------------
// 自动化
// ---------------------------------------------------------------------------

export function newAutomation(input = {}) {
  return {
    id: newId('auto'),
    kind: 'automation',
    name: String(input.name || '').trim(),
    trigger: input.trigger ?? 'daily',
    schedule: input.schedule || { hour: 8 },
    instruction: String(input.instruction || ''),
    scope: input.scope ?? 'today',
    outputTo: input.outputTo ?? 'log',
    notify: input.notify ?? true,
    enabled: false,
    lastRunAt: null,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
}

export function createAutomation(db, input) { const a = newAutomation(input); db.automations.push(a); return a }
export function getAutomation(db, id) { return db.automations.find((x) => x.id === id) || null }

export function updateAutomation(db, id, patch) {
  const a = getAutomation(db, id)
  if (!a) return { ok: false, error: '自动化不存在' }
  const top = ['name', 'trigger', 'schedule', 'instruction', 'scope', 'outputTo', 'notify', 'enabled']
  for (const k of top) if (k in patch) a[k] = patch[k]
  a.updatedAt = nowIso()
  return { ok: true, automation: a }
}

export function deleteAutomation(db, id) {
  const i = db.automations.findIndex((x) => x.id === id)
  if (i < 0) return { ok: false, error: '自动化不存在' }
  db.automations.splice(i, 1)
  return { ok: true }
}

/** 自动化运行的周期键，用于去重（同一周期只生成一份草稿）。 */
export function automationPeriodKey(trigger, now = new Date()) {
  const key = dateKeyOf(now.getFullYear(), now.getMonth() + 1, now.getDate())
  if (trigger === 'weekly') {
    const wd = now.getDay()
    return addDays(key, wd === 0 ? -6 : 1 - wd) // 周一为一周起点
  }
  if (trigger === 'monthly') return key.slice(0, 7)
  return key // daily / inbox_reminder / goal_deviation / decision_review
}

export function hasRunThisPeriod(db, automationId, periodKey) {
  return db.automationRuns.some((r) => r.automationId === automationId && r.periodKey === periodKey)
}

/**
 * 试运行一条自动化：生成草稿到 outputTo，返回结果。periodKey 保证幂等。
 * 不发起任何外部发布；仅本地草稿。
 */
export function runAutomation(db, automation, opts = {}) {
  const periodKey = automationPeriodKey(automation.trigger, opts.now)
  if (!opts.force && hasRunThisPeriod(db, automation.id, periodKey)) {
    return { ok: true, deduplicated: true, periodKey }
  }
  const now = nowIso()
  const content = buildAutomationDraft(db, automation, opts)
  if (automation.outputTo === 'capture') {
    createCapture(db, { text: content, source: `automation:${automation.name}` })
  } else if (automation.outputTo === 'log') {
    const date = todayKey()
    let log = db.logs.find((l) => l.date === date)
    if (!log) { log = { id: newId('log'), kind: 'log', date, summary: '', feelings: '', problems: '', insights: '', reflection: '', tomorrow: '', generatedAt: now, createdAt: now, updatedAt: now }; db.logs.push(log) }
    log.summary = content
    log.generatedAt = now
    log.updatedAt = now
  }
  db.automationRuns.push({ id: newId('arun'), automationId: automation.id, periodKey, status: 'done', createdAt: now })
  automation.lastRunAt = now
  return { ok: true, periodKey, outputTo: automation.outputTo, content }
}

function buildAutomationDraft(db, automation, opts = {}) {
  const today = todayKey()
  if (automation.trigger === 'goal_deviation') {
    const overdue = db.tasks.filter((t) => !t.archivedAt && t.status !== 'done' && t.status !== 'cancelled' && t.due && t.due < today)
    return `【目标偏离提醒】${overdue.length} 项任务已逾期：\n` + overdue.slice(0, 10).map((t) => `- ${t.title}（截止 ${t.due}）`).join('\n') + '\n（本地草稿，未对外发布）'
  }
  if (automation.trigger === 'decision_review') {
    const due = db.decisions.filter((d) => d.reviewDate && d.reviewDate <= today)
    return `【决策回顾】${due.length} 条决策待回顾：\n` + due.slice(0, 10).map((d) => `- ${d.title}（回顾日期 ${d.reviewDate}）`).join('\n')
  }
  if (automation.trigger === 'inbox_reminder') {
    const unproc = db.captures.filter((c) => c.status === 'unprocessed')
    return `【收集箱提醒】${unproc.length} 条未整理记录，请及时处理。`
  }
  // daily / weekly
  const stats = rangeStats(db, today, today)
  return `【${automation.name}】${automation.instruction || ''}\n今日完成 ${stats.taskDone}/${stats.taskTotal} 项任务，实际投入约 ${stats.actualMin} 分钟。`
}

/** 查找当前应触发的自动化（宿主运行时）。 */
export function dueAutomations(db, now = new Date()) {
  const out = []
  const hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  for (const a of db.automations) {
    if (!a.enabled) continue
    const hour = a.schedule?.hour != null ? String(a.schedule.hour).padStart(2, '0') : null
    const minute = a.schedule?.minute != null ? String(a.schedule.minute).padStart(2, '0') : '00'
    if (hour == null || `${hour}:${minute}` === hm) out.push(a)
  }
  return out
}

// ---------------------------------------------------------------------------
// 长期分析（基于可核对的历史记录）
// ---------------------------------------------------------------------------

export function longTermAnalysis(db, opts = {}) {
  const days = opts.days || 90
  const to = todayKey()
  const from = addDays(to, -(days - 1))
  const stats = rangeStats(db, from, to)
  const goals = db.goals.filter((g) => g.status !== 'archived')
  const pausedLong = goals.filter((g) => g.status === 'paused').length
  const habitGoals = goals.filter((g) => g.progressType === 'habit')
  return {
    scope: `${from} ~ ${to}`,
    taskRate: stats.taskRate,
    taskDone: stats.taskDone, taskTotal: stats.taskTotal,
    actualMin: stats.actualMin,
    articles: stats.articles, inspirations: stats.inspirations,
    habitRate: stats.habitRate,
    activeGoals: goals.filter((g) => g.status === 'active').length,
    pausedGoals: pausedLong,
    insufficient: stats.taskTotal < 3,
  }
}
