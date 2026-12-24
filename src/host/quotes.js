// 个人工作台 · 每日一言（本地轮换、收藏、个人语录、历史、导入导出）
// 设计要点：日期只由工作台时区（缺省跟随系统）决定；所有状态在服务端持久化；同一句只入候选一次。
import { createHash } from 'node:crypto'
import { newId, nowIso, QUOTE_TOPICS, DEFAULT_DAILY_QUOTE, DEFAULT_AI_LETTER } from './store.js'
import { todayKey, addDays } from './time.js'
import { BUILTIN_QUOTES } from './quotes-builtin.js'

export { QUOTE_TOPICS }
export const TOPIC_LABEL = Object.fromEntries(QUOTE_TOPICS)
export const LOCAL_ENGINE = 'local'

const bad = (message, status = 400, extra = {}) => Object.assign(new Error(message), { status, ...extra })
const nowOf = (opts = {}) => (opts.now ? new Date(opts.now) : new Date())
const clean = (s, max = 4000) => String(s ?? '').replace(/\u0000/g, '').trim().slice(0, max)
const clone = (o) => JSON.parse(JSON.stringify(o))

export function dailySettings(db) {
  const base = DEFAULT_DAILY_QUOTE()
  const cur = db?.settings?.dailyQuote
  if (!cur || typeof cur !== 'object') return base
  return { ...base, ...cur, topics: Array.isArray(cur.topics) ? cur.topics.filter((t) => TOPIC_LABEL[t]) : [] }
}

export function ensureCollections(db) {
  for (const k of ['quotes', 'quoteMeta', 'quoteDaily', 'quoteDecks', 'quoteHistory', 'reflections', 'reflectionDrafts', 'aiLetters']) {
    if (!Array.isArray(db[k])) db[k] = []
  }
}

// ---------------------------------------------------------------------------
// 归一化与查重
// ---------------------------------------------------------------------------

/** 统一空白、全半角与标点后的小写文本，仅用于查重/检索，不替换展示原文。 */
export function normalizeForDedupe(text) {
  return String(text ?? '').normalize('NFKC').toLowerCase()
    .replace(/[\s\u200b-\u200d\u2060]+/gu, '')
    .replace(/[\p{P}\p{S}]/gu, '')
}

export function dedupeKey(text) {
  return createHash('sha1').update(normalizeForDedupe(text)).digest('hex')
}

function normTopics(topics) {
  const arr = Array.isArray(topics) ? topics : String(topics || '').split(/[,，\s]+/)
  return [...new Set(arr.map((t) => String(t).trim()).filter((t) => TOPIC_LABEL[t]))]
}

function builtinList() {
  return (Array.isArray(BUILTIN_QUOTES) ? BUILTIN_QUOTES : []).map((q) => ({
    ...clone(q),
    type: 'classic',
    author: q.author || '',
    work: q.work || '',
    section: q.section || '',
    text: String(q.text || '').trim(),
    topics: normTopics(q.topics),
  }))
}

function builtinByKey() {
  const map = new Map()
  for (const q of builtinList()) map.set(dedupeKey(q.text), q)
  return map
}

function customList(db) {
  return (db.quotes || []).map((q) => ({
    id: q.id,
    type: 'custom',
    text: q.text,
    author: q.author || '',
    work: q.work || '',
    section: '',
    signature: q.author ? `—— ${q.author}${q.work ? `《${String(q.work).replace(/^[《〈]|[》〉]$/g, '')}》` : ''}` : (q.work || ''),
    topics: normTopics(q.topics),
    enabled: q.enabled !== false,
    sourceUrl: q.sourceUrl || null,
    provenance: 'user',
    createdAt: q.createdAt,
    updatedAt: q.updatedAt,
  }))
}

function decorate(db, q) {
  const meta = (db.quoteMeta || []).find((m) => m.quoteId === q.id)
  const refs = (db.reflections || []).filter((r) => r.quoteId === q.id)
  const linked = new Set(refs.flatMap((r) => r.inspirationIds || []))
  for (const insp of db.inspirations || []) if ((insp.sourceReflections || []).some((s) => s.quoteId === q.id)) linked.add(insp.id)
  const history = (db.quoteHistory || []).filter((h) => h.quoteId === q.id)
  return {
    ...q,
    signature: q.signature || '',
    favorite: !!meta?.favorite,
    favoriteAt: meta?.favoriteAt || null,
    hidden: !!meta?.hidden,
    reflectionCount: refs.length,
    inspirationIds: [...linked],
    shownCount: history.length,
    lastShownAt: history.map((h) => h.shownAt).sort().pop() || null,
  }
}

