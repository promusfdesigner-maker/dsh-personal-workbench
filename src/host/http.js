// 个人工作台 · REST 路由（宿主 HTTP 接口，客户端同源调用）
import { parse } from 'node:url'
import * as tasks from './tasks.js'
import * as goals from './goals.js'
import * as creation from './creation.js'
import * as captures from './captures.js'
import * as phase2 from './phase2.js'
import * as phase3 from './phase3.js'
import * as backup from './backup.js'
import * as search from './search.js'
import * as ai from './ai.js'
import { todayKey, resolveTimeZone } from './time.js'
import * as quotes from './quotes.js'
import * as journal from './journal.js'

const MAX_BODY = 12 * 1024 * 1024

function json(res, status, body) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(body))
}

async function readBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) throw Object.assign(new Error('请求体过大'), { status: 413 })
    chunks.push(chunk)
  }
  if (!chunks.length) return {}
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')) } catch { throw Object.assign(new Error('请求不是有效的 JSON'), { status: 400 }) }
}

function routeTable() {
  const routes = []
  const R = (method, pattern, handler) => { const m = parsePattern(pattern); routes.push({ method, re: m.re, keys: m.keys, handler }) }
  const G = (p, h) => R('GET', p, h)
  const P = (p, h) => R('POST', p, h)
  const U = (p, h) => R('PUT', p, h)
  const D = (p, h) => R('DELETE', p, h)

  // ---- 快照 / 今天 ----
  G('/api/state', ({ db }) => snapshot(db))
  G('/api/today', ({ db, query }) => todayView(db, query))

  // ---- 每日一言 / 个人感悟（第三轮）----
  G('/api/quotes/today', ({ db, query }) => quotes.getToday(db, { date: query.date || undefined }))
  P('/api/quotes/next', ({ db, body }) => quotes.nextDaily(db, body || {}))
  G('/api/quotes/library', ({ db, query }) => quotes.listQuotes(db, query || {}))
  G('/api/quotes/history', ({ db, query }) => quotes.historyList(db, query || {}))
  G('/api/quotes/export', ({ db }) => quotes.exportQuotes(db))
  P('/api/quotes/import/preview', ({ db, body }) => quotes.previewImport(db, body?.payload ?? body))
  P('/api/quotes/import/confirm', ({ db, body }) => quotes.confirmImport(db, body?.payload ?? body))
  G('/api/quotes/:id/detail', ({ db, params }) => {
    const detail = journal.quoteDetail(db, params.id)
    const today = quotes.getToday(db)
    return { ...detail, isToday: today.quoteId === params.id, favoriteAt: (db.quoteMeta || []).find((m) => m.quoteId === params.id)?.favoriteAt || null }
  })
  P('/api/quotes/:id/favorite', ({ db, body, params }) => quotes.setFavorite(db, params.id, body?.favorite))
  P('/api/quotes/custom', ({ db, body }) => quotes.createCustomQuote(db, body))
  U('/api/quotes/custom/:id', ({ db, body, params }) => quotes.updateCustomQuote(db, params.id, body))
  D('/api/quotes/custom/:id', ({ db, params }) => quotes.deleteQuote(db, params.id))

  // ---- 个人感悟 / 草稿 / 转入灵感 ----
  G('/api/reflections', ({ db, query }) => journal.listReflections(db, query || {}))
  P('/api/reflections', ({ db, body }) => journal.saveReflection(db, body))
  G('/api/reflections/:id', ({ db, params }) => {
    const r = journal.getReflection(db, params.id)
    if (!r) return { ok: false, error: '感悟不存在' }
    return { ok: true, reflection: r }
  })
  U('/api/reflections/:id', ({ db, body, params }) => journal.updateReflection(db, params.id, body))
  D('/api/reflections/:id', ({ db, params }) => journal.deleteReflection(db, params.id))
  G('/api/reflection-drafts', ({ db, query }) => ({ items: journal.listDrafts(db, query.quoteId) }))
  P('/api/reflection-drafts', ({ db, body }) => journal.saveDraft(db, body))
  D('/api/reflection-drafts/:id', ({ db, params }) => journal.discardDraft(db, params.id))
  P('/api/inspirations/from-quote/preview', ({ db, body }) => journal.previewInspiration(db, body))
  P('/api/inspirations/from-quote', ({ db, body }) => journal.createInspirationFromQuote(db, body))
  G('/api/inspirations/:id/origin', ({ db, params }) => journal.inspirationOrigin(db, params.id))
  P('/api/inspirations/:id/origin/apply', ({ db, body, params }) => journal.applyOriginUpdates(db, params.id, body || {}))

  // ---- 每日一言：AI 寄语 / 解读 ----
  G('/api/ai/letter', ({ db, query }) => journal.letterStatus(db, query.date || todayKey(db.settings.timezone)))
  P('/api/ai/letter', async ({ ctx, db, body }) => {
    const now = new Date()
    const date = body?.date || todayKey(db.settings.timezone, now)
    return journal.generateLetter(db, ctx, { date, timeoutMs: body?.timeoutMs, generationId: body?.generationId })
  })
  P('/api/ai/letter/revoke', ({ db, body }) => journal.revokeLetters(db, { date: body?.date, id: body?.id }))
  P('/api/ai/letter/restore', ({ db, body }) => journal.restoreLetter(db, body?.date || todayKey(db.settings.timezone)))
  P('/api/ai/interpret', async ({ ctx, db, body }) => journal.interpretQuote(db, ctx, body || {}))

  // ---- 任务 ----
  P('/api/tasks', ({ db, body }) => tasks.createTask(db, body))
  U('/api/tasks/:id', ({ db, body, params }) => tasks.updateTask(db, params.id, body))
  D('/api/tasks/:id', ({ db, params }) => softDel(db, 'tasks', params.id))
  P('/api/tasks/:id/complete', ({ db, params }) => tasks.completeTask(db, params.id))
  P('/api/tasks/:id/reopen', ({ db, params }) => tasks.reopenTask(db, params.id))
  P('/api/tasks/:id/archive', ({ db, params }) => tasks.archiveTask(db, params.id))
  P('/api/tasks/:id/restore', ({ db, params }) => tasks.restoreTask(db, params.id))
  P('/api/tasks/focus', ({ db, body }) => ({ items: tasks.setFocusToday(db, body.ids || []) }))

  // ---- 日程 ----
  P('/api/events', ({ db, body }) => tasks.createEvent(db, body))
  U('/api/events/:id', ({ db, body, params }) => tasks.updateEvent(db, params.id, body))
  P('/api/events/:id/occurrence', ({ db, body, params }) => tasks.editOccurrence(db, params.id, body))
  P('/api/events/:id/occurrence-delete', ({ db, body, params }) => tasks.deleteOccurrence(db, params.id, body.instanceDate))
  D('/api/events/:id', ({ db, params }) => softDel(db, 'events', params.id))
  G('/api/events/range', ({ db, query }) => ({ items: tasks.expandEvents(db, query.from || todayKey(), query.to || query.from || todayKey()), conflicts: [] }))

  // ---- 目标 ----
  P('/api/goals', ({ db, body }) => goals.createGoal(db, body))
  U('/api/goals/:id', ({ db, body, params }) => goals.updateGoal(db, params.id, body))
  P('/api/goals/:id/checkin', ({ db, body, params }) => goals.checkinHabit(db, params.id, body))
  P('/api/goals/:id/milestone', ({ db, body, params }) => goals.setMilestoneDone(db, params.id, body.milestoneId, body.done))
  P('/api/goals/:id/value', ({ db, body, params }) => goals.setNumericValue(db, params.id, body.current))

  // ---- 灵感 / 素材 / 选题 / 稿件 ----
  P('/api/inspirations', ({ db, body }) => creation.createInspiration(db, body))
  U('/api/inspirations/:id', ({ db, body, params }) => creation.updateInspiration(db, params.id, body))
  D('/api/inspirations/:id', ({ db, params }) => softDel(db, 'inspirations', params.id))
  P('/api/materials', ({ db, body }) => creation.createMaterial(db, body))
  U('/api/materials/:id', ({ db, body, params }) => creation.updateMaterial(db, params.id, body))
  D('/api/materials/:id', ({ db, params }) => softDel(db, 'materials', params.id))
  P('/api/topics', ({ db, body }) => creation.createTopic(db, body))
  U('/api/topics/:id', ({ db, body, params }) => creation.updateTopic(db, params.id, body))
  P('/api/topics/:id/status', ({ db, body, params }) => creation.setTopicStatus(db, params.id, body.status))
  P('/api/topics/:id/publish', ({ db, body, params }) => creation.markPublished(db, params.id, body))
  D('/api/topics/:id', ({ db, params }) => softDel(db, 'topics', params.id))
  P('/api/articles', ({ db, body }) => creation.createArticle(db, body))
  U('/api/articles/:id', ({ db, body, params }) => creation.updateArticle(db, params.id, body))
  P('/api/articles/:id/version', ({ db, body, params }) => creation.saveVersion(db, params.id, body))
  P('/api/articles/:id/restore', ({ db, body, params }) => creation.restoreVersion(db, params.id, body.versionId))
  P('/api/articles/:id/publish', ({ db, body, params }) => creation.markArticlePublished(db, params.id, body))
  D('/api/articles/:id', ({ db, params }) => softDel(db, 'articles', params.id))
  G('/api/articles/:id/export', ({ db, params, query }) => ({ markdown: backup.exportArticleMarkdown(creation.getArticle(db, params.id)), html: backup.articleToHtml(creation.getArticle(db, params.id)), article: creation.getArticle(db, params.id) }))

  // ---- 收集箱 ----
  P('/api/captures', ({ db, body }) => captures.createCapture(db, body))
  U('/api/captures/:id', ({ db, body, params }) => captures.updateCapture(db, params.id, body))
  D('/api/captures/:id', ({ db, params }) => softDel(db, 'captures', params.id))
  P('/api/captures/:id/split', ({ db, params, body }) => splitCaptureOffline(db, params.id))
  P('/api/captures/:id/apply', ({ db, params, body }) => captures.applySplit(db, params.id, body.selected))
  P('/api/captures/:id/undo', ({ db, params }) => captures.undoApply(db, params.id))
  P('/api/captures/duplicates', ({ db, body }) => ({ items: captures.findDuplicates(db, body.text) }))
  P('/api/captures/tags', ({ db, body }) => ({ tags: captures.suggestTags(body.text) }))

  // ---- 日志 / 专注 ----
  U('/api/logs/:date', ({ db, body, params }) => phase2.updateLog(db, params.date, body))
  P('/api/focus', ({ db, body }) => phase2.createFocusSession(db, body))
  P('/api/focus/:id/pause', ({ db, params }) => phase2.pauseFocus(db, params.id))
  P('/api/focus/:id/resume', ({ db, params }) => phase2.resumeFocus(db, params.id))
  P('/api/focus/:id/end', ({ db, body, params }) => phase2.endFocus(db, params.id, body))

  // ---- 内容日历 / 派生 / 指令 ----
  P('/api/platformPosts', ({ db, body }) => phase2.createPlatformPost(db, body))
  U('/api/platformPosts/:id', ({ db, body, params }) => phase2.updatePlatformPost(db, params.id, body))
  P('/api/platformPosts/:id/metrics', ({ db, body, params }) => phase2.recordMetrics(db, params.id, body.metrics))
  P('/api/platformPosts/:id/publish', ({ db, body, params }) => phase2.markPostPublished(db, params.id, body))
  D('/api/platformPosts/:id', ({ db, params }) => softDel(db, 'platformPosts', params.id))
  P('/api/commands', ({ db, body }) => phase2.createCommand(db, body))
  U('/api/commands/:id', ({ db, body, params }) => phase2.updateCommand(db, params.id, body))
  D('/api/commands/:id', ({ db, params }) => phase2.deleteCommand(db, params.id))

  // ---- 第三阶段 ----
  P('/api/libraryItems', ({ db, body }) => phase3.createLibraryItem(db, body))
  U('/api/libraryItems/:id', ({ db, body, params }) => phase3.updateLibraryItem(db, params.id, body))
  D('/api/libraryItems/:id', ({ db, params }) => softDel(db, 'libraryItems', params.id))
  P('/api/styles', ({ db, body }) => phase3.createStyle(db, body))
  U('/api/styles/:id', ({ db, body, params }) => phase3.updateStyle(db, params.id, body))
  D('/api/styles/:id', ({ db, params }) => softDel(db, 'styles', params.id))
  P('/api/labs', ({ db, body }) => phase3.createLab(db, body))
  U('/api/labs/:id', ({ db, body, params }) => phase3.updateLab(db, params.id, body))
  D('/api/labs/:id', ({ db, params }) => softDel(db, 'labs', params.id))
  P('/api/decisions', ({ db, body }) => phase3.createDecision(db, body))
  U('/api/decisions/:id', ({ db, body, params }) => phase3.updateDecision(db, params.id, body))
  D('/api/decisions/:id', ({ db, params }) => softDel(db, 'decisions', params.id))
  P('/api/incubations', ({ db, body }) => phase3.createIncubation(db, body))
  U('/api/incubations/:id', ({ db, body, params }) => phase3.updateIncubation(db, params.id, body))
  D('/api/incubations/:id', ({ db, params }) => softDel(db, 'incubations', params.id))
  P('/api/automations', ({ db, body }) => phase3.createAutomation(db, body))
  U('/api/automations/:id', ({ db, body, params }) => phase3.updateAutomation(db, params.id, body))
  D('/api/automations/:id', ({ db, params }) => phase3.deleteAutomation(db, params.id))
  P('/api/automations/:id/run', ({ db, body, params }) => phase3.runAutomation(db, phase3.getAutomation(db, params.id), body || { force: true }))
  G('/api/automations/due', ({ db }) => ({ items: phase3.dueAutomations(db) }))
  G('/api/insights', ({ db, query }) => phase3.longTermAnalysis(db, { days: Number(query.days) || 90 }))
  G('/api/insights/range', ({ db, query }) => phase2.rangeStats(db, query.from || todayKey(), query.to || query.from || todayKey()))
  G('/api/insights/platform', ({ db, query }) => ({ items: phase2.platformStats(db) }))

  // ---- 搜索 ----
  G('/api/search', ({ db, query }) => {
    const res = search.searchAll(db, query.q, { fuzzy: query.fuzzy !== 'false', status: query.status || null, tag: query.tag || null, from: query.from || null, to: query.to || null })
    return { total: res.length, groups: search.groupResults(res) }
  })
  P('/api/search/rebuild', ({ db }) => ({ ok: true, message: '搜索为实时计算，删除即同步移除；无需重建。', index: search.indexStats(db) }))

  // ---- 备份 / 恢复 / 回收站 ----
  G('/api/backups', () => ({ items: backup.listBackups() }))
  P('/api/backup', ({ db, body }) => ({ ok: true, name: backup.createBackup(db, body?.label || 'manual') }))
  P('/api/restore', ({ db, body }) => backup.restoreBackup(db, body.name))
  P('/api/export', ({ db }) => backup.exportData(db))
  P('/api/import', ({ db, body }) => {
    const valid = backup.validateImport(body?.data || body)
    if (!valid.ok) return valid
    const preview = backup.importPreview(body?.data || body)
    return { ok: true, preview }
  })
  P('/api/import/confirm', ({ db, body }) => backup.importData(db, body))
  G('/api/recycle', ({ db }) => ({ items: db.recycle }))
  P('/api/recycle/:id/restore', ({ db, params }) => backup.restoreRecycled(db, params.id))
  D('/api/recycle/:id', ({ db, params }) => backup.purgeRecycled(db, params.id))
  P('/api/recycle/empty', ({ db }) => backup.emptyRecycle(db))

  // ---- 设置 ----
  U('/api/settings', ({ db, body }) => updateSettings(db, body || {}))

  // ---- AI ----
  G('/api/ai/status', ({ ctx }) => ({ available: ai.aiAvailable(ctx), model: ai.defaultSelection(ctx) }))
  P('/api/ai/split', async ({ ctx, db, body }) => {
    const cap = captures.getCapture(db, body.captureId)
    if (!cap) return { ok: false, error: '记录不存在' }
    if (ai.aiAvailable(ctx)) {
      try {
        const prompt = `把下面这条快速记录拆成待办、日程、灵感或素材。返回 JSON 数组，每项：{type:"task"|"event"|"inspiration"|"material", title, startDate, startTime, allDay, needsConfirm, content}。日期用 YYYY-MM-DD，时间用 HH:mm。歧义时间 needsConfirm 置 true。\n记录：${cap.text}`
        const { text } = await ai.callModel(ctx, { system: '你输出严格 JSON 数组。', user: prompt, maxTokens: 2000 })
        const arr = ai.extractJson(text)
        const items = arr.map((it) => ({ ...it, sourceText: cap.text }))
        const run = ai.createRun(db, { operation: 'splitCapture', targetId: cap.id, context: { captureId: cap.id }, items, engine: 'model', fingerprints: ai.fingerprint(db, cap.id) })
        cap.suggestions = items
        return { ok: true, engine: 'model', run, items }
      } catch (err) {
        return splitCaptureOffline(db, cap.id, err.message)
      }
    }
    return splitCaptureOffline(db, cap.id)
  })
  P('/api/ai/topics', async ({ ctx, db, body }) => {
    const ids = Array.isArray(body.inspirationIds) ? body.inspirationIds : []
    const res = await ai.generateTopicCandidates(ctx, db, ids)
    const sourceContext = journal.runSourceContext(db, ids)
    const run = ai.createRun(db, { operation: 'createTopics', context: { inspirationIds: ids, sourceContext }, items: res.items, engine: res.engine })
    return { ok: true, ...res, run }
  })
  P('/api/ai/outline', async ({ ctx, db, body }) => {
    const sourceContext = Array.isArray(body.inspirationIds) && body.inspirationIds.length ? journal.runSourceContext(db, body.inspirationIds) : ai.articleSourceContext(db, body.articleId)
    const res = await ai.generateOutline(ctx, db, body, sourceContext)
    const run = ai.createRun(db, { operation: 'createOutline', targetId: body.articleId, context: { articleId: body.articleId, topicId: body.topicId || null, inspirationIds: body.inspirationIds || [], sourceContext }, items: res.items, engine: res.engine, fingerprints: ai.fingerprint(db, body.articleId) })
    return { ok: true, ...res, run }
  })
  P('/api/ai/draft', async ({ ctx, db, body }) => {
    const sourceContext = ai.articleSourceContext(db, body.articleId)
    const res = await ai.generateDraft(ctx, db, body, sourceContext)
    const run = ai.createRun(db, { operation: 'generateDraft', targetId: body.articleId, context: { articleId: body.articleId, sourceContext }, items: [{ content: res.content }], engine: res.engine, fingerprints: ai.fingerprint(db, body.articleId) })
    return { ok: true, ...res, run }
  })
  P('/api/ai/rewrite', async ({ ctx, db, body }) => {
    const res = await ai.rewriteSelection(ctx, db, body)
    return { ok: true, ...res }
  })
  P('/api/ai/breakdown', async ({ ctx, db, body }) => {
    const res = await ai.breakdownGoal(ctx, db, body.goalId)
    if (res.ok === false) return res
    const run = ai.createRun(db, { operation: 'goalBreakdown', targetId: body.goalId, context: { goalId: body.goalId }, items: res.items, engine: res.engine, fingerprints: ai.fingerprint(db, body.goalId) })
    return { ok: true, ...res, run }
  })
  P('/api/ai/apply', ({ db, body }) => ai.applyRun(db, body.runId, body.selected))
  P('/api/ai/cancel', ({ db, body }) => ai.cancelRun(db, body.runId))
  P('/api/ai/undo', ({ db, body }) => ai.undoRun(db, body.runId))
  P('/api/ai/review', async ({ ctx, db, body }) => {
    const facts = phase2.reviewFacts(db, { from: body.from || todayKey(), to: body.to || body.from || todayKey() })
    if (ai.aiAvailable(ctx)) {
      try {
        const prompt = `基于以下事实数据，写一段中文工作复盘（客观记录、推断与建议分开）。\n${JSON.stringify(facts)}`
        const { text } = await ai.callModel(ctx, { system: '你是复盘助手。', user: prompt, maxTokens: 2000 })
        return { ok: true, engine: 'model', text, facts }
      } catch (err) {
        return { ok: true, engine: 'offline', fallbackReason: err.message, text: offlineReview(facts), facts }
      }
    }
    return { ok: true, engine: 'offline', text: offlineReview(facts), facts }
  })
  P('/api/ai/chat', async ({ ctx, body }) => ai.chat(ctx, body))

  return routes
}


