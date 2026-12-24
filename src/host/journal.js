// 个人工作台 · 个人感悟、来源快照、转入灵感（幂等）、可选 AI 寄语与解读
// 隐私边界：AI 寄语只在用户显式开启后、只发送被授权的来源；私人日记字段单独授权；绝不默认读取感悟或日志。
import { newId, nowIso, DEFAULT_AI_LETTER } from './store.js'
import { todayKey, addDays, resolveTimeZone } from './time.js'
import { createInspiration, getInspiration, getTopic, getArticle } from './creation.js'
import { aiAvailable, defaultSelection, callModel } from './ai.js'
import { getToday, resolveQuoteSnapshot, quoteSnapshot, ensureCollections, letterFingerprintOf, getQuote } from './quotes.js'

const bad = (message, status = 400, extra = {}) => Object.assign(new Error(message), { status, ...extra })
const nowOf = (opts = {}) => (opts.now ? new Date(opts.now) : new Date())
const clean = (s, max = 4000) => String(s ?? '').replace(/\u0000/g, '').trim().slice(0, max)
const clone = (o) => JSON.parse(JSON.stringify(o))
const DEFAULT_LETTER_TIMEOUT_MS = 15000

export function ensureJournal(db) {
  ensureCollections(db)
  for (const k of ['reflections', 'reflectionDrafts', 'aiLetters', 'aiRuns', 'inspirations']) if (!Array.isArray(db[k])) db[k] = []
  return db
}

function dateOf(db, iso) {
  const d = new Date(iso)
  return Number.isNaN(d.getTime()) ? '' : todayKey(db.settings?.timezone, d)
}

// ---------------------------------------------------------------------------
// 草稿（自动保存；绑定 quoteId 与来源快照）
// ---------------------------------------------------------------------------

export function saveDraft(db, input = {}, opts = {}) {
  ensureJournal(db)
  const content = String(input.content ?? '').replace(/\u0000/g, '').slice(0, 20000)
  let draft = input.id ? db.reflectionDrafts.find((d) => d.id === input.id) : null
  if (input.id && !draft) throw bad('草稿不存在（可能已保存或清理），请重新打开编辑器。', 404, { code: 'DRAFT_NOT_FOUND' })
  const editingReflectionId = draft ? draft.editingReflectionId || null : (input.editingReflectionId || null)
  if (!draft) {
    const quoteId = clean(input.quoteId, 120)
    if (!quoteId) throw bad('草稿必须绑定来源语录（quoteId）。')
    // 新写感悟：同一句复用同一份草稿；编辑已有感悟：按被编辑的记录单独一份草稿，避免覆盖/串句
    draft = db.reflectionDrafts.find((d) => d.quoteId === quoteId && (d.editingReflectionId || null) === editingReflectionId)
    if (!draft) {
      if (editingReflectionId) {
        const target = db.reflections.find((r) => r.id === editingReflectionId)
        if (!target) throw bad('要编辑的感悟不存在或已删除。', 404)
      }
      const snap = resolveQuoteSnapshot(db, quoteId) || (input.quote ? sanitizeQuote(input.quote) : null)
      if (!snap) throw bad('找不到该语录的来源信息，暂不能保存草稿。', 404)
      const now = nowIso()
      draft = { id: newId('rfd'), quoteId, quote: snap, content: '', editingReflectionId, createdAt: now, updatedAt: now }
      db.reflectionDrafts.push(draft)
    }
  }
  if (!content.trim()) {
    // 空白不保留草稿（正式记录同样拒绝空白）
    db.reflectionDrafts = db.reflectionDrafts.filter((d) => d.id !== draft.id)
    return { ok: true, draft: null, empty: true }
  }
  draft.content = content
  draft.updatedAt = opts.now ? new Date(opts.now).toISOString() : nowIso()
  draft.clientUpdatedAt = input.clientUpdatedAt || draft.updatedAt
  return { ok: true, draft: clone(draft) }
}

export function getDraft(db, id) {
  ensureJournal(db)
  return db.reflectionDrafts.find((d) => d.id === id) || null
}

export function discardDraft(db, id) {
  ensureJournal(db)
  const before = db.reflectionDrafts.length
  db.reflectionDrafts = db.reflectionDrafts.filter((d) => d.id !== id)
  return { ok: true, removed: before !== db.reflectionDrafts.length }
}

export function listDrafts(db, quoteId) {
  ensureJournal(db)
  return db.reflectionDrafts.filter((d) => !quoteId || d.quoteId === quoteId).map(clone)
}

// ---------------------------------------------------------------------------
// 正式感悟（同一句可多条；编辑需明确 id；空白拒绝）
// ---------------------------------------------------------------------------

function sanitizeQuote(q) {
  if (!q || typeof q !== 'object') return null
  return {
    quoteId: clean(q.quoteId || q.id, 120), id: clean(q.quoteId || q.id, 120),
    text: clean(q.text, 2000), author: clean(q.author, 120), work: clean(q.work, 200),
    section: clean(q.section, 200), signature: clean(q.signature, 200), type: clean(q.type, 30) || 'classic',
    topics: Array.isArray(q.topics) ? q.topics.map((t) => clean(t, 40)).filter(Boolean) : [],
    sourceUrl: clean(q.sourceUrl, 500) || null,
  }
}