/** 全部可见语录（内置 + 自定义，未隐藏）；自定义按创建时间靠后靠前均可。 */
export function allQuotes(db) {
  ensureCollections(db)
  const out = []
  for (const q of builtinList()) { const d = decorate(db, q); if (!d.hidden) out.push(d) }
  for (const q of customList(db)) out.push(decorate(db, q))
  return out
}

export function getQuote(db, id) {
  return allQuotes(db).find((q) => q.id === id) || null
}

/** 供历史/感悟使用的来源快照（不携带用户元数据）。 */
export function quoteSnapshot(q) {
  if (!q) return null
  return {
    quoteId: q.quoteId || q.id,
    id: q.quoteId || q.id,
    text: q.text || '',
    author: q.author || '',
    work: q.work || '',
    section: q.section || '',
    signature: q.signature || '',
    type: q.type || 'classic',
    topics: Array.isArray(q.topics) ? q.topics.slice() : [],
    sourceUrl: q.sourceUrl || null,
  }
}

function anyQuote(db, id) {
  return builtinList().find((q) => q.id === id) || customList(db).find((q) => q.id === id) || null
}

/** 取任意 quoteId 的快照：现存库优先（含已隐藏的内置），其次历史快照（自定义/已删除也仍可写感悟）。 */
export function resolveQuoteSnapshot(db, quoteId) {
  ensureCollections(db)
  const live = anyQuote(db, quoteId)
  if (live) return quoteSnapshot(live)
  const h = (db.quoteHistory || []).slice().reverse().find((x) => x.quoteId === quoteId)
  if (h) return quoteSnapshot(h.quote || h)
  const d = (db.quoteDaily || []).find((x) => x.quoteId === quoteId)
  if (d?.quote) return quoteSnapshot(d.quote)
  const r = (db.reflections || []).find((x) => x.quoteId === quoteId)
  if (r?.quote) return quoteSnapshot(r.quote)
  const c = (db.quotes || []).find((x) => x.id === quoteId)
  if (c) return quoteSnapshot(c)
  return null
}

// ---------------------------------------------------------------------------
// 候选与牌堆
// ---------------------------------------------------------------------------

export function eligibleQuotes(db, settingsOverride) {
  const s = settingsOverride || dailySettings(db)
  return allQuotes(db).filter((q) => {
    if (q.type === 'custom' && q.enabled === false) return false
    if (q.type === 'custom' && s.includeCustom === false) return false
    if (q.type === 'classic' && s.includeBuiltin === false) return false
    if (s.favoritesOnly && !q.favorite) return false
    if (s.topics.length && !q.topics.some((t) => s.topics.includes(t))) return false
    return true
  })
}

function shuffled(ids, rng) {
  const arr = ids.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t
  }
  return arr
}

function arrange(order, map, avoidId) {
  const prev0 = avoidId ? map.get(avoidId) : null
  let prevAuthor = prev0?.author || ''
  let prevTopic = prev0?.topics?.[0] || ''
  const pool = order.slice()
  const out = []
  while (pool.length) {
    let best = 0
    let bestScore = -1
    for (let i = 0; i < pool.length && i < 24; i++) {
      const q = map.get(pool[i])
      let score = 0
      if (q.author && prevAuthor && q.author !== prevAuthor) score += 2
      if (q.topics?.[0] && prevTopic && q.topics[0] !== prevTopic) score += 2
      if (score > bestScore) { bestScore = score; best = i; if (score === 4) break }
    }
    const [id] = pool.splice(best, 1)
    out.push(id)
    const q = map.get(id)
    prevAuthor = q.author || prevAuthor
    prevTopic = q.topics?.[0] || prevTopic
  }
  return out
}

function newDeck(candidates, rng, avoidId, round = 1) {
  const map = new Map(candidates.map((q) => [q.id, q]))
  const order = arrange(shuffled(candidates.map((q) => q.id), rng), map, avoidId)
  return { id: newId('deck'), poolSig: candidates.map((q) => q.id).join('|'), order, cursor: 0, round, lastId: avoidId || null, createdAt: nowIso() }
}