function softDel(db, kind, id) { return backup.softDelete(db, kind, id) }

function splitCaptureOffline(db, captureId, fallbackReason) {
  const cap = captures.getCapture(db, captureId)
  if (!cap) return { ok: false, error: '记录不存在' }
  const proposal = captures.proposeSplit(db, cap)
  const run = ai.createRun(db, { operation: 'splitCapture', targetId: cap.id, context: { captureId: cap.id }, items: proposal.items, engine: 'offline', fingerprints: ai.fingerprint(db, cap.id) })
  cap.suggestions = proposal.items
  return { ok: true, engine: 'offline', fallbackReason, run, items: proposal.items, needsConfirm: proposal.needsConfirm }
}

function offlineReview(facts) {
  const s = facts.stats
  return [
    '【客观记录】' + `本周期（${facts.scope}）完成 ${s.taskDone}/${s.taskTotal} 项任务（完成率 ${s.taskRate ?? '—'}%），实际投入约 ${s.actualMin} 分钟，产出 ${s.articles} 篇文章、${s.inspirations} 条灵感。`,
    `【推断】${facts.delayed > 0 ? `有 ${facts.delayed} 项任务反复延期，需关注。` : '未发现明显延期。'}`,
    '【建议】离线模式生成，供参考；如需更细致分析可接入模型。',
  ].join('\n')
}