function snapshotFor(db, quoteId, clientQuote) {
  const live = resolveQuoteSnapshot(db, quoteId)
  if (live) return live
  const fallback = sanitizeQuote(clientQuote)
  if (fallback && fallback.quoteId === quoteId && fallback.text) return fallback
  return null
}

export function saveReflection(db, input = {}, opts = {}) {
  ensureJournal(db)
  const content = String(input.content ?? '').replace(/\u0000/g, '').trim()
  if (!content) throw bad('感悟内容不能为空。')
  if (content.length > 20000) throw bad('感悟内容过长（最多 20000 字）。')
  const now = opts.now ? new Date(opts.now).toISOString() : nowIso()
  // 明确编辑已有记录：只更新正文，不改来源绑定
  if (input.id || input.editingReflectionId) {
    const id = input.id || input.editingReflectionId
    const r = db.reflections.find((x) => x.id === id)
    if (!r) throw bad('感悟不存在或已删除，无法保存编辑。请返回新建感悟。', 404)
    r.content = content
    r.updatedAt = now
    r.revision = (r.revision || 1) + 1
    if (input.draftId) db.reflectionDrafts = db.reflectionDrafts.filter((d) => d.id !== input.draftId)
    return { ok: true, reflection: clone(r), created: false, updated: true }
  }
  const quoteId = clean(input.quoteId, 120)
  if (!quoteId) throw bad('缺少来源语录（quoteId）。')
  const clientKey = clean(input.clientKey, 160) || null
  if (clientKey) {
    const existing = db.reflections.find((r) => r.clientKey === clientKey)
    if (existing) {
      // 幂等：同一份草稿重复提交返回同一条，不重复创建
      if (input.draftId) db.reflectionDrafts = db.reflectionDrafts.filter((d) => d.id !== input.draftId)
      return { ok: true, reflection: clone(existing), created: false, replayed: true }
    }
  }
  const snap = snapshotFor(db, quoteId, input.quote)
  if (!snap) throw bad('找不到该语录的来源信息，感悟未保存。请重新打开这句话后再试。', 404)
  const r = {
    id: newId('rf'), kind: 'reflection', quoteId, quote: snap, content,
    clientKey, sourceDate: clean(input.sourceDate, 20) || todayKey(db.settings?.timezone, nowOf(opts)),
    inspirationIds: [], revision: 1, createdAt: now, updatedAt: now,
  }
  db.reflections.push(r)
  // 草稿转正：清掉本次写作草稿（或该句对应的新建草稿）
  if (input.draftId) db.reflectionDrafts = db.reflectionDrafts.filter((d) => d.id !== input.draftId)
  if (!input.draftId) db.reflectionDrafts = db.reflectionDrafts.filter((d) => !(d.quoteId === quoteId && !d.editingReflectionId))
  return { ok: true, reflection: clone(r), created: true }
}

export function updateReflection(db, id, patch = {}, opts = {}) {
  return saveReflection(db, { id, content: patch.content }, opts)
}

export function getReflection(db, id) {
  ensureJournal(db)
  return db.reflections.find((r) => r.id === id) || null
}

export function deleteReflection(db, id) {
  ensureJournal(db)
  const i = db.reflections.findIndex((r) => r.id === id)
  if (i < 0) throw bad('感悟不存在', 404)
  const [obj] = db.reflections.splice(i, 1)
  // 笔记编辑中的草稿一并清理；灵感里的来源快照不受影响
  db.reflectionDrafts = db.reflectionDrafts.filter((d) => d.editingReflectionId !== id)
  db.recycle = Array.isArray(db.recycle) ? db.recycle : []
  const rc = { recycleId: newId('rc'), kind: 'reflections', object: obj, deletedAt: nowIso() }
  db.recycle.push(rc)
  const linked = (db.inspirations || []).filter((ins) => (ins.sourceReflections || []).some((s) => s.id === id)).map((ins) => ({ id: ins.id, title: ins.title }))
  return { ok: true, recycleId: rc.recycleId, linked }
}

export function restoreReflection(db, recycleId) {
  ensureJournal(db)
  const idx = (db.recycle || []).findIndex((r) => r.recycleId === recycleId)
  if (idx < 0) throw bad('回收站记录不存在', 404)
  const rc = db.recycle[idx]
  if (rc.kind !== 'reflections') throw bad('该回收站记录不是感悟', 400)
  if (db.reflections.some((r) => r.id === rc.object.id)) throw bad('该感悟已存在，无需恢复', 409)
  db.reflections.push(clone(rc.object))
  db.recycle.splice(idx, 1)
  return { ok: true, reflection: clone(rc.object) }
}