/** 从牌堆取下一句；手动换句会跳过当前句（候选>1 时）。 */
export function drawLocalQuote(db, { manual = false, rng = Math.random, avoidId = null } = {}) {
  ensureCollections(db)
  const candidates = eligibleQuotes(db)
  if (!candidates.length) return null
  const ids = candidates.map((q) => q.id)
  const sig = ids.join('|')
  let deck = (db.quoteDecks || []).find((d) => d.poolSig === sig && Array.isArray(d.order))
  if (!deck) {
    deck = newDeck(candidates, rng, avoidId)
    db.quoteDecks = [deck]
  } else {
    db.quoteDecks = [deck]
    deck.order = deck.order.filter((id) => ids.includes(id))
    // 候选池没变但牌堆丢失了个别 id 时补齐
    for (const id of ids) if (!deck.order.includes(id)) deck.order.push(id)
  }
  let guard = 0
  while (guard++ < 3) {
    if (deck.cursor >= deck.order.length) {
      deck = newDeck(candidates, rng, deck.lastId || avoidId, (deck.round || 1) + 1)
      db.quoteDecks = [deck]
    }
    if (!deck.order.length) break
    let id = deck.order[deck.cursor]
    if (ids.length > 1 && (id === avoidId || (manual && id === deck.lastId))) {
      // 跳过与刚展示的正文相同的项，不陷入重试
      const later = deck.order.findIndex((x, i) => i >= deck.cursor && x !== avoidId && (!manual || x !== deck.lastId))
      if (later >= 0) {
        const [moved] = deck.order.splice(later, 1)
        deck.order.splice(deck.cursor, 0, moved)
        id = moved
      } else {
        deck = newDeck(candidates, rng, avoidId, (deck.round || 1) + 1)
        db.quoteDecks = [deck]
        id = deck.order[0]
      }
    }
    deck.cursor += 1
    deck.lastId = id
    const q = candidates.find((x) => x.id === id)
    if (q) return q
  }
  return null
}

// ---------------------------------------------------------------------------
// 每日状态 / 历史
// ---------------------------------------------------------------------------

function pushHistory(db, { date, quote, engine, manual, ai }) {
  ensureCollections(db)
  const snap = quoteSnapshot(quote)
  const existing = db.quoteHistory.find((h) => h.date === date && (h.quoteId || '') === (snap?.quoteId || '') && h.engine === engine)
  if (existing) {
    existing.shownAt = nowIso()
    if (manual) existing.manual = true
    if (ai?.text) existing.aiText = ai.text
    return existing
  }
  const h = {
    id: newId('qh'), date, quoteId: snap?.quoteId || null, quote: snap,
    engine, manual: !!manual, shownAt: nowIso(), aiText: ai?.text || null, aiModel: ai?.model || null,
  }
  db.quoteHistory.push(h)
  if (db.quoteHistory.length > 500) db.quoteHistory.splice(0, db.quoteHistory.length - 500)
  return h
}

function setDaily(db, date, quote, { manual = false, engine = LOCAL_ENGINE } = {}) {
  const snap = quoteSnapshot(quote)
  const rec = {
    date, quoteId: quote.id, quote: snap, engine, manual: !!manual,
    shownAt: nowIso(),
  }
  db.quoteDaily = (db.quoteDaily || []).filter((d) => d.date !== date)
  db.quoteDaily.push(rec)
  // 只保留最近 90 天，避免无限增长；历史另有 quoteHistory
  if (db.quoteDaily.length > 90) db.quoteDaily.splice(0, db.quoteDaily.length - 90)
  pushHistory(db, { date, quote, engine, manual })
  return rec
}

export function letterFingerprintOf(raw) {
  const base = DEFAULT_AI_LETTER()
  const s = raw && typeof raw === 'object' ? raw : {}
  const src = s.sources && typeof s.sources === 'object' ? s.sources : {}
  const norm = { enabled: s.enabled === true, sources: { goals: src.goals === true, tasks: src.tasks === true, logs: src.logs === true, journal: src.journal === true }, rangeDays: Math.max(1, Math.min(30, Math.floor(Number(s.rangeDays) || base.rangeDays))) }
  return JSON.stringify(norm)
}