function snapshot(db) {
  const { settings } = db
  return {
    settings,
    today: todayKey(db.settings.timezone),
    tasks: db.tasks, events: db.events,
    goals: db.goals.map((g) => ({ ...g, progress: goals.computeProgress(db, g) })),
    inspirations: db.inspirations, topics: db.topics, materials: db.materials, articles: db.articles,
    captures: db.captures, aiRuns: db.aiRuns,
    logs: db.logs, focusSessions: db.focusSessions, platformPosts: db.platformPosts, commands: db.commands,
    labs: db.labs, decisions: db.decisions, incubations: db.incubations,
    libraryItems: db.libraryItems, styles: db.styles, automations: db.automations, automationRuns: db.automationRuns,
    recycle: db.recycle,
    quotes: db.quotes || [], quoteMeta: db.quoteMeta || [], quoteHistory: db.quoteHistory || [],
    quoteDaily: db.quoteDaily || [], reflections: db.reflections || [], reflectionDrafts: db.reflectionDrafts || [],
    aiLetters: db.aiLetters || [], quoteTopics: quotes.QUOTE_TOPICS,
    recoverNotice: db._recoverNotice || null,
  }
}

function todayView(db, query) {
  const tz = db.settings.timezone
  const today = query.date || todayKey(tz)
  const carryover = tasks.listCarryover(db, today)
  const overdue = tasks.listOverdue(db, today)
  const todaysTasks = tasks.tasksForDate(db, today)
  const focus = tasks.focusTasks(db)
  const events = tasks.expandEvents(db, today, today)
  const activeFocus = phase2.activeFocus(db)
  const goalSummaries = goals.activeGoals(db).map((g) => ({ ...g, progress: goals.computeProgress(db, g) }))
  return {
    date: today,
    carryover,
    overdue,
    todaysTasks,
    focus,
    events: events.sort((a, b) => (a.allDay ? '00:00' : a.startTime || '00:00').localeCompare(b.allDay ? '00:00' : b.startTime || '00:00')),
    activeFocus,
    goalSummaries,
    recentArticles: db.articles.slice().sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')).slice(0, 5),
    dailyQuote: quotes.getToday(db, { date: query.date || undefined }),
  }
}

