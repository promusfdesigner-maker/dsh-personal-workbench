// 个人工作台 · 第二阶段：AI 规划与专注、工作日志与数据洞察、内容日历与一稿多用、快捷指令与语义搜索
import { newId, nowIso } from './store.js'
import { todayKey, daysBetween, addDays } from './time.js'
import { computeProgress } from './goals.js'
import { wordCountOf } from './creation.js'

// ---------------------------------------------------------------------------
// 专注模式
// ---------------------------------------------------------------------------

export function newFocusSession(input = {}) {
  return {
    id: newId('focus'),
    kind: 'focusSession',
    title: String(input.title || '专注'),
    taskId: input.taskId ?? null,
    status: 'running',
    segments: [{ start: nowIso(), end: null }],
    effectiveSec: 0,
    plannedMin: input.plannedMin ?? null,
    note: '',
    createdAt: nowIso(),
  }
}

export function createFocusSession(db, input) {
  const s = newFocusSession(input)
  db.focusSessions.push(s)
  return s
}

function closeSegment(s) {
  const seg = s.segments[s.segments.length - 1]
  if (seg && !seg.end) seg.end = nowIso()
  return seg
}

function recomputeEffective(s) {
  let sec = 0
  for (const seg of s.segments) {
    if (seg.start && seg.end) sec += Math.max(0, (new Date(seg.end) - new Date(seg.start)) / 1000)
  }
  s.effectiveSec = Math.round(sec)
}

export function pauseFocus(db, id) {
  const s = db.focusSessions.find((x) => x.id === id)
  if (!s) return { ok: false, error: '专注会话不存在' }
  if (s.status !== 'running') return { ok: false, error: '当前不在专注中' }
  closeSegment(s); recomputeEffective(s); s.status = 'paused'
  return { ok: true, session: s }
}

export function resumeFocus(db, id) {
  const s = db.focusSessions.find((x) => x.id === id)
  if (!s) return { ok: false, error: '专注会话不存在' }
  if (s.status !== 'paused') return { ok: false, error: '当前未暂停' }
  s.segments.push({ start: nowIso(), end: null }); s.status = 'running'
  return { ok: true, session: s }
}

export function endFocus(db, id, { note, confirmTaskDone = null } = {}) {
  const s = db.focusSessions.find((x) => x.id === id)
  if (!s) return { ok: false, error: '专注会话不存在' }
  if (s.status === 'ended') return { ok: true, alreadyEnded: true, session: s }
  closeSegment(s); recomputeEffective(s); s.status = 'ended'
  if (note != null) s.note = note
  // 实际投入累计到任务
  if (s.taskId) {
    const t = db.tasks.find((x) => x.id === s.taskId)
    if (t) {
      const mins = Math.round(s.effectiveSec / 60)
      t.actualMin = (t.actualMin || 0) + mins
      t.updatedAt = nowIso()
      if (confirmTaskDone) { t.status = 'done'; t.completedAt = nowIso() }
    }
  }
  return { ok: true, session: s }
}

export function activeFocus(db) { return db.focusSessions.find((s) => s.status === 'running' || s.status === 'paused') || null }

// ---------------------------------------------------------------------------
// 工作日志
// ---------------------------------------------------------------------------

export function newLog(date) {
  return {
    id: newId('log'), kind: 'log', date,
    summary: '', feelings: '', problems: '', insights: '', reflection: '', tomorrow: '',
    generatedAt: null, createdAt: nowIso(), updatedAt: nowIso(),
  }
}

export function getLog(db, date) { return db.logs.find((l) => l.date === date) || null }

export function ensureLog(db, date) {
  let l = getLog(db, date)
  if (!l) { l = newLog(date); db.logs.push(l) }
  return l
}

/** 生成日志摘要会覆盖 summary，但保留用户手写的感受/反思/明日重点等字段。 */
export function updateLog(db, date, patch) {
  const l = ensureLog(db, date)
  for (const k of ['summary', 'feelings', 'problems', 'insights', 'reflection', 'tomorrow']) {
    if (k in patch) l[k] = patch[k]
  }
  if (patch.generatedSummary) { l.summary = patch.generatedSummary; l.generatedAt = nowIso() }
  l.updatedAt = nowIso()
  return { ok: true, log: l }
}

// ---------------------------------------------------------------------------
// 数据洞察（统计）
// ---------------------------------------------------------------------------