/** 与 journal.latestLetter 同一口径：只在开启、且当前授权指纹与生成时一致时展示缓存寄语。 */
function aiLetterView(db, date, quoteId = null) {
  const raw = db.settings?.aiLetter
  if (!raw || raw.enabled !== true) return null
  const fp = letterFingerprintOf(raw)
  const letter = (db.aiLetters || []).filter((l) => l.date === date && l.status === 'done' && l.text && l.settingsHash === fp && (!quoteId || l.quoteId === quoteId)).sort((a, b) => String(b.completedAt || '').localeCompare(String(a.completedAt || '')))[0]
  return letter ? { id: letter.id, date: letter.date, generationId: letter.generationId, text: letter.text, engine: 'ai', model: letter.model || null, status: 'done', createdAt: letter.createdAt, completedAt: letter.completedAt, sources: letter.sourcesUsed || [], counts: letter.sourceCounts || {} } : null
}

/** 读取当天展示；若尚未抽取则持久化一条；若偏好变化使当前条目不再符合条件则重新抽取。 */
export function getToday(db, opts = {}) {
  ensureCollections(db)
  const now = nowOf(opts)
  const date = opts.date || todayKey(db.settings.timezone, now)
  const s = dailySettings(db)
  if (!s.enabled) return { date, enabled: false, quote: null, aiLetter: null, settings: s, timezone: db.settings.timezone || '' }
  let rec = db.quoteDaily.find((d) => d.date === date)
  let changed = false
  if (rec) {
    const current = getQuote(db, rec.quoteId)
    const ok = current && eligibleQuotes(db, s).some((q) => q.id === current.id)
    if (!ok) {
      rec = null // 偏好变化：原句不再符合，重新抽取
    } else if (JSON.stringify(rec.quote) !== JSON.stringify(quoteSnapshot(current))) {
      rec.quote = quoteSnapshot(current)
      rec.updatedAt = nowIso()
      changed = true
    }
  }
  if (!rec) {
    const last = db.quoteHistory.filter((h) => h.engine === LOCAL_ENGINE).slice(-1)[0]
    const q = drawLocalQuote(db, { manual: false, rng: opts.rng || Math.random, avoidId: last?.quoteId || null })
    if (!q) return { date, enabled: true, quote: null, aiLetter: null, settings: s, timezone: db.settings.timezone || '', empty: true }
    rec = setDaily(db, date, q, { manual: false })
    changed = true
  }
  const live = getQuote(db, rec.quoteId)
  const letter = rec.manual ? null : aiLetterView(db, date, rec.quoteId)
  return {
    date, enabled: true, quote: live ? quoteSnapshot(live) : rec.quote, quoteDetail: live, manual: !!rec.manual,
    engine: letter ? 'ai' : LOCAL_ENGINE, aiLetter: letter, settings: s, timezone: db.settings.timezone || '', changed,
    round: { round: db.quoteDecks?.[0]?.round || 1, cursor: db.quoteDecks?.[0]?.cursor || 0, total: db.quoteDecks?.[0]?.order?.length || 0 },
  }
}

/** 手动换一句：立即切换并保存为当天结果，计入本轮已展示；不触发任何模型调用。 */
export function nextDaily(db, opts = {}) {
  ensureCollections(db)
  const now = nowOf(opts)
  const date = opts.date || todayKey(db.settings.timezone, now)
  const s = dailySettings(db)
  if (!s.enabled) throw bad('每日一言当前已关闭，请先在设置中开启。', 409)
  const candidates = eligibleQuotes(db, s)
  if (!candidates.length) throw bad('没有符合当前偏好的语录，请调整偏好或添加语录。', 409, { code: 'NO_CANDIDATES' })
  const current = db.quoteDaily.find((d) => d.date === date)
  const prevId = current && getQuote(db, current.quoteId) ? current.quoteId : (db.quoteHistory.slice(-1)[0]?.quoteId || null)
  let q = null
  if (candidates.length === 1) {
    q = candidates[0] // 仅一条候选时允许重复，不陷入重试
  } else {
    const last = db.quoteDecks?.[0]?.lastId || prevId
    q = drawLocalQuote(db, { manual: true, rng: opts.rng || Math.random, avoidId: last })
    if (q && q.id === prevId) {
      // 极端情况下仍与当前相同：再取一次（rng 可能注入固定值，不无限重试）
      const again = drawLocalQuote(db, { manual: true, rng: opts.rng || Math.random, avoidId: prevId })
      if (again) q = again
    }
  }
  if (!q) throw bad('当前没有可切换的语录。', 409, { code: 'NO_CANDIDATES' })
  setDaily(db, date, q, { manual: true })
  return getToday(db, { ...opts, now })
}