export function listReflections(db, query = {}) {
  ensureJournal(db)
  let items = db.reflections.slice()
  if (query.quoteId) items = items.filter((r) => r.quoteId === query.quoteId)
  if (query.reflectionId) items = items.filter((r) => r.id === query.reflectionId)
  if (query.q) {
    const q = String(query.q).trim().toLowerCase()
    items = items.filter((r) => [r.content, r.quote?.text, r.quote?.author, r.quote?.work].some((v) => String(v || '').toLowerCase().includes(q)))
  }
  if (query.date) items = items.filter((r) => dateOf(db, r.createdAt) === query.date)
  if (query.from) items = items.filter((r) => dateOf(db, r.createdAt) >= query.from)
  if (query.to) items = items.filter((r) => dateOf(db, r.createdAt) <= query.to)
  if (query.converted === '1') items = items.filter((r) => (r.inspirationIds || []).length > 0)
  if (query.converted === '0') items = items.filter((r) => !(r.inspirationIds || []).length)
  items.sort((a, b) => String(query.sort === 'created' ? b.createdAt : b.updatedAt).localeCompare(String(query.sort === 'created' ? a.createdAt : a.updatedAt)))
  const mapped = items.map((r) => {
    const others = db.reflections.filter((x) => x.quoteId === r.quoteId && x.id !== r.id)
    return {
      ...clone(r),
      quoteExists: !!getQuote(db, r.quoteId),
      quoteFavorite: !!((db.quoteMeta || []).find((m) => m.quoteId === r.quoteId)?.favorite),
      quoteReflectionCount: others.length + 1,
      draft: db.reflectionDrafts.find((d) => d.editingReflectionId === r.id) || null,
      inspirations: (r.inspirationIds || []).map((id) => db.inspirations.find((i) => i.id === id)).filter(Boolean).map((i) => ({ id: i.id, title: i.title })),
    }
  })
  return { total: mapped.length, items: mapped }
}

/** 某句的完整详情：当前快照、收藏、同句全部感悟、草稿、展示历史与轮换状态。 */
export function quoteDetail(db, quoteId) {
  ensureJournal(db)
  const snap = resolveQuoteSnapshot(db, quoteId)
  if (!snap) throw bad('语录不存在', 404)
  const meta = (db.quoteMeta || []).find((m) => m.quoteId === quoteId) || {}
  const reflections = listReflections(db, { quoteId }).items
  const drafts = db.reflectionDrafts.filter((d) => d.quoteId === quoteId).map(clone)
  const history = (db.quoteHistory || []).filter((h) => h.quoteId === quoteId).slice().reverse()
  return { quote: snap, favorite: !!meta.favorite, hidden: !!meta.hidden, reflections, drafts, history, quoteExists: !!getQuote(db, quoteId) }
}

// ---------------------------------------------------------------------------
// 转入灵感：预览 / 确认（幂等、防重复，不自动同步）
// ---------------------------------------------------------------------------

const TOPIC_NAMES = { growth: '励志成长', wisdom: '人生智慧', philosophy: '哲学思考', psychology: '心理学', eastern: '东方智慧', history: '历史名言', literature: '文学经典', business: '创业与商业', efficiency: '时间与效率', healing: '温暖治愈' }

function defaultTitleFor(quote, reflections) {
  const first = reflections[0]?.content?.split(/\r?\n/).map((l) => l.trim()).find(Boolean)
  const text = clean(first || quote.text, 200)
  return text.length > 24 ? text.slice(0, 24) : text
}

function selectedReflections(db, quoteId, ids) {
  ensureJournal(db)
  const wanted = Array.isArray(ids) ? [...new Set(ids.map(String))] : []
  return wanted.map((id) => {
    const r = db.reflections.find((x) => x.id === id)
    if (!r) throw bad('选中的感悟不存在或已删除，请刷新后重新预览。', 404)
    return r
  })
}

export function previewInspiration(db, input = {}) {
  ensureJournal(db)
  const quoteId = clean(input.quoteId, 120)
  const snap = resolveQuoteSnapshot(db, quoteId)
  if (!snap) throw bad('找不到原句，无法转入灵感。', 404)
  const reflections = selectedReflections(db, quoteId, input.reflectionIds)
  // 是否已转过：必须与原句 + 同一组选中的感悟完全一致；只转过同句的其他感悟不应阻止新的组合。
  const vrefIds = reflections.map((r) => r.id).sort()
  const already = db.inspirations.some((i) => i.origin === 'daily-quote' && i.sourceQuote?.quoteId === quoteId && JSON.stringify((i.sourceReflections || []).map((s) => s.id).sort()) === JSON.stringify(vrefIds))
  const tags = snap.topics.map((t) => TOPIC_NAMES[t]).filter(Boolean)
  return {
    ok: true,
    quote: snap,
    reflections: reflections.map((r) => ({ id: r.id, content: r.content, createdAt: r.createdAt, updatedAt: r.updatedAt })),
    available: listReflections(db, { quoteId }).items.map((r) => ({ id: r.id, content: r.content, createdAt: r.createdAt, updatedAt: r.updatedAt, converted: (r.inspirationIds || []).length > 0 })),
    defaults: { title: defaultTitleFor(snap, reflections), content: reflections.map((r) => r.content).join('\n\n'), tags: [...new Set(tags)] },
    sourceSummary: snap.signature || snap.author || snap.work || (snap.type === 'custom' ? '个人语录' : ''),
    alreadyConverted: already,
  }
}