export function dayStats(db, date) {
  const tasks = db.tasks.filter((t) => (t.completedAt && t.completedAt.slice(0, 10) === date) || t.due === date)
  const done = tasks.filter((t) => t.status === 'done').length
  const total = tasks.filter((t) => t.status !== 'cancelled').length
  const actualMin = db.focusSessions.filter((s) => s.status === 'ended' && (s.segments[0]?.start || '').slice(0, 10) === date).reduce((sum, s) => sum + s.effectiveSec, 0) / 60
  const articles = db.articles.filter((a) => (a.updatedAt || '').slice(0, 10) === date).length
  const inspirations = db.inspirations.filter((i) => (i.createdAt || '').slice(0, 10) === date).length
  return { date, taskDone: done, taskTotal: total, taskRate: total ? Math.round(done / total * 100) : null, actualMin: Math.round(actualMin), articles, inspirations }
}

export function rangeStats(db, from, to) {
  let d = from
  const days = []
  while (daysBetween(d, to) >= 0) { days.push(dayStats(db, d)); d = addDays(d, 1) }
  const sum = (k) => days.reduce((s, x) => s + (x[k] || 0), 0)
  const done = sum('taskDone'); const total = sum('taskTotal')
  const habits = db.goals.filter((g) => g.progressType === 'habit' && g.status !== 'archived')
  const habitRates = habits.map((g) => computeProgress(db, g).percent).filter((p) => p != null)
  return {
    from, to, days,
    taskDone: done, taskTotal: total, taskRate: total ? Math.round(done / total * 100) : null,
    actualMin: sum('actualMin'),
    articles: sum('articles'), inspirations: sum('inspirations'),
    habitRate: habitRates.length ? Math.round(habitRates.reduce((a, b) => a + b, 0) / habitRates.length) : null,
    habitGoals: habits.length,
  }
}

/** 晚间复盘 / 周报的事实性输入（供模型或离线拼装）。 */
export function reviewFacts(db, { from, to }) {
  const stats = rangeStats(db, from, to)
  const carried = db.tasks.filter((t) => !t.archivedAt && t.status !== 'done' && t.status !== 'cancelled')
  const delayed = carried.filter((t) => t.due && daysBetween(t.due, to) > 0).length
  const neverStarted = carried.filter((t) => t.createdAt && !t.due && daysBetween(t.createdAt.slice(0, 10), to) > 7).length
  return { stats, delayed, neverStarted, scope: `${from} ~ ${to}` }
}

// ---------------------------------------------------------------------------
// 内容日历与一稿多用（派生稿件 + 平台指标）
// ---------------------------------------------------------------------------