/** 偏好/语录变化后调用：保留仍符合条件者，否则重抽。 */
export function reconcileToday(db, opts = {}) {
  ensureCollections(db)
  const s = dailySettings(db)
  if (!s.enabled) return
  const date = opts.date || todayKey(db.settings.timezone, nowOf(opts))
  const rec = db.quoteDaily.find((d) => d.date === date)
  if (!rec) return
  const cur = getQuote(db, rec.quoteId)
  if (cur && eligibleQuotes(db, s).some((q) => q.id === cur.id)) return
  // 清除当日记录后重抽（保留旧感悟与历史）
  db.quoteDaily = db.quoteDaily.filter((d) => d.date !== date)
  getToday(db, { ...opts, date })
}

// ---------------------------------------------------------------------------
// 收藏 / 个人语录 CRUD
// ---------------------------------------------------------------------------

function metaFor(db, quoteId, create = false) {
  ensureCollections(db)
  let m = db.quoteMeta.find((x) => x.quoteId === quoteId)
  if (!m && create) { m = { quoteId, favorite: false, favoriteAt: null, hidden: false }; db.quoteMeta.push(m) }
  return m || null
}

export function setFavorite(db, quoteId, favorite, opts = {}) {
  const q = anyQuote(db, quoteId)
  if (!q) throw bad('语录不存在或已删除', 404)
  const m = metaFor(db, quoteId, true)
  const was = !!m.favorite
  m.favorite = favorite === undefined ? !m.favorite : !!favorite
  if (m.favorite) { if (!m.favoriteAt || !was) m.favoriteAt = nowIso() }
  else m.favoriteAt = null
  if (opts.now) m.favoriteAt = m.favorite ? new Date(opts.now).toISOString() : null
  reconcileToday(db, opts)
  return { ok: true, quoteId, favorite: m.favorite, favoriteAt: m.favoriteAt, quote: decorate(db, getQuote(db, quoteId) || q) }
}

export function createCustomQuote(db, input = {}, opts = {}) {
  ensureCollections(db)
  const text = clean(input.text, 500)
  if (!text) throw bad('语录正文不能为空。')
  const key = dedupeKey(text)
  if (!key) throw bad('语录正文需要包含文字。')
  const existing = allQuotes(db).find((q) => dedupeKey(q.text) === key)
  if (existing) throw bad(`语录已存在（${existing.type === 'classic' ? '内置语录' : '个人语录'}），未重复添加。`, 409, { code: 'DUPLICATE', existingId: existing.id })
  const now = nowIso()
  const q = {
    id: newId('q'), kind: 'quote', type: 'custom', text,
    author: clean(input.author, 80), work: clean(input.work ?? input.source, 120),
    topics: normTopics(input.topics), enabled: input.enabled !== false,
    sourceUrl: clean(input.sourceUrl, 500) || null,
    createdAt: now, updatedAt: now,
  }
  db.quotes.push(q)
  if (opts.now) { q.createdAt = new Date(opts.now).toISOString(); q.updatedAt = q.createdAt }
  if (q.enabled) reconcileToday(db, opts)
  return { ok: true, quote: decorate(db, customList(db).find((x) => x.id === q.id)) }
}

export function updateCustomQuote(db, id, patch = {}, opts = {}) {
  ensureCollections(db)
  const q = db.quotes.find((x) => x.id === id)
  if (!q) throw bad('个人语录不存在（内置语录不可改写，可收藏或隐藏）。', 404)
  if ('text' in patch) {
    const text = clean(patch.text, 500)
    if (!text || !dedupeKey(text)) throw bad('语录正文不能为空。')
    const dup = allQuotes(db).find((x) => x.id !== id && dedupeKey(x.text) === dedupeKey(text))
    if (dup) throw bad('已存在相同正文的语录。', 409, { code: 'DUPLICATE', existingId: dup.id })
    q.text = text
  }
  if ('author' in patch) q.author = clean(patch.author, 80)
  if ('work' in patch) q.work = clean(patch.work, 120)
  if ('source' in patch && !('work' in patch)) q.work = clean(patch.source, 120)
  if ('topics' in patch) q.topics = normTopics(patch.topics)
  if ('enabled' in patch) q.enabled = patch.enabled !== false
  q.updatedAt = nowIso()
  if (opts.now) q.updatedAt = new Date(opts.now).toISOString()
  reconcileToday(db, opts)
  return { ok: true, quote: decorate(db, customList(db).find((x) => x.id === id)) }
}

