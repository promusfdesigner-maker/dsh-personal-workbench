// 个人工作台 · 创作中心：灵感 → 选题 → 策划与素材 → 大纲 → 写作 → 待发布 → 已发布 → 复盘
import { newId, nowIso } from './store.js'

export const TOPIC_STATUSES = ['planned', 'collecting', 'writing', 'to_publish', 'published']
export const TOPIC_STATUS_LABEL = {
  planned: '待策划', collecting: '素材收集', writing: '写作中', to_publish: '待发布', published: '已发布',
}

// ---------------------------------------------------------------------------
// 灵感
// ---------------------------------------------------------------------------

export function newInspiration(input = {}) {
  const now = nowIso()
  return {
    id: newId('insp'),
    kind: 'inspiration',
    title: String(input.title || '').trim(),
    content: String(input.content || '').trim(),
    myThoughts: String(input.myThoughts || ''),
    source: String(input.source || ''),
    sourceUrl: input.sourceUrl ?? null,
    tags: Array.isArray(input.tags) ? input.tags.map(String) : [],
    attachments: Array.isArray(input.attachments) ? input.attachments : [],
    quotes: Array.isArray(input.quotes) ? input.quotes : [],
    status: 'active', // active | incubating | converted | archived
    topicIds: [],
    materialIds: [],
    // 每日一言转入时的来源回链与快照（普通灵感为空，不强制存在）。独立编辑不修改这些字段。
    ...(input.origin ? { origin: input.origin } : {}),
    ...(input.quoteId ? { quoteId: input.quoteId } : {}),
    ...(input.sourceQuote ? { sourceQuote: input.sourceQuote } : {}),
    ...(Array.isArray(input.sourceReflections) ? { sourceReflections: input.sourceReflections } : {}),
    ...(input.idempotencyKey ? { idempotencyKey: input.idempotencyKey } : {}),
    ...(input.convertedAt ? { convertedAt: input.convertedAt } : {}),
    createdAt: now,
    updatedAt: now,
  }
}

export function createInspiration(db, input) {
  const i = newInspiration(input)
  db.inspirations.push(i)
  return i
}

export function getInspiration(db, id) { return db.inspirations.find((x) => x.id === id) || null }

export function updateInspiration(db, id, patch) {
  const i = getInspiration(db, id)
  if (!i) return { ok: false, error: '灵感不存在' }
  const top = ['title', 'content', 'myThoughts', 'source', 'sourceUrl', 'tags', 'attachments', 'quotes', 'status']
  for (const k of top) if (k in patch) i[k] = patch[k]
  if (patch.addTopicId) i.topicIds = [...new Set([...(i.topicIds || []), patch.addTopicId])]
  if (patch.addMaterialId) i.materialIds = [...new Set([...(i.materialIds || []), patch.addMaterialId])]
  i.updatedAt = nowIso()
  return { ok: true, inspiration: i }
}

// ---------------------------------------------------------------------------
// 素材
// ---------------------------------------------------------------------------

export function newMaterial(input = {}) {
  const now = nowIso()
  return {
    id: newId('mat'),
    kind: 'material',
    title: String(input.title || '').trim(),
    content: String(input.content || ''),
    kind: ['quote', 'my_view', 'ai_generated', 'external'].includes(input.kind) ? input.kind : 'external',
    source: String(input.source || ''),
    url: input.url ?? null,
    tags: Array.isArray(input.tags) ? input.tags.map(String) : [],
    topicIds: [],
    createdAt: now,
    updatedAt: now,
  }
}

export function createMaterial(db, input) {
  const m = newMaterial(input)
  db.materials.push(m)
  return m
}

export function getMaterial(db, id) { return db.materials.find((x) => x.id === id) || null }

export function updateMaterial(db, id, patch) {
  const m = getMaterial(db, id)
  if (!m) return { ok: false, error: '素材不存在' }
  const top = ['title', 'content', 'kind', 'source', 'url', 'tags', 'topicIds']
  for (const k of top) if (k in patch) m[k] = patch[k]
  m.updatedAt = nowIso()
  return { ok: true, material: m }
}

// ---------------------------------------------------------------------------
// 选题
// ---------------------------------------------------------------------------

export function newTopic(input = {}) {
  const now = nowIso()
  return {
    id: newId('topic'),
    kind: 'topic',
    title: String(input.title || '').trim(),
    direction: String(input.direction || ''),
    audience: String(input.audience || ''),
    painPoint: String(input.painPoint || ''),
    coreIdea: String(input.coreIdea || ''),
    platform: String(input.platform || ''),
    format: String(input.format || ''),
    status: TOPIC_STATUSES.includes(input.status) ? input.status : 'planned',
    plannedPublishAt: input.plannedPublishAt ?? null,
    inspirationIds: Array.isArray(input.inspirationIds) ? [...new Set(input.inspirationIds)] : [],
    materialIds: Array.isArray(input.materialIds) ? [...new Set(input.materialIds)] : [],
    articleId: input.articleId ?? null,
    published: null,
    createdAt: now,
    updatedAt: now,
  }
}