function validTimeZone(tz) {
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz }).format(new Date()); return true } catch { return false }
}

/** 严格白名单校验设置；无效输入整体拒绝且不产生部分写入；AI 寄语授权变化会撤回旧缓存。 */
function updateSettings(db, body) {
  const next = JSON.parse(JSON.stringify(db.settings))
  const allowed = ['theme', 'timezone', 'timezoneAuto', 'weekStart', 'quickCaptureKey', 'remindersEnabled', 'aiContext', 'homeModules', 'dailyQuote', 'aiLetter']
  const bad = (msg) => Object.assign(new Error(msg), { status: 400, code: 'INVALID_SETTINGS' })
  for (const k of Object.keys(body)) if (!allowed.includes(k)) throw bad(`不支持的设置项：${k}`)
  if ('theme' in body) { if (!['system', 'light', 'dark'].includes(body.theme)) throw bad('主题设置无效'); next.theme = body.theme }
  if ('weekStart' in body) { if (![0, 1].includes(body.weekStart)) throw bad('周起始日无效'); next.weekStart = body.weekStart }
  if ('quickCaptureKey' in body) next.quickCaptureKey = String(body.quickCaptureKey || '').slice(0, 40)
  if ('remindersEnabled' in body) next.remindersEnabled = body.remindersEnabled === true
  if ('aiContext' in body && body.aiContext && typeof body.aiContext === 'object') next.aiContext = { ...next.aiContext, ...body.aiContext }
  if ('homeModules' in body && Array.isArray(body.homeModules)) next.homeModules = body.homeModules
  if ('timezoneAuto' in body) { if (typeof body.timezoneAuto !== 'boolean') throw bad('时区模式无效'); next.timezoneAuto = body.timezoneAuto }
  if ('timezone' in body) { next.timezone = String(body.timezone || '').trim().slice(0, 80); next.timezoneAuto = next.timezone === '' }
  if (next.timezoneAuto) next.timezone = ''
  if (!next.timezoneAuto) {
    if (!next.timezone) next.timezone = resolveTimeZone('')
    if (!validTimeZone(next.timezone)) throw bad('无效的 IANA 时区，例如 Asia/Shanghai')
  }
  let dailyChanged = false
  if ('dailyQuote' in body) {
    if (!body.dailyQuote || typeof body.dailyQuote !== 'object') throw bad('每日一言设置无效')
    const d = body.dailyQuote
    const cur = quotes.dailySettings(db)
    for (const k of Object.keys(d)) if (!['enabled', 'topics', 'showAuthor', 'showSource', 'includeCustom', 'includeBuiltin', 'favoritesOnly'].includes(k)) throw bad(`不支持的每日一言设置项：${k}`)
    for (const k of ['enabled', 'showAuthor', 'showSource', 'includeCustom', 'includeBuiltin', 'favoritesOnly']) if (k in d && typeof d[k] !== 'boolean') throw bad(`每日一言设置 ${k} 必须是布尔值`)
    if ('topics' in d && (!Array.isArray(d.topics) || d.topics.some((t) => !quotes.TOPIC_LABEL[t]))) throw bad('每日一言主题包含未知分类')
    next.dailyQuote = { ...cur, ...d, topics: [...new Set((d.topics ?? cur.topics))] }
    dailyChanged = JSON.stringify(next.dailyQuote) !== JSON.stringify(cur)
  }
  let aiChanged = null
  if ('aiLetter' in body) {
    if (!body.aiLetter || typeof body.aiLetter !== 'object') throw bad('AI 寄语设置无效')
    const after = journal.normalizeAiLetterSettings(body.aiLetter)
    next.aiLetter = after
    aiChanged = { before: db.settings.aiLetter, after }
  }
  db.settings = next
  if (aiChanged) journal.onLetterSettingsChanged(db, aiChanged.before, aiChanged.after)
  if (dailyChanged) quotes.reconcileToday(db)
  return { ok: true, settings: db.settings, daily: quotes.getToday(db) }
}