/** 删除：个人语录移入回收站（可恢复）；内置语录只隐藏（不改内置语料）。 */
export function deleteQuote(db, id) {
  ensureCollections(db)
  const custom = db.quotes.find((x) => x.id === id)
  if (custom) {
    const idx = db.quotes.findIndex((x) => x.id === id)
    db.quotes.splice(idx, 1)
    const rc = { recycleId: newId('rc'), kind: 'quotes', object: { ...custom }, deletedAt: nowIso() }
    db.recycle = Array.isArray(db.recycle) ? db.recycle : []
    db.recycle.push(rc)
    reconcileToday(db)
    return { ok: true, hidden: true, recycled: rc.recycleId, message: '个人语录已移入回收站；已写的感悟和灵感副本仍保留。' }
  }
  if (builtinList().some((q) => q.id === id)) {
    const m = metaFor(db, id, true)
    m.hidden = true
    reconcileToday(db)
    return { ok: true, hidden: true, message: '已隐藏这条内置语录；可通过重新导入或恢复数据找回。' }
  }
  throw bad('语录不存在', 404)
}

// ---------------------------------------------------------------------------
// 资料库检索 / 历史
// ---------------------------------------------------------------------------

export function listQuotes(db, query = {}) {
  ensureCollections(db)
  const s = dailySettings(db)
  const q = clean(query.q || '', 100).toLowerCase()
  let items = allQuotes(db)
  if (query.scope === 'favorite') items = items.filter((x) => x.favorite)
  else if (query.scope === 'custom') items = items.filter((x) => x.type === 'custom')
  else if (query.scope === 'history') {
    const ids = new Set((db.quoteHistory || []).map((h) => h.quoteId).filter(Boolean))
    items = items.filter((x) => ids.has(x.id))
  }
  if (query.favorite === '1' || query.favorite === 'true') items = items.filter((x) => x.favorite)
  if (query.custom === '1') items = items.filter((x) => x.type === 'custom')
  if (query.topic) items = items.filter((x) => x.topics.includes(query.topic))
  if (query.author) items = items.filter((x) => x.author.includes(query.author))
  if (query.hasReflection === '1') items = items.filter((x) => x.reflectionCount > 0)
  if (query.hasReflection === '0') items = items.filter((x) => x.reflectionCount === 0)
  if (query.converted === '1') items = items.filter((x) => x.inspirationIds.length > 0)
  if (query.enabled === '1') items = items.filter((x) => x.enabled !== false)
  if (query.date) {
    // 该自然日内展示过的语录
    const day = query.date
    const ids = new Set([...(db.quoteHistory || []).filter((h) => h.date === day).map((h) => h.quoteId), ...(db.quoteDaily || []).filter((d) => d.date === day).map((d) => d.quoteId)].filter(Boolean))
    items = items.filter((x) => ids.has(x.id))
  }
  if (q) {
    const nq = normalizeForDedupe(q)
    items = items.filter((x) => [x.text, x.author, x.work, x.section, ...(x.topics || []).map((t) => TOPIC_LABEL[t] || t)].some((v) => String(v || '').toLowerCase().includes(q) || (nq && normalizeForDedupe(v).includes(nq))))
  }
  if (query.sort === 'author') items.sort((a, b) => a.author.localeCompare(b.author, 'zh'))
  else if (query.sort === 'favorite') items.sort((a, b) => String(b.favoriteAt || '').localeCompare(String(a.favoriteAt || '')))
  else if (query.sort === 'recent') items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
  return {
    total: items.length,
    items,
    stats: {
      builtin: builtinList().length, custom: (db.quotes || []).length,
      favorites: allQuotes(db).filter((x) => x.favorite).length,
      eligible: eligibleQuotes(db, s).length,
      history: (db.quoteHistory || []).length,
    },
    overview: { enabled: s.enabled, topics: s.topics, favoritesOnly: s.favoritesOnly, includeCustom: s.includeCustom, includeBuiltin: s.includeBuiltin, hasCandidates: eligibleQuotes(db, s).length > 0 },
  }
}