export function createInspirationFromQuote(db, input = {}, opts = {}) {
  ensureJournal(db)
  const key = clean(input.idempotencyKey, 160)
  if (!key) throw bad('缺少幂等键（idempotencyKey），无法确认转入。', 400)
  const quoteId = clean(input.quoteId, 120)
  // 1) 同一幂等键永远返回同一条灵感
  const already = db.inspirations.find((i) => i.idempotencyKey === key)
  if (already) return { ok: true, created: false, alreadyExists: true, inspiration: already, inspirationId: already.id }
  const snapRaw = resolveQuoteSnapshot(db, quoteId)
  if (!snapRaw) throw bad('找不到原句的来源信息，无法转入灵感。', 404)
  const snap = quoteSnapshot(snapRaw)
  const reflections = selectedReflections(db, quoteId, input.reflectionIds)
  const title = clean(input.title, 200) || defaultTitleFor(snap, reflections)
  if (!title) throw bad('标题不能为空。')
  const reflIds = reflections.map((r) => r.id).sort()
  // 2) 同一组内容已转过 → 让用户选择「打开已有灵感」或明确另建一条
  const duplicate = db.inspirations.find((i) => i.origin === 'daily-quote' && i.sourceQuote?.quoteId === quoteId && JSON.stringify((i.sourceReflections || []).map((s) => s.id).sort()) === JSON.stringify(reflIds))
  if (duplicate && input.allowDuplicate !== true) {
    return { ok: false, code: 'ALREADY_CONVERTED', error: '这组内容已经转入过灵感池。', existing: { id: duplicate.id, title: duplicate.title, createdAt: duplicate.createdAt } }
  }
  const content = input.content !== undefined ? String(input.content ?? '').replace(/\u0000/g, '').trim().slice(0, 30000) : reflections.map((r) => r.content).join('\n\n')
  const thoughtLines = reflections.map((r) => `「${r.content}」\n—— 记录于 ${dateOf(db, r.createdAt) || r.createdAt.slice(0, 10)}`)
  const myThoughts = thoughtLines.join('\n\n')
  const tags = Array.isArray(input.tags) ? [...new Set(input.tags.map((t) => clean(t, 40)).filter(Boolean))].slice(0, 20) : snap.topics.map((t) => TOPIC_NAMES[t]).filter(Boolean)
  const sourceUrl = clean(input.sourceUrl ?? snap.sourceUrl, 500) || null
  const created = createInspiration(db, {
    title, content, myThoughts,
    source: `每日一言 · ${snap.signature || snap.author || snap.work || '个人语录'}`,
    sourceUrl, tags, quotes: [], attachments: [],
  })
  // 来源快照与本人思考分开：后续源记录被改/删，这里仍是转入当时的原文
  created.origin = 'daily-quote'
  created.quoteId = snap.quoteId
  created.sourceQuote = { ...clone(snap), type: snap.type || 'classic', capturedAt: nowIso() }
  created.sourceReflections = reflections.map((r) => ({ ...clone(r), quoteId: r.quoteId, snapshotAt: nowIso() }))
  created.idempotencyKey = key
  created.convertedAt = nowIso()
  // 双向回链：感悟 → 已转入的灵感
  for (const r of reflections) r.inspirationIds = [...new Set([...(r.inspirationIds || []), created.id])]
  return { ok: true, created: true, inspiration: created, inspirationId: created.id }
}

/** 灵感的来源面板：原句快照、引用时的感悟原文与当前版本对比（只读比较）。 */
export function inspirationOrigin(db, id) {
  ensureJournal(db)
  const insp = getInspiration(db, id)
  if (!insp) throw bad('灵感不存在', 404)
  const sq = insp.sourceQuote || null
  const refs = (insp.sourceReflections || []).map((s) => {
    const live = db.reflections.find((r) => r.id === s.id) || null
    let status = 'same'
    if (!live) status = 'deleted'
    else if (live.content !== s.content) status = 'changed'
    return { id: s.id, quoteId: s.quoteId, snapshotText: s.content, currentText: live?.content ?? null, status, createdAt: s.createdAt, updatedAt: s.updatedAt, liveUpdatedAt: live?.updatedAt || null, recycled: !live && (db.recycle || []).some((rc) => rc.kind === 'reflections' && rc.object?.id === s.id) }
  })
  ensureCollections(db)
  const liveRaw = insp.quoteId ? anySourceQuote(db, insp.quoteId) : null
  const liveQuote = liveRaw ? { id: liveRaw.quoteId || liveRaw.id, text: liveRaw.text || '', author: liveRaw.author || '', work: liveRaw.work || '' } : null
  return {
    ok: true, inspirationId: id, origin: insp.origin || null,
    sourceQuote: sq ? quoteSnapshot(sq) : null,
    reflections: refs,
    changed: refs.some((r) => r.status !== 'same'),
    liveQuote,
    quoteStatus: sq ? (liveQuote ? (liveQuote.text === sq.text ? 'same' : 'changed') : 'snapshot-only') : 'none',
  }
}

function anySourceQuote(db, id) {
  const visible = db.quotes?.find((q) => q.id === id)
  if (visible) return visible
  // 内置（含收藏/隐藏）通过快照解析；已删除的个人语录只能来自历史/感悟快照
  return db.quotes?.some((q) => q.id === id) ? null : resolveQuoteSnapshot(db, id)
}