function parsePattern(pattern) {
  const keys = []
  const re = new RegExp('^' + pattern.replace(/:[^/]+/g, (m) => { keys.push(m.slice(1)); return '([^/]+)' }) + '$')
  return { re, keys }
}

export function createHandler(ctx) {
  const routes = routeTable()
  return async function handler(req, res, peer) {
    try {
      const url = parse(req.url || '/', true)
      let pathname = url.pathname
      pathname = url.pathname.replace(/^\/personal-workbench/, '') || '/'
      // 健康检查（供隔离实例探活）
      if (req.method === 'GET' && pathname === '/api/health') return json(res, 200, { ok: true })
      let body = null
      for (const r of routes) {
        if (r.method !== req.method) continue
        const m = r.re.exec(pathname)
        if (!m) continue
        const store = ctx.workbench.store
        const db = store.read()
        const beforeJson = JSON.stringify(db)
        const restore = () => {
          try { const o = JSON.parse(beforeJson); for (const k of Object.keys(db)) delete db[k]; Object.assign(db, o) } catch { /* ignore */ }
        }
        try {
          if (req.method !== 'GET') body = await readBody(req)
          const params = {}
          r.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]) })
          const env = { ctx, db, body, params, query: url.query, res, req, peer }
          const result = await r.handler(env)
          // 仅当内存数据确有变化时才落盘（GET /quotes/today、/today 可能首次抽签/自动建记录）。
          // 写失败绝不能吞掉：回滚内存并返回 503，避免界面显示“已保存”而磁盘没有。
          let dirty = false
          try { dirty = JSON.stringify(db) !== beforeJson } catch { dirty = true }
          if (req.method !== 'GET' || dirty) {
            try { store.commit() } catch (err) { restore(); throw err }
          }
          // 处理器内部已响应（SSE 等）时不再写
          if (!res.headersSent) json(res, 200, result === undefined ? { ok: true } : result)
          return
        } catch (err) {
          try { if (JSON.stringify(db) !== beforeJson) restore() } catch { /* ignore */ }
          if (res.headersSent) { res.end(); return }
          const status = err.status || 500
          if (status >= 500) console.warn('[personal-workbench]', req.method, pathname, err?.message, err?.stack)
          json(res, status, { ok: false, error: err?.message || '服务器错误', status, ...(err.code ? { code: err.code } : {}) })
          return
        }
      }
      json(res, 404, { ok: false, error: '未找到接口', path: pathname })
    } catch (err) {
      console.error('[personal-workbench] outer error:', err?.message, err?.stack)
      if (!res.headersSent) { try { res.writeHead(500); res.end(JSON.stringify({ ok: false, error: err?.message || '服务器错误' })) } catch { /* ignore */ } }
    }
  }
}