export function historyList(db, query = {}) {
  ensureCollections(db)
  let items = (db.quoteHistory || []).slice().sort((a, b) => String(b.shownAt || '').localeCompare(String(a.shownAt || '')))
  if (query.date) items = items.filter((h) => h.date === query.date)
  if (query.q) {
    const q = clean(query.q).toLowerCase()
    items = items.filter((h) => [h.quote?.text, h.quote?.author, h.aiText, h.quoteId].some((v) => String(v || '').toLowerCase().includes(q)))
  }
  if (query.engine) items = items.filter((h) => h.engine === query.engine)
  return { total: items.length, items: items.slice(0, 300).map((h) => ({ ...h, favorite: h.quoteId ? !!getQuote(db, h.quoteId)?.favorite : false, exists: h.quoteId ? !!getQuote(db, h.quoteId) : false })) }
}

// ---------------------------------------------------------------------------
// JSON 导入导出（默认不含任何私人感悟）
// ---------------------------------------------------------------------------

function metaOfRecord(r) {
  return { author: clean(r.author, 80), work: clean(r.work ?? r.source, 120), topics: normTopics(r.topics) }
}

function sameMeta(a, b) {
  return (a.author || '') === (b.author || '') && (a.work || '') === (b.work || '') && JSON.stringify((a.topics || []).slice().sort()) === JSON.stringify((b.topics || []).slice().sort())
}

/** 仅分析，不修改数据。rows 可为语录数组或 {quotes:[...]}。 */
export function previewImport(db, payload) {
  ensureCollections(db)
  const rows = Array.isArray(payload) ? payload : (Array.isArray(payload?.quotes) ? payload.quotes : null)
  if (!rows) throw bad('导入文件应为 JSON 数组，或包含 quotes 数组的对象。')
  if (rows.length > 5000) throw bad('单次最多导入 5000 条语录。')
  const builtin = builtinByKey()
  const customByKey = new Map((db.quotes || []).map((q) => [dedupeKey(q.text), q]))
  const seenInFile = new Map()
  const customIds = new Set((db.quotes || []).map((q) => q.id))
  const result = { format: payload?.format || null, version: payload?.version || null, total: rows.length, add: [], duplicate: [], conflict: [], invalid: [], favoriteBuiltin: [] }
  rows.forEach((raw, index) => {
    const base = { index, row: index + 1 }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) { result.invalid.push({ ...base, reason: '不是对象，无法识别', input: raw ?? null }); return }
    const text = typeof raw.text === 'string' ? raw.text.replace(/\u0000/g, '').trim() : ''
    if (!text) { result.invalid.push({ ...base, reason: '缺少正文（text 不能为空）', input: raw }); return }
    if (text.length > 500) { result.invalid.push({ ...base, reason: `正文超过 500 字（实际 ${text.length} 字）`, input: raw }); return }
    const key = dedupeKey(text)
    if (!key) { result.invalid.push({ ...base, reason: '正文没有可识别文字（仅空白或标点）', input: raw }); return }
    const m = metaOfRecord(raw)
    const rowType = raw.type === 'classic' ? 'classic' : 'custom'
    // 收藏的内置语录导出：按内置 id 或归一化正文匹配，只恢复收藏，不复制进个人库
    if (rowType === 'classic') {
      const b = builtin.get(key) || null
      if (!b) { result.conflict.push({ ...base, text, reason: '标为内置语录，但本地内置库没有匹配项；为防冒充公版，未作为个人语录导入', input: raw }); return }
      if (!sameMeta(m, b)) { result.conflict.push({ ...base, text, existingId: b.id, reason: '与内置语录正文相同但署名/出处/分类不一致，保留内置原文，未覆盖', input: raw }); return }
      if (raw.favorite) result.favoriteBuiltin.push({ ...base, text, id: b.id, favorite: true })
      else result.duplicate.push({ ...base, text, existingId: b.id, existingType: 'classic', reason: '内置语录已存在' })
      return
    }
    if (seenInFile.has(key)) {
      const prev = seenInFile.get(key)
      if (!sameMeta(m, prev.meta)) result.conflict.push({ ...base, text, reason: `与文件第 ${prev.row} 行正文相同但署名/出处/分类不同`, input: raw })
      else result.duplicate.push({ ...base, text, reason: `与文件第 ${prev.row} 行重复（忽略空白与标点）`, duplicateOf: prev.row })
      return
    }
    seenInFile.set(key, { row: base.row, meta: m })
    const b = builtin.get(key)
    if (b) {
      const existing = decorate(db, b)
      if (!sameMeta(m, b)) result.conflict.push({ ...base, text, existingId: b.id, reason: '与内置语录正文相同但署名/出处/分类不同，保留内置原文，未写入个人库', input: raw })
      else result.duplicate.push({ ...base, text, existingId: b.id, existingType: 'classic', reason: '内置语录已存在（忽略空白与标点）' })
      if (existing.favorite) { /* 已内置 */ }
      return
    }
    const c = customByKey.get(key)
    if (c) {
      if (sameMeta(m, c)) result.duplicate.push({ ...base, text, existingId: c.id, existingType: 'custom', reason: '个人语录已存在（忽略空白与标点）' })
      else result.conflict.push({ ...base, text, existingId: c.id, reason: '与已有个人语录正文相同但署名/出处/分类不同，未覆盖', input: raw })
      return
    }
    if (raw.id && customIds.has(raw.id)) { result.conflict.push({ ...base, text, existingId: raw.id, reason: 'id 与已有个人语录冲突，未导入', input: raw }); return }
    if (typeof raw.enabled !== 'boolean' && raw.enabled !== undefined) { result.invalid.push({ ...base, reason: 'enabled 应为 true 或 false', input: raw }); return }
    if (raw.topics !== undefined && !Array.isArray(raw.topics)) { result.invalid.push({ ...base, reason: 'topics 应为分类 key 数组', input: raw }); return }
    const unknownTopics = (raw.topics || []).filter((t) => !TOPIC_LABEL[t])
    if (unknownTopics.length) { result.invalid.push({ ...base, reason: `未知分类：${unknownTopics.join('、')}`, input: raw }); return }
    result.add.push({ ...base, text, ...m, enabled: raw.enabled !== false, favorite: !!raw.favorite, input: raw })
  })
  result.summary = { total: result.total, add: result.add.length, duplicate: result.duplicate.length, conflict: result.conflict.length, invalid: result.invalid.length, favoriteBuiltin: result.favoriteBuiltin.length }
  // 预览中不发送庞大原始输入以外的数据；invalid/conflict 带原文供用户核对
  return result
}