export function newPlatformPost(input = {}) {
  return {
    id: newId('post'),
    kind: 'platformPost',
    title: String(input.title || '').trim(),
    platform: String(input.platform || '公众号'),
    format: String(input.format || '文章'),
    content: String(input.content || ''),
    sourceArticleId: input.sourceArticleId ?? null,
    sourceVersionId: input.sourceVersionId ?? null,
    status: 'draft',
    plannedPublishAt: input.plannedPublishAt ?? null,
    publishedAt: null,
    url: null,
    metrics: { views: null, likes: null, favorites: null, comments: null, shares: null, followers: null, collectedAt: null },
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
}

export function createPlatformPost(db, input) {
  const p = newPlatformPost(input)
  db.platformPosts.push(p)
  return p
}

export function updatePlatformPost(db, id, patch) {
  const p = db.platformPosts.find((x) => x.id === id)
  if (!p) return { ok: false, error: '派生稿件不存在' }
  const top = ['title', 'platform', 'format', 'content', 'sourceArticleId', 'sourceVersionId', 'status', 'plannedPublishAt', 'publishedAt', 'url']
  for (const k of top) if (k in patch) p[k] = patch[k]
  if (patch.metrics) {
    for (const k of Object.keys(p.metrics)) if (k in patch.metrics) p.metrics[k] = patch.metrics[k]
    p.metrics.collectedAt = nowIso()
  }
  p.updatedAt = nowIso()
  return { ok: true, post: p }
}

export function recordMetrics(db, id, metrics) { return updatePlatformPost(db, id, { metrics }) }

export function markPostPublished(db, id, { url, publishedAt }) {
  const p = db.platformPosts.find((x) => x.id === id)
  if (!p) return { ok: false, error: '派生稿件不存在' }
  p.status = 'published'; p.url = url ?? null; p.publishedAt = publishedAt ?? nowIso()
  p.updatedAt = nowIso()
  return { ok: true, post: p }
}

/** 平台数据复盘：区分空值（未采集）与零。 */
export function platformStats(db, { from, to } = {}) {
  const rows = []
  for (const p of db.platformPosts) {
    const m = p.metrics || {}
    rows.push({
      id: p.id, title: p.title, platform: p.platform, publishedAt: p.publishedAt, url: p.url,
      views: m.views, likes: m.likes, favorites: m.favorites, comments: m.comments, shares: m.shares, followers: m.followers,
      hasData: Object.values(m).some((v) => v != null && v !== ''),
    })
  }
  return rows
}

// ---------------------------------------------------------------------------
// 快捷指令
// ---------------------------------------------------------------------------

export function newCommand(input = {}) {
  return {
    id: newId('cmd'),
    kind: 'command',
    name: String(input.name || '').trim(),
    prompt: String(input.prompt || '').trim(),
    variables: Array.isArray(input.variables) ? input.variables : [],
    applyTo: input.applyTo ?? 'selection',
    scope: input.scope ?? 'all',
    outputTo: input.outputTo ?? 'chat',
    enabled: input.enabled ?? true,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  }
}

export function createCommand(db, input) { const c = newCommand(input); db.commands.push(c); return c }

export function updateCommand(db, id, patch) {
  const c = db.commands.find((x) => x.id === id)
  if (!c) return { ok: false, error: '指令不存在' }
  const top = ['name', 'prompt', 'variables', 'applyTo', 'scope', 'outputTo', 'enabled']
  for (const k of top) if (k in patch) c[k] = patch[k]
  c.updatedAt = nowIso()
  return { ok: true, command: c }
}

export function deleteCommand(db, id) {
  const i = db.commands.findIndex((x) => x.id === id)
  if (i < 0) return { ok: false, error: '指令不存在' }
  db.commands.splice(i, 1)
  return { ok: true }
}

/** 渲染指令模板：将 {变量} 替换为值。 */
export function renderCommand(cmd, values = {}) {
  let out = cmd.prompt
  for (const [k, v] of Object.entries(values)) out = out.replaceAll(`{${k}}`, String(v ?? ''))
  return out
}

// ---------------------------------------------------------------------------
// 语义搜索（本地：分词 + 加权重合；无外部向量服务）
// ---------------------------------------------------------------------------

function tokenize(s) {
  const t = String(s || '').toLowerCase()
  const zh = t.match(/[\u4e00-\u9fa5]/g) || []
  const en = t.match(/[a-z0-9]+/g) || []
  const bigrams = []
  for (let i = 0; i < zh.length - 1; i++) bigrams.push(zh[i] + zh[i + 1])
  return { zh: zh.join(''), bigrams: new Set(bigrams), en: new Set(en) }
}

export function similarity(a, b) {
  const A = tokenize(a); const B = tokenize(b)
  let score = 0
  for (const g of A.bigrams) if (B.bigrams.has(g)) score += 2
  for (const w of A.en) if (B.en.has(w)) score += 1
  const denom = Math.max(1, A.bigrams.size + A.en.size)
  return Math.min(1, score / denom)
}

export function semanticSearch(db, query, opts = {}) {
  const limit = opts.limit || 20
  const results = []
  const scan = (coll, kind, titleKey = 'title', contentKey = 'content') => {
    for (const x of coll) {
      const title = x[titleKey] || ''
      const content = x[contentKey] || ''
      const score = Math.max(similarity(query, title), similarity(query, content))
      if (score >= (opts.threshold ?? 0.05)) {
        results.push({ kind, id: x.id, title: title.slice(0, 120), excerpt: content.slice(0, 240), score, date: x.updatedAt || x.createdAt })
      }
    }
  }
  scan(db.tasks, 'task'); scan(db.events, 'event'); scan(db.goals, 'goal', 'title', 'description')
  scan(db.inspirations, 'inspiration'); scan(db.materials, 'material'); scan(db.topics, 'topic', 'title', 'coreIdea')
  scan(db.articles, 'article'); scan(db.captures, 'capture', 'text', 'text')
  scan(db.libraryItems, 'library'); scan(db.labs, 'lab', 'title', 'description')
  scan(db.decisions, 'decision', 'title', 'background'); scan(db.incubations, 'incubation', 'title', 'content')
  return results.sort((a, b) => b.score - a.score).slice(0, limit)
}

export function similarInspirations(db, inspirationId, limit = 5) {
  const target = db.inspirations.find((i) => i.id === inspirationId)
  if (!target) return []
  const text = (target.content || target.title || '')
  return db.inspirations
    .filter((i) => i.id !== inspirationId)
    .map((i) => ({ ...i, score: similarity(text, (i.content || i.title || '')) }))
    .filter((i) => i.score > 0.05)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
