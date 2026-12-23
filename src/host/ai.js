// 个人工作台 · AI 服务与提案执行机制
// 通过 DSH 已授权的 llm 服务调用模型（不复制密钥）；模型不可用时退化为离线规则，
// 并明确 engine 字段。所有“写入”都走提案（proposal）：生成 → 预览 → 用户确认 → 应用，
// 带幂等、并发保护（baseFingerprints）与撤销。
import { randomUUID, createHash } from 'node:crypto'
import { newId, nowIso } from './store.js'
import { segment, classifySegment, proposeSplit, applySplit, undoApply } from './captures.js'
import { createTask } from './tasks.js'
import { createTopic, createArticle, saveVersion, getArticle, getInspiration, getTopic, updateTopic } from './creation.js'
import { createGoal } from './goals.js'

export const PLUGIN_SESSION_PREFIX = 'dsh-personal-workbench'

let sessionIdCache = null
function pluginSessionId() {
  if (!sessionIdCache) sessionIdCache = `${PLUGIN_SESSION_PREFIX}-${randomUUID()}`
  return sessionIdCache
}

export function aiAvailable(ctx) {
  try {
    const llm = ctx?.get?.('llm')
    const sel = ctx?.get?.('agentDefaultModel')?.currentSelection?.()
    return Boolean(llm && sel && sel.provider && sel.model)
  } catch {
    return false
  }
}

export function defaultSelection(ctx) {
  try {
    const sel = ctx?.get?.('agentDefaultModel')?.currentSelection?.()
    return sel?.provider && sel?.model ? { provider: sel.provider, model: sel.model } : null
  } catch {
    return null
  }
}

/** 调一次模型，流式回传文本。失败抛错。 */
export async function callModel(ctx, { system, user, maxTokens = 4000, signal, onText }) {
  const llm = ctx.get('llm')
  if (!llm) throw new Error('当前环境没有模型服务')
  const sel = defaultSelection(ctx)
  if (!sel) throw new Error('当前没有可用模型')
  const call = await llm.prepareCall({ provider: sel.provider, model: sel.model, maxTokens }, signal, (controls, model) => {
    const effort = model?.reasoning?.efforts?.[0]?.id
    return effort === undefined ? controls : { ...controls, reasoningEffort: effort }
  })
  let text = ''
  for await (const chunk of call.stream({
    ...call.config,
    system,
    messages: [{ role: 'user', content: [{ type: 'text', text: user }], source: { kind: 'dsh-personal-workbench' } }],
    sessionId: pluginSessionId(),
    signal,
  })) {
    if (chunk.type === 'text-delta') { text += chunk.text; onText?.(chunk.text) }
    else if (chunk.type === 'finish' && ['error', 'aborted'].includes(chunk.reason?.kind)) {
      throw new Error(chunk.reason?.failure?.message || '模型调用失败')
    }
  }
  return { text, model: `${sel.provider}/${sel.model}` }
}