export function confirmImport(db, payload, opts = {}) {
  ensureCollections(db)
  const p = previewImport(db, payload)
  const now = nowIso()
  const created = []
  for (const it of p.add) {
    const q = {
      id: newId('q'), kind: 'quote', type: 'custom', text: it.text, author: it.author, work: it.work,
      topics: it.topics, enabled: it.enabled, sourceUrl: clean(it.input.sourceUrl, 500) || null,
      createdAt: clean(it.input.createdAt, 40) || now, updatedAt: now,
    }
    db.quotes.push(q)
    created.push(q.id)
    if (it.favorite) { const m = metaFor(db, q.id, true); m.favorite = true; m.favoriteAt = now }
  }
  for (const fb of p.favoriteBuiltin) {
    const m = metaFor(db, fb.id, true); m.favorite = true; m.favoriteAt = m.favoriteAt || now
  }
  if (created.length || p.favoriteBuiltin.length) reconcileToday(db, opts)
  return { ok: true, imported: created.length, createdIds: created, favoriteBuiltinRestored: p.favoriteBuiltin.length, skipped: { duplicate: p.duplicate.length, conflict: p.conflict.length, invalid: p.invalid.length }, preview: p }
}

/** 语录库导出：只含语录与用户元数据（收藏、自定义），绝不包含感悟、草稿、灵感或日志。 */
export function exportQuotes(db) {
  ensureCollections(db)
  const items = []
  for (const q of customList(db)) {
    const d = decorate(db, q)
    items.push({ ...quoteSnapshot(d), id: d.id, type: 'custom', enabled: d.enabled, favorite: d.favorite, favoriteAt: d.favoriteAt, createdAt: d.createdAt, updatedAt: d.updatedAt })
  }
  for (const q of builtinList()) {
    const d = decorate(db, q)
    if (d.favorite) items.push({ id: d.id, type: 'classic', text: d.text, author: d.author, work: d.work, section: d.section, topics: d.topics, favorite: true, favoriteAt: d.favoriteAt })
  }
  return {
    format: 'pwb-quotes', version: 1, exportedAt: nowIso(), includesPrivateReflections: false,
    note: '仅含语录库与用户元数据（收藏、自定义语录）；不含个人感悟、草稿、灵感或工作日志。完整备份请使用全局备份。',
    quotes: items,
  }
}

/** 恢复回收站里的个人语录时调用，恢复收藏/感悟关联。 */
export function onQuoteRestored(db, id) { reconcileToday(db) ; return getQuote(db, id) }