/** 显式将当前感悟内容应用到灵感来源快照（只作用于用户勾选的感悟；灵感正文已是独立内容，仅在其中原文尚未改动时更新）。 */
export function applyOriginUpdates(db, id, { reflectionIds = [] } = {}) {
  ensureJournal(db)
  const insp = getInspiration(db, id)
  if (!insp) throw bad('灵感不存在', 404)
  const wanted = new Set(reflectionIds.map(String))
  const applied = []
  for (const s of insp.sourceReflections || []) {
    if (!wanted.has(s.id)) continue
    const live = db.reflections.find((r) => r.id === s.id)
    if (!live) continue
    if (live.content === s.content) continue
    const oldLine = `「${s.content}」`
    const newLine = `「${live.content}」`
    if (typeof insp.myThoughts === 'string' && insp.myThoughts.includes(oldLine)) insp.myThoughts = insp.myThoughts.replace(oldLine, () => newLine)
    const oldContent = s.content
    if (insp.content === oldContent || insp.content === (insp.sourceReflections || []).map((x) => x.content).join('\n\n')) {
      insp.content = live.content
    }
    s.content = live.content
    s.updatedAt = live.updatedAt
    s.snapshotAt = nowIso()
    applied.push(s.id)
  }
  if (applied.length) insp.updatedAt = nowIso()
  return { ok: true, applied, origin: inspirationOrigin(db, id) }
}

// ---------------------------------------------------------------------------
// 可选 AI 寄语
// ---------------------------------------------------------------------------

export function normalizeAiLetterSettings(raw) {
  const base = DEFAULT_AI_LETTER()
  const s = raw && typeof raw === 'object' ? raw : {}
  const src = s.sources && typeof s.sources === 'object' ? s.sources : {}
  const days = Math.max(1, Math.min(30, Math.floor(Number(s.rangeDays) || base.rangeDays)))
  return {
    enabled: s.enabled === true,
    sources: { goals: src.goals === true, tasks: src.tasks === true, logs: src.logs === true, journal: src.journal === true },
    rangeDays: days,
  }
}

function letterFingerprint(s) {
  return letterFingerprintOf(s)
}

function hasAnySource(s) { return s.sources.goals || s.sources.tasks || s.sources.logs || s.sources.journal }

/** 只按已授权来源组装事实；私人日记（感受/卡点/洞察/反思字段）仅在 sources.journal 为 true 时进入。 */
export function buildLetterContext(db, rawSettings, date) {
  const s = normalizeAiLetterSettings(rawSettings)
  const from = addDays(date, -(s.rangeDays - 1))
  const inRange = (d) => !!d && d >= from && d <= date
  const facts = {}
  const counts = {}
  const clipped = (v, n = 160) => String(v ?? '').trim().slice(0, n)
  if (s.sources.goals) {
    const goalsList = (db.goals || []).filter((g) => g.status !== 'archived' && g.status !== 'abandoned').slice(0, 8).map((g) => ({
      title: clipped(g.title, 70), status: g.status || '', targetDate: g.targetDate || null,
      progress: g.progress != null ? g.progress : (typeof g.progress === 'number' ? g.progress : undefined),
      milestones: (g.milestones || []).slice(0, 6).map((m) => ({ title: clipped(m.title, 60), done: !!m.done })),
    }))
    // progress 可能由 goals.computeProgress 提供；不在这里猜测，保留原始值
    facts.goals = goalsList
    counts.goals = goalsList.length
  }
  if (s.sources.tasks) {
    const allTasks = db.tasks || []
    const relevant = allTasks.filter((t) => (t.completedAt && inRange(dateOf(db, t.completedAt))) || inRange(t.dueDate || t.due || t.plannedDate) || (t.status !== 'done' && t.status !== 'archived' && t.status !== 'cancelled')).slice(0, 14)
    const tasksList = relevant.map((t) => ({ title: clipped(t.title, 70), status: t.status || '', due: t.dueDate || t.due || null, done: t.status === 'done' }))
    facts.tasks = tasksList
    counts.tasks = tasksList.length
  }
  const logs = (db.logs || []).filter((l) => inRange(l.date)).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, Math.min(s.rangeDays, 14))
  if (s.sources.logs) {
    const work = logs.map((l) => ({ date: l.date, done: clipped(l.summary, 240), tomorrow: clipped(l.tomorrow, 200) })).filter((l) => l.done || l.tomorrow)
    if (work.length) facts.workLogs = work
    counts.logs = work.length
  }
  if (s.sources.journal) {
    const diary = logs.map((l) => ({ date: l.date, feelings: clipped(l.feelings, 200), problems: clipped(l.problems, 200), insights: clipped(l.insights, 200), reflection: clipped(l.reflection, 200) })).filter((l) => Object.keys(l).some((k) => k !== 'date' && l[k]))
    if (diary.length) facts.privateJournal = diary
    counts.journal = diary.length
  }
  const labels = []
  if (s.sources.goals) labels.push('近期目标')
  if (s.sources.tasks) labels.push('任务进展')
  if (s.sources.logs) labels.push('工作复盘（完成事项与明日计划）')
  if (s.sources.journal) labels.push('私人日记（感受、卡点、洞察、反思）')
  return { from, to: date, facts, counts, labels, authorized: labels.slice() }
}

const inflight = new WeakMap()
function inflightFor(db) {
  let m = inflight.get(db)
  if (!m) { m = new Map(); inflight.set(db, m) }
  return m
}

function letterView(rec) {
  if (!rec) return null
  return { id: rec.id, date: rec.date, quoteId: rec.quoteId || null, generationId: rec.generationId, text: rec.text || '', engine: 'ai', model: rec.model || null, status: rec.status, createdAt: rec.createdAt, startedAt: rec.startedAt, completedAt: rec.completedAt || null, sources: rec.sourcesUsed || [], counts: rec.sourceCounts || {} }
}