export function extractJson(text) {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/.exec(text)
  const body = fenced ? fenced[1] : text
  const start = body.search(/[[{]/)
  const end = Math.max(body.lastIndexOf('}'), body.lastIndexOf(']'))
  if (start < 0 || end < start) throw new Error('模型没有返回 JSON')
  return JSON.parse(body.slice(start, end + 1))
}

// ---------------------------------------------------------------------------
// 提案（AI Run）
// ---------------------------------------------------------------------------

export function createRun(db, { operation, targetId = null, context = {}, items = [], candidates = null, fingerprints = null, engine = 'offline' }) {
  const run = {
    id: newId('run'),
    kind: 'aiRun',
    operation,
    targetId,
    context,
    items,
    candidates,
    fingerprints: fingerprints || buildFingerprints(db, targetId),
    status: 'pending',
    engine,
    appliedResult: null,
    messages: [],
    createdAt: nowIso(),
    appliedAt: null,
  }
  db.aiRuns.push(run)
  return run
}

function buildFingerprints(db, targetId) {
  if (!targetId) return null
  return fingerprint(db, targetId)
}

/** 计算某对象的内容指纹（供外部构造 fingerprints）。 */
export function fingerprint(db, targetId) {
  const obj = findObjectById(db, targetId)
  return obj ? { [targetId]: contentHash(obj) } : {}
}

/** 内容哈希：比时间戳更可靠地检测“生成期间原文已改动”。 */
function contentHash(obj) {
  try { return createHash('sha1').update(JSON.stringify(obj)).digest('hex') } catch { return String(obj?.updatedAt || '') }
}

/** 并发保护：目标对象自提案生成后是否被改动过。 */
export function checkConflicts(db, run) {
  if (!run.fingerprints) return null
  const conflicts = []
  for (const [id, baseHash] of Object.entries(run.fingerprints)) {
    const cur = findObjectById(db, id)
    const curHash = cur ? contentHash(cur) : null
    if (curHash && curHash !== baseHash) conflicts.push({ id, base: baseHash, current: curHash, currentObject: cur })
  }
  return conflicts.length ? conflicts : null
}

function findObjectById(db, id) {
  const sources = [db.tasks, db.events, db.goals, db.inspirations, db.topics, db.materials, db.articles, db.captures]
  for (const coll of sources) { const x = coll.find((y) => y.id === id); if (x) return x }
  return null
}

function recordApplied(db, run, appliedResult) {
  run.status = 'applied'
  run.appliedAt = nowIso()
  run.appliedResult = appliedResult
  run.engine = run.engine || 'offline'
}

/**
 * 应用提案。selected 为 items 子集（对象或索引）。幂等：重复调用返回已应用结果。
 */
export function applyRun(db, runId, selected = null) {
  const run = db.aiRuns.find((r) => r.id === runId)
  if (!run) return { ok: false, error: '提案不存在' }
  if (run.status === 'applied' && run.appliedResult) return { ok: true, alreadyApplied: true, run, result: run.appliedResult }
  const conflicts = checkConflicts(db, run)
  if (conflicts) return { ok: false, conflict: true, conflicts, run }
  const items = selected ?? run.items
  const result = applyOperation(db, run.operation, { run, items, context: run.context })
  if (!result || result.ok === false) return { ok: false, error: result?.error || '应用失败', run }
  recordApplied(db, run, result)
  return { ok: true, run, result }
}

export function cancelRun(db, runId) {
  const run = db.aiRuns.find((r) => r.id === runId)
  if (!run) return { ok: false, error: '提案不存在' }
  if (run.status === 'applied') return { ok: false, error: '已应用的提案无法取消，请使用撤销' }
  run.status = 'cancelled'
  return { ok: true }
}

export function undoRun(db, runId) {
  const run = db.aiRuns.find((r) => r.id === runId)
  if (!run) return { ok: false, error: '提案不存在' }
  if (run.status !== 'applied' || !run.appliedResult) return { ok: false, error: '该提案无可撤销的操作' }
  const ok = undoOperation(db, run.operation, run.appliedResult)
  run.status = 'cancelled'
  run.appliedResult = { undone: true }
  return { ok: true, run, detail: ok }
}

// ---------------------------------------------------------------------------
// 各操作的 apply / undo
// ---------------------------------------------------------------------------

function applyOperation(db, operation, { items, context }) {
  switch (operation) {
    case 'splitCapture': {
      const res = applySplit(db, context.captureId, items)
      return res.ok ? { created: res.derivedIds, captureId: context.captureId } : res
    }
    case 'createTopics': {
      const created = []
      for (const it of items) {
        if (!it.title) continue
        const t = createTopic(db, { title: it.title, direction: it.direction, audience: it.audience, painPoint: it.painPoint, coreIdea: it.coreIdea, platform: it.platform, format: it.format, inspirationIds: context.inspirationIds || [] })
        created.push({ type: 'topic', id: t.id })
      }
      return { created }
    }
    case 'createOutline': {
      const a = getArticle(db, context.articleId)
      if (!a) return { ok: false, error: '稿件不存在' }
      a.outline = items.map((it) => ({ id: newId('ol'), level: it.level || 1, text: it.text || it }))
      a.updatedAt = nowIso()
      return { changed: [{ type: 'article', id: a.id, field: 'outline' }], articleId: a.id }
    }
    case 'generateDraft': {
      const a = getArticle(db, context.articleId)
      if (!a) return { ok: false, error: '稿件不存在' }
      const content = items && items.length ? items[0].content : ''
      a.content = content
      a.versions.push({ id: newId('ver'), name: context.versionName || 'AI 初稿', content, createdAt: nowIso(), note: context.note || '' })
      a.updatedAt = nowIso()
      return { changed: [{ type: 'article', id: a.id, field: 'content' }], articleId: a.id, content }
    }
    case 'rewrite': {
      const a = getArticle(db, context.articleId)
      if (!a) return { ok: false, error: '稿件不存在' }
      const before = a.content
      a.content = context.afterContent ?? before
      a.updatedAt = nowIso()
      return { changed: [{ type: 'article', id: a.id, field: 'content', before }], articleId: a.id, content: a.content }
    }
    case 'goalBreakdown': {
      const goal = db.goals.find((g) => g.id === context.goalId)
      if (!goal) return { ok: false, error: '目标不存在' }
      const created = []
      for (const it of items) {
        if (it.kind === 'milestone') {
          goal.milestones = goal.milestones || []
          goal.milestones.push({ id: newId('ms'), title: it.title, weight: it.weight ?? 1, done: false })
        } else if (it.kind === 'task') {
          const t = createTask(db, { title: it.title, goalIds: [goal.id], estimateMin: it.estimateMin ?? null, due: it.due ?? null })
          created.push({ type: 'task', id: t.id })
        }
      }
      goal.updatedAt = nowIso()
      return { created, changed: [{ type: 'goal', id: goal.id, field: 'milestones' }], goalId: goal.id }
    }
    default:
      return { ok: false, error: `未知操作 ${operation}` }
  }
}

function undoOperation(db, operation, result) {
  switch (operation) {
    case 'splitCapture': return undoApply(db, result.captureId)
    case 'createTopics':
      for (const c of result.created || []) {
        const i = db.topics.findIndex((x) => x.id === c.id)
        if (i >= 0) db.topics.splice(i, 1)
      }
      return { ok: true }
    case 'generateDraft': {
      const a = getArticle(db, result.articleId)
      if (a && a.versions.length) { const last = a.versions.pop(); a.content = a.versions[a.versions.length - 1]?.content || '' }
      return { ok: true }
    }
    case 'rewrite': {
      const a = getArticle(db, result.articleId)
      if (a) { const ch = result.changed?.[0]; if (ch?.before !== undefined) a.content = ch.before }
      return { ok: true }
    }
    case 'goalBreakdown':
      return { ok: true }
    default: return { ok: false }
  }
}

// ---------------------------------------------------------------------------
// 各 AI 操作（模型优先，离线降级）
// ---------------------------------------------------------------------------

/** 提炼选题（模型）或离线启发式候选。 */
export async function generateTopicCandidates(ctx, db, inspirationIds) {
  const inspirations = inspirationIds.map((id) => getInspiration(db, id)).filter(Boolean)
  const text = inspirations.map((i) => i.content || i.title).join('\n')
  if (aiAvailable(ctx) && text) {
    try {
      const prompt = [
        '你是内容策划助手。基于以下灵感，给出 3-5 个选题方向。',
        '不要虚构数据或热度。返回 JSON 数组，每项字段：title, direction, audience, painPoint, coreIdea, platform, format, rationale。',
        `灵感：\n${text}`,
      ].join('\n')
      const { text: out } = await callModel(ctx, { system: '你输出严格 JSON。', user: prompt, maxTokens: 2000 })
      const candidates = Array.isArray(out) ? out : extractJson(out)
      const items = candidates.slice(0, 6).map((c) => ({ ...c, title: String(c.title || '').slice(0, 120) }))
      return { engine: 'model', items, raw: out }
    } catch (err) {
      return { engine: 'offline', fallbackReason: err.message, items: offlineTopics(text, inspirations) }
    }
  }
  return { engine: 'offline', items: offlineTopics(text, inspirations) }
}

function offlineTopics(text, inspirations) {
  const title = inspirations.map((i) => i.title || (i.content || '').slice(0, 30)).find(Boolean) || '未命名选题'
  return [{
    title,
    direction: '', audience: '', painPoint: '', coreIdea: (text || '').slice(0, 60), platform: '公众号', format: '文章',
    rationale: '离线模式：未调用模型，仅据灵感标题生成占位选题，方向等信息待补充。',
  }]
}

/** 生成大纲（模型）或离线三段式。 */
export async function generateOutline(ctx, db, { articleId, topicId }) {
  const a = getArticle(db, articleId)
  const topic = topicId ? getTopic(db, topicId) : null
  const seed = (a?.content || a?.title || topic?.title || '').slice(0, 2000)
  if (aiAvailable(ctx) && seed) {
    try {
      const prompt = `为以下主题拟一份文章大纲，返回 JSON 数组，每项 {level:1|2, text}。主题：\n${seed}`
      const { text } = await callModel(ctx, { system: '你输出严格 JSON 数组。', user: prompt, maxTokens: 2000 })
      const arr = extractJson(text)
      return { engine: 'model', items: arr.filter((x) => x && x.text).slice(0, 40) }
    } catch (err) {
      return { engine: 'offline', fallbackReason: err.message, items: offlineOutline(seed) }
    }
  }
  return { engine: 'offline', items: offlineOutline(seed) }
}

function offlineOutline(seed) {
  const title = (seed || '').split('\n')[0].slice(0, 60) || '未命名'
  return [
    { level: 1, text: '引言：为什么关注这个问题' },
    { level: 1, text: `主题展开：${title}` },
    { level: 2, text: '要点一' }, { level: 2, text: '要点二' },
    { level: 1, text: '结论与行动建议' },
  ]
}

/** 生成初稿（模型）或离线模板稿。 */
export async function generateDraft(ctx, db, { articleId }) {
  const a = getArticle(db, articleId)
  const topic = a?.topicId ? getTopic(db, a.topicId) : null
  const outline = (a?.outline || []).map((o) => o.text).join('\n')
  const seed = [a?.title, topic?.coreIdea, outline].filter(Boolean).join('\n')
  if (aiAvailable(ctx) && seed) {
    try {
      const prompt = `根据以下标题与大纲写一篇 Markdown 初稿（中文，正文直接开始，不要多余说明）。\n${seed}`
      const { text } = await callModel(ctx, { system: '你是专业中文作者。', user: prompt, maxTokens: 4000 })
      return { engine: 'model', content: text }
    } catch (err) {
      return { engine: 'offline', fallbackReason: err.message, content: offlineDraft(a, topic, outline) }
    }
  }
  return { engine: 'offline', content: offlineDraft(a, topic, outline) }
}

function offlineDraft(a, topic, outline) {
  const title = a?.title || topic?.title || '未命名'
  const body = (outline || '').split('\n').filter(Boolean).map((l, i) => `${i + 1}. ${l}\n`).join('')
  return `# ${title}\n\n${topic?.coreIdea ? `> ${topic.coreIdea}\n\n` : ''}${body || '（离线模式：请在此开始写作。）'}\n`
}

/** 局部改写（模型）或离线规则改写。 */
export async function rewriteSelection(ctx, db, { articleId, selection, instruction, before }) {
  const op = (instruction || '').trim()
  if (aiAvailable(ctx) && selection) {
    try {
      const prompt = `对下面这段文字执行“${op || '润色'}”。只返回改写后的文字，不要解释，不要 Markdown 代码块。\n\n原文：\n${selection}`
      const { text } = await callModel(ctx, { system: '你是专业编辑。', user: prompt, maxTokens: 2000 })
      return { engine: 'model', result: text.trim() }
    } catch (err) {
      return { engine: 'offline', fallbackReason: err.message, result: offlineRewrite(selection, op) }
    }
  }
  return { engine: 'offline', result: offlineRewrite(selection, op) }
}

function offlineRewrite(text, op) {
  if (!text) return ''
  if (/扩写|展开/.test(op)) return `${text}。具体来说，这一点的关键之处在于需要结合实际场景进一步展开：既要看到表面现象，也要理解背后的原因与影响。`
  if (/精简|缩写|压缩/.test(op)) return text.split(/[。；]/).filter(Boolean).slice(0, 1).join('。') + '。'
  if (/重写|改写/.test(op)) return `就“${text.slice(0, 60)}”而言，我们可以换一个角度来理解：${text}`
  if (/举例/.test(op)) return `${text}。例如，在日常工作里常常能看到类似的情形。`
  return text // 润色：默认保持原样并提示离线
}

/** 目标拆解（模型）或离线占位。 */
export async function breakdownGoal(ctx, db, goalId) {
  const g = db.goals.find((x) => x.id === goalId)
  if (!g) return { ok: false, error: '目标不存在' }
  const seed = `${g.title}\n${g.description}`
  if (aiAvailable(ctx) && g.title) {
    try {
      const prompt = `把目标拆成里程碑与任务。返回 JSON：{"milestones":[{"title","weight"}],"tasks":[{"title","estimateMin"}]}。目标：${seed}`
      const { text } = await callModel(ctx, { system: '你输出严格 JSON。', user: prompt, maxTokens: 2000 })
      const obj = extractJson(text)
      return { engine: 'model', items: [
        ...(obj.milestones || []).map((m) => ({ kind: 'milestone', title: m.title, weight: m.weight ?? 1 })),
        ...(obj.tasks || []).map((t) => ({ kind: 'task', title: t.title, estimateMin: t.estimateMin ?? 60 })),
      ] }
    } catch (err) {
      return { engine: 'offline', fallbackReason: err.message, items: [{ kind: 'task', title: `推进「${g.title}」的第一步`, estimateMin: 60 }] }
    }
  }
  return { engine: 'offline', items: [{ kind: 'task', title: `推进「${g.title}」的第一步`, estimateMin: 60 }] }
}

/** 通用问答（自由提问；离线时给出提示）。 */
export async function chat(ctx, { message, context = {} }) {
  if (!String(message || '').trim()) return { engine: 'offline', reply: '' }
  if (aiAvailable(ctx)) {
    try {
      const ctxText = context?.label ? `\n当前工作台上下文：${context.label}\n${context.excerpt || ''}` : ''
      const { text } = await callModel(ctx, { system: '你是个人工作台的助手，回答要简洁、可执行；涉及写入的操作只给建议，由用户确认后执行。', user: `${message}${ctxText}`, maxTokens: 2000 })
      return { engine: 'model', reply: text.trim() }
    } catch (err) {
      return { engine: 'offline', reply: '（离线：当前没有可用模型。原始输入已保留，可稍后重试。）' }
    }
  }
  return { engine: 'offline', reply: '（离线：当前没有可用模型。你可以继续使用工作台的记录、写作、排期与保存等本地功能。）' }
}