export function createTopic(db, input) {
  const t = newTopic(input)
  db.topics.push(t)
  // 双向链接
  for (const iid of t.inspirationIds) {
    const insp = getInspiration(db, iid)
    if (insp) insp.topicIds = [...new Set([...(insp.topicIds || []), t.id])]
  }
  return t
}

export function getTopic(db, id) { return db.topics.find((x) => x.id === id) || null }

export function updateTopic(db, id, patch) {
  const t = getTopic(db, id)
  if (!t) return { ok: false, error: '选题不存在' }
  const top = ['title', 'direction', 'audience', 'painPoint', 'coreIdea', 'platform', 'format', 'status', 'plannedPublishAt', 'materialIds', 'articleId', 'published']
  for (const k of top) if (k in patch) {
    if (k === 'materialIds') t.materialIds = [...new Set(patch.materialIds)]
    else t[k] = patch[k]
  }
  if (patch.inspirationIds) t.inspirationIds = [...new Set(patch.inspirationIds)]
  t.updatedAt = nowIso()
  return { ok: true, topic: t }
}

export function setTopicStatus(db, id, status) {
  if (!TOPIC_STATUSES.includes(status)) return { ok: false, error: '非法状态' }
  return updateTopic(db, id, { status })
}

export function moveTopic(db, id, status) { return setTopicStatus(db, id, status) }

export function markPublished(db, id, { platform, url, publishedAt }) {
  const t = getTopic(db, id)
  if (!t) return { ok: false, error: '选题不存在' }
  t.status = 'published'
  t.published = { platform: platform || t.platform, url: url ?? null, publishedAt: publishedAt ?? nowIso() }
  t.updatedAt = nowIso()
  return { ok: true, topic: t }
}

// ---------------------------------------------------------------------------
// 稿件 / 文章
// ---------------------------------------------------------------------------

export function newArticle(input = {}) {
  const now = nowIso()
  const content = String(input.content || '')
  return {
    id: newId('art'),
    kind: 'article',
    title: String(input.title || '').trim(),
    topicId: input.topicId ?? null,
    content,
    outline: Array.isArray(input.outline) ? input.outline : [],
    status: 'draft',
    format: String(input.format || 'markdown'),
    versions: [{ id: newId('ver'), name: '初稿', content, createdAt: now, note: '' }],
    sourceVersionId: null, // 派生稿件的来源版本
    derivedFromArticleId: input.derivedFromArticleId ?? null,
    published: null,
    createdAt: now,
    updatedAt: now,
  }
}

export function createArticle(db, input) {
  const a = newArticle(input)
  db.articles.push(a)
  if (a.topicId) {
    const t = getTopic(db, a.topicId)
    if (t) { t.articleId = a.id; t.status = 'writing' }
  }
  return a
}

export function getArticle(db, id) { return db.articles.find((x) => x.id === id) || null }

export function updateArticle(db, id, patch) {
  const a = getArticle(db, id)
  if (!a) return { ok: false, error: '稿件不存在' }
  const top = ['title', 'content', 'outline', 'status', 'format', 'topicId', 'published', 'sourceVersionId']
  for (const k of top) if (k in patch) a[k] = patch[k]
  a.updatedAt = nowIso()
  return { ok: true, article: a }
}

export function saveVersion(db, id, { name, note, content }) {
  const a = getArticle(db, id)
  if (!a) return { ok: false, error: '稿件不存在' }
  const ver = { id: newId('ver'), name: name || `版本 ${a.versions.length + 1}`, content: content ?? a.content, createdAt: nowIso(), note: note || '' }
  a.versions.push(ver)
  a.content = ver.content
  a.updatedAt = nowIso()
  return { ok: true, article: a, version: ver }
}

export function restoreVersion(db, id, versionId) {
  const a = getArticle(db, id)
  if (!a) return { ok: false, error: '稿件不存在' }
  const ver = a.versions.find((v) => v.id === versionId)
  if (!ver) return { ok: false, error: '版本不存在' }
  a.content = ver.content
  a.updatedAt = nowIso()
  return { ok: true, article: a }
}

export function wordCountOf(content) {
  const text = String(content || '').replace(/```[\s\S]*?```/g, '').replace(/[#>*_\-`\[\]()!|]/g, ' ')
  const zh = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const en = (text.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length
  return zh + en
}

export function readingMinutes(content) {
  const w = wordCountOf(content)
  return Math.max(1, Math.round(w / 400))
}

export function markArticlePublished(db, id, { platform, url, publishedAt }) {
  const a = getArticle(db, id)
  if (!a) return { ok: false, error: '稿件不存在' }
  a.status = 'published'
  a.published = { platform: platform ?? '', url: url ?? null, publishedAt: publishedAt ?? nowIso() }
  a.updatedAt = nowIso()
  if (a.topicId) {
    const t = getTopic(db, a.topicId)
    if (t) { t.status = 'to_publish'; t.articleId = a.id }
  }
  return { ok: true, article: a }
}