export function latestLetter(db, date, quoteId = null) {
  ensureJournal(db)
  const s = normalizeAiLetterSettings(db.settings?.aiLetter)
  if (!s.enabled) return null
  const fp = letterFingerprint(s)
  const rec = (db.aiLetters || []).filter((l) => l.date === date && l.status === 'done' && l.text && l.settingsHash === fp && (!quoteId || l.quoteId === quoteId)).sort((a, b) => String(b.completedAt || '').localeCompare(String(a.completedAt || '')))[0]
  return rec ? letterView(rec) : null
}

function revokeRecord(db, rec, reason = 'revoked') {
  if (!rec) return
  rec.status = reason
  rec.text = null
  rec.revokedAt = nowIso()
}

/** 撤回：按日期撤回已展示/生成中的寄语；关闭开关同样使未来及迟到的响应失效。 */
export function revokeLetters(db, { date, id, reason = 'revoked' } = {}) {
  ensureJournal(db)
  let n = 0
  for (const rec of db.aiLetters) {
    if (id && rec.id !== id) continue
    if (!id && date && rec.date !== date) continue
    if (rec.status === 'done' || rec.status === 'pending') { revokeRecord(db, rec, reason); n++ }
  }
  return { ok: true, revoked: n }
}

/** 设置变更时清理缓存/停止生成：关闭 → 撤回所有未完成和已缓存寄语；来源变化 → 旧缓存失效（保留已读展示直到用户刷新）。 */
export function onLetterSettingsChanged(db, beforeRaw, afterRaw) {
  ensureJournal(db)
  const before = normalizeAiLetterSettings(beforeRaw)
  const after = normalizeAiLetterSettings(afterRaw)
  if (!after.enabled) { revokeLetters(db, { reason: 'disabled' }); return { revoked: true, reason: 'disabled' } }
  if (!hasAnySource(after)) { revokeLetters(db, { reason: 'no-source' }); return { revoked: true, reason: 'no-source' } }
  if (letterFingerprint(before) !== letterFingerprint(after)) {
    // 授权来源或范围变化：旧生成的文本不属于当前授权范围，撤回且不再展示；迟到的响应也因指纹不符被丢弃
    revokeLetters(db, { reason: 'settings-changed' })
    return { revoked: true, reason: 'settings-changed' }
  }
  return { revoked: false }
}

/**
 * 生成或读取当天 AI 寄语。返回 {ok,status:'done'|'pending'|'failed',letter,cached,code}
 * - 关闭/未授权任何来源 → 不调用模型
 * - 同一天同授权已有完成缓存 → 直接返回，不调用
 * - 当天手动换过本地语录 → 不生成、不覆盖
 * - 同一天正在生成 → 复用同一请求（不重复调用模型）
 * - 超时/失败 → 返回失败，界面回退本地；迟到响应即使返回也会被丢弃
 */
export async function generateLetter(db, ctx, opts = {}) {
  ensureJournal(db)
  const s = normalizeAiLetterSettings(db.settings?.aiLetter)
  if (!s.enabled) return { ok: false, status: 'disabled', code: 'DISABLED', error: 'AI 寄语未开启。' }
  if (!hasAnySource(s)) return { ok: false, status: 'disabled', code: 'NO_SOURCE', error: '尚未授权任何来源，不会生成寄语。' }
  const now = opts.now ? new Date(opts.now) : new Date()
  const date = opts.date || todayKey(db.settings?.timezone, now)
  const day = getToday(db, { now: opts.now, date, rng: opts.rng })
  if (day.manual) return { ok: false, status: 'manual', code: 'MANUAL', error: '今天已手动换过语录，不会自动生成寄语。' }
  if (!day.quote) return { ok: false, status: 'empty', code: 'NO_CANDIDATES', error: '今天没有本地候选语录。' }
  const fp = letterFingerprint(s)
  const cached = latestLetter(db, date, day.quote.quoteId || day.quote.id)
  if (cached && cached.status === 'done') return { ok: true, status: 'done', cached: true, letter: cached, text: cached.text }
  const timeoutMs = Math.max(1, Math.min(60000, Number(opts.timeoutMs) || DEFAULT_LETTER_TIMEOUT_MS))
  const map = inflightFor(db)
  const pending = (db.aiLetters || []).filter((l) => l.date === date && l.status === 'pending' && l.quoteId === (day.quote.quoteId || day.quote.id)).sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0))[0]
  if (pending && pending.settingsHash === fp && Date.now() - (pending.startedAt || 0) < timeoutMs + 5000) {
    const p = map.get(pending.id)
    if (p) return p
    return { ok: true, status: 'pending', pending: true, letter: null }
  }
  // 旧 pending（超时遗留/授权已变）标记过期，不再展示
  for (const l of db.aiLetters) if (l.date === date && l.status === 'pending') revokeRecord(db, l, 'superseded')
  if (!aiAvailable(ctx)) {
    return { ok: false, status: 'failed', code: 'UNAVAILABLE', engine: 'offline', error: '当前没有可用模型，已保留今天的本地语录。', fallbackLocal: true }
  }
  if (opts.beforeStart) await opts.beforeStart()
  // 生成前再次核对：等待期间可能已手动换句/关闭授权/被撤回
  if (!aiAvailable(ctx) || day.manual) return { ok: false, status: 'manual', code: 'MANUAL', error: '已切换到本地语录。', fallbackLocal: true }
  const context = buildLetterContext(db, s, date)
  const sel = defaultSelection(ctx) || {}
  const rec = {
    id: newId('ail'), kind: 'aiLetter', date, generationId: opts.generationId || newId('gen'), status: 'pending', text: null,
    settingsHash: fp, quoteId: day.quote.quoteId || day.quote.id, sourcesUsed: context.labels, sourceCounts: context.counts,
    model: sel.provider && sel.model ? `${sel.provider}/${sel.model}` : null, createdAt: nowIso(), startedAt: Date.now(), completedAt: null,
  }
  db.aiLetters.push(rec)
  // 仅保留最近 60 条寄语记录
  if (db.aiLetters.length > 60) db.aiLetters.splice(0, db.aiLetters.length - 60)

  const p = (async () => {
    let timer = null
    let timedOut = false
    let controller = null
    try {
      controller = typeof AbortController !== 'undefined' ? new AbortController() : null
      const timeoutPromise = new Promise((resolve) => { timer = setTimeout(() => { timedOut = true; try { controller?.abort?.() } catch { /* ignore */ } resolve({ __timeout: true }) }, timeoutMs) })
      const system = [
        '你是个人工作台里温和克制的寄语助手。请写一句今天可以轻轻践行的中文寄语。',
        '只依据给定事实；不得虚构经历、数据、关系或心理诊断，不评判人格，不制造焦虑，不命令。信息不足时使用尊重不确定的表达。',
        '不要提及“我看到了你的数据”或泄露隐私原文。输出 1–2 句，40–90 个汉字，直接给正文，不要标题、引号、Markdown。',
      ].join('')
      const user = [
        `日期：${date}（${resolveTimeZone(db.settings?.timezone)}）。`,
        `以下是用户明确授权、时间范围 ${context.from} 至 ${context.to} 的本地事实摘要（未授权来源没有包含在内）：`,
        JSON.stringify(context.facts),
        '请结合以上事实写今天的寄语；若某来源为空，不要猜测。',
      ].join('\n')
      const call = callModel(ctx, { system, user, maxTokens: 260, signal: controller?.signal, onText: (delta) => { rec.streamedText = String(rec.streamedText || '') + delta } })
      const out = await Promise.race([call, timeoutPromise])
      if (timer) clearTimeout(timer)
      if (timedOut || out?.__timeout) throw Object.assign(new Error('timeout'), { code: 'TIMEOUT' })
      const text = clean(out?.text, 500).replace(/^[\s「」“”"']+|[\s「」“”"']+$/g, '')
      if (!text) throw Object.assign(new Error('empty'), { code: 'EMPTY' })
      // 迟到/授权变更守卫：只有仍是当前待处理记录、授权未变、当天未手动换句时才写入
      const current = db.aiLetters.find((l) => l.id === rec.id)
      const curSettings = normalizeAiLetterSettings(db.settings?.aiLetter)
      const curDay = db.quoteDaily?.find((d) => d.date === date)
      const valid = current && current.status === 'pending' && current.generationId === rec.generationId && curSettings.enabled && letterFingerprint(curSettings) === fp && curDay && !curDay.manual && curDay.quoteId === rec.quoteId
      if (!valid) { if (current && current.status === 'pending') revokeRecord(db, current, 'superseded'); return { ok: false, status: 'stale', code: 'STALE', error: '寄语已过期或被撤回，未展示。', fallbackLocal: true } }
      current.text = text
      current.status = 'done'
      current.model = out?.model || rec.model
      current.completedAt = nowIso()
      current.streamedText = null
      // 记入展示历史（AI 寄语与本地语录区分），按同一日期+引擎去重
      const hq = day.quote
      const existing = (db.quoteHistory || []).find((h) => h.date === date && h.engine === 'ai')
      if (existing) { existing.aiText = text; existing.aiModel = current.model; existing.shownAt = nowIso() }
      else db.quoteHistory.push({ id: newId('qh'), date, quoteId: hq.quoteId || hq.id, quote: quoteSnapshot(hq), engine: 'ai', manual: false, shownAt: nowIso(), aiText: text, aiModel: current.model })
      return { ok: true, status: 'done', cached: false, letter: letterView(current), text }
    } catch (err) {
      if (timer) clearTimeout(timer)
      const code = err?.code || (timedOut ? 'TIMEOUT' : 'FAILED')
      const current = db.aiLetters.find((l) => l.id === rec.id)
      if (current && current.status === 'pending') {
        current.status = 'failed'
        current.error = code === 'TIMEOUT' ? '寄语生成超时，已保留本地语录。' : (err?.message || '寄语生成失败')
        current.streamedText = null
        current.failedAt = nowIso()
      }
      return { ok: false, status: current?.status === 'revoked' ? 'revoked' : 'failed', code, engine: 'offline', error: code === 'TIMEOUT' ? '寄语生成超时，已保留本地语录。' : '寄语暂时不可用，已保留本地语录。', fallbackLocal: true }
    } finally {
      map.delete(rec.id)
    }
  })()
  map.set(rec.id, p)
  return p
}

/** 查看当天寄语状态（不调用模型）：供第二窗口轮询/同步。 */
export function letterStatus(db, date) {
  ensureJournal(db)
  const s = normalizeAiLetterSettings(db.settings?.aiLetter)
  const dayQuoteId = db.quoteDaily?.find((d) => d.date === date)?.quoteId || null
  let rec = (db.aiLetters || []).filter((l) => l.date === date).sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))[0] || null
  // 寄语绑定当日原句：手动换句后，旧句的寄语不应显示在当前句旁，也不能被恢复到新句上。
  if (dayQuoteId && rec && rec.quoteId !== dayQuoteId) rec = null
  return { configured: s.enabled, hasSources: hasAnySource(s), status: rec?.status || 'idle', letter: rec ? letterView(rec) : null }
}

/** 手动切回 AI 寄语（不重新请求模型）：清除当天的手动标记，若存在完成缓存则恢复展示。 */
export function restoreLetter(db, date) {
  ensureJournal(db)
  const rec = db.quoteDaily.find((d) => d.date === date)
  const letter = rec ? latestLetter(db, date, rec.quoteId) : null
  if (!rec || !letter) throw bad('当前语录没有可恢复的 AI 寄语。', 404)
  rec.manual = false
  rec.engine = 'ai'
  rec.updatedAt = nowIso()
  return { ok: true, letter }
}

// ---------------------------------------------------------------------------
// AI 解读（只发送预览中明确选中的条目；不写入数据库，不读其他日志）
// ---------------------------------------------------------------------------

export function buildInterpretationContext(db, input = {}) {
  ensureJournal(db)
  const snap = resolveQuoteSnapshot(db, clean(input.quoteId, 120))
  if (!snap) throw bad('找不到要解读的原句。', 404)
  const reflections = selectedReflections(db, snap.quoteId, input.reflectionIds || [])
  const materials = []
  for (const id of Array.isArray(input.materialIds) ? [...new Set(input.materialIds.map(String))] : []) {
    const m = (db.materials || []).find((x) => x.id === id) || (db.libraryItems || []).find((x) => x.id === id)
    if (!m) throw bad('选中的材料不存在，请刷新后重试。', 404)
    materials.push({ id: m.id, title: clean(m.title, 120), excerpt: clean(m.content, 1800) })
  }
  return { quote: quoteSnapshot(snap), reflections: reflections.map((r) => ({ id: r.id, text: r.content, createdAt: r.createdAt })), materials }
}

export async function interpretQuote(db, ctx, input = {}) {
  const c = buildInterpretationContext(db, input)
  if (!aiAvailable(ctx)) return { ok: false, engine: 'offline', code: 'UNAVAILABLE', error: '当前没有可用模型，未发送任何内容。你仍可继续本地记录。' }
  const system = '你是严谨而温和的阅读伙伴。请分开说明：1）原意与出处背景（无法核实处明确说不确定，不编造）；2）可从哲学或心理学角度讨论的视角（是分析视角，不是事实或诊断）；3）给普通读者的一个小问题。用中文 Markdown 小标题。不得虚构作者生平或数据。'
  const user = [
    '请解读下面这条语录。只使用「语录」与用户明确选入的「个人感悟」「其他材料」；不要推测用户的日记、健康、身份等未提供的信息。',
    `## 语录\n${c.quote.text}\n${c.quote.signature || ''}${c.quote.section ? `\n出处：${c.quote.section}` : ''}`,
    c.quote.sourceUrl ? `来源链接：${c.quote.sourceUrl}` : '',
    c.reflections.length ? `## 用户选入的个人感悟（真实经历，不是引文）\n${c.reflections.map((r) => `- ${r.text}（记录于 ${r.createdAt.slice(0, 10)}）`).join('\n')}` : '',
    c.materials.length ? `## 用户选入的其他材料\n${c.materials.map((m) => `### ${m.title}\n${m.excerpt}`).join('\n')}` : '',
  ].filter(Boolean).join('\n\n')
  try {
    const out = await callModel(ctx, { system, user, maxTokens: 1400, signal: input.signal })
    const text = String(out?.text || '').trim()
    if (!text) return { ok: false, engine: 'offline', code: 'EMPTY', error: '模型没有返回内容，未写入任何记录。' }
    return { ok: true, engine: 'model', text, model: out?.model || null, sent: c, createdAt: nowIso() }
  } catch (err) {
    return { ok: false, engine: 'offline', code: 'FAILED', error: `AI 解读暂不可用：${err?.message || '调用失败'}。原始记录未受影响。` }
  }
}

/** 生成选题/大纲/初稿时额外携带来源快照（仅用户已在灵感/稿件中保存的内容），供提案保留回链。 */
export function runSourceContext(db, inspirationIds = []) {
  const out = []
  for (const id of inspirationIds) {
    const i = getInspiration(db, id)
    if (!i) continue
    out.push({ inspirationId: i.id, title: i.title, sourceQuote: i.sourceQuote || null, sourceReflections: (i.sourceReflections || []).map((s) => ({ id: s.id, content: s.content, createdAt: s.createdAt })), myThoughts: i.myThoughts || '' })
  }
  return out
}

export { getTopic, getArticle }
