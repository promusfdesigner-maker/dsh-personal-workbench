// 个人工作台 · 收集箱与快速记录（拆分、双向链接、幂等）
import { newId, nowIso } from './store.js'
import { parseRelativeTime } from './time.js'
import { createTask, createEvent } from './tasks.js'
import { createInspiration, createMaterial } from './creation.js'

export function newCapture(input = {}) {
  const now = nowIso()
  return {
    id: newId('cap'),
    kind: 'capture',
    text: String(input.text || '').trim(),
    link: input.link ?? null,
    attachments: Array.isArray(input.attachments) ? input.attachments : [],
    source: String(input.source || 'manual'),
    status: 'unprocessed', // unprocessed | processed | archived
    derivedIds: [],
    suggestions: null,
    needsConfirm: false,
    createdAt: now,
    updatedAt: now,
  }
}

export function createCapture(db, input) {
  const c = newCapture(input)
  db.captures.push(c)
  return c
}

export function getCapture(db, id) { return db.captures.find((x) => x.id === id) || null }

export function updateCapture(db, id, patch) {
  const c = getCapture(db, id)
  if (!c) return { ok: false, error: '记录不存在' }
  const top = ['text', 'link', 'attachments', 'source', 'status', 'derivedIds', 'needsConfirm']
  for (const k of top) if (k in patch) c[k] = patch[k]
  c.updatedAt = nowIso()
  return { ok: true, capture: c }
}

// ---------------------------------------------------------------------------
// 拆分（规则版离线解析；AI 版见 ai.js）
// ---------------------------------------------------------------------------

const INSPIRATION_RE = /(写(篇|一[篇条]?)?(文章|稿|推文|文案|选题))|灵感|想法|创意|点子|选题方向|文章主题/

/** 把一段文字拆成若干段落（逗号、句号、分号、换行等）。 */
export function segment(text) {
  return String(text || '')
    .split(/[，。；、！？\n,;!?]+/)
    .map((s) => s.trim())
    .filter(Boolean)
}

/** 单段分类：'event' | 'inspiration' | 'task' */
export function classifySegment(seg, opts = {}) {
  const t = parseRelativeTime(seg, opts)
  const hasTime = Boolean(t && (t.time || t.dateKey))
  if (INSPIRATION_RE.test(seg)) return { type: 'inspiration', time: t }
  if (hasTime) return { type: 'event', time: t }
  return { type: 'task', time: null }
}

/** 规则版拆分建议（不落库，仅返回候选）。 */
export function proposeSplit(db, capture) {
  const segs = segment(capture.text)
  const items = []
  const base = capture.text
  for (const seg of segs) {
    const { type, time } = classifySegment(seg, { tz: db.settings.timezone })
    if (type === 'event') {
      const title = (time?.remainder || seg).trim() || seg
      items.push({
        type: 'event',
        title,
        startDate: time?.dateKey || null,
        startTime: time?.allDay ? null : (time?.time || null),
        allDay: time?.allDay ?? false,
        needsConfirm: time?.needsConfirm ?? true,
        sourceText: seg,
      })
    } else if (type === 'inspiration') {
      items.push({ type: 'inspiration', content: seg, title: seg.slice(0, 40), sourceText: seg })
    } else {
      items.push({ type: 'task', title: seg, sourceText: seg })
    }
  }
  return { captureId: capture.id, items, needsConfirm: items.some((i) => i.needsConfirm) }
}

/**
 * 应用拆分建议：按用户确认的项创建对象并双向链接；幂等（重试不重复创建）。
 * selected 为 items 的子集（按 index 或对象匹配）。
 */
export function applySplit(db, captureId, selectedItems) {
  const capture = getCapture(db, captureId)
  if (!capture) return { ok: false, error: '记录不存在' }
  if (capture.status === 'processed' && capture.derivedIds?.length) {
    return { ok: true, alreadyApplied: true, capture, derivedIds: capture.derivedIds }
  }
  const created = []
  for (const item of selectedItems || []) {
    const link = (obj) => { obj.captureIds = [...new Set([...(obj.captureIds || []), captureId])] }
    if (item.type === 'task') {
      const t = createTask(db, { title: item.title || item.sourceText })
      link(t); created.push({ type: 'task', id: t.id })
    } else if (item.type === 'event') {
      if (!item.startDate) continue // 无日期不创建日程，交由待确认
      const e = createEvent(db, { title: item.title, startDate: item.startDate, startTime: item.startTime, allDay: item.allDay })
      link(e); created.push({ type: 'event', id: e.id })
    } else if (item.type === 'inspiration') {
      const i = createInspiration(db, { content: item.content || item.title, title: item.title })
      link(i); created.push({ type: 'inspiration', id: i.id })
    } else if (item.type === 'material') {
      const m = createMaterial(db, { content: item.content, title: item.title })
      link(m); created.push({ type: 'material', id: m.id })
    }
  }
  capture.status = 'processed'
  capture.derivedIds = created
  capture.updatedAt = nowIso()
  return { ok: true, capture, derivedIds: created }
}

export function undoApply(db, captureId) {
  const capture = getCapture(db, captureId)
  if (!capture) return { ok: false, error: '记录不存在' }
  const ids = capture.derivedIds || []
  for (const ref of ids) {
    const map = { task: db.tasks, event: db.events, inspiration: db.inspirations, material: db.materials }
    const coll = map[ref.type]
    if (!coll) continue
    const idx = coll.findIndex((x) => x.id === ref.id)
    if (idx >= 0) coll.splice(idx, 1)
  }
  capture.status = 'unprocessed'
  capture.derivedIds = []
  capture.updatedAt = nowIso()
  return { ok: true }
}

/** 疑似重复项检测：对候选标题做全库标题/内容相似度。 */
export function findDuplicates(db, text, threshold = 0.7) {
  const out = []
  const norm = normalize(text)
  if (!norm) return out
  const scan = (coll, kind) => {
    for (const x of coll) {
      const cand = normalize(x.title ?? x.content ?? x.text ?? '')
      if (cand && (cand === norm || jaccard(norm, cand) >= threshold)) out.push({ kind, id: x.id, title: x.title || x.content || x.text })
    }
  }
  scan(db.tasks, 'task'); scan(db.events, 'event'); scan(db.inspirations, 'inspiration'); scan(db.materials, 'material'); scan(db.captures, 'capture')
  return out
}

function normalize(s) {
  return String(s || '').toLowerCase().replace(/[\s\p{P}]/gu, '')
}

function jaccard(a, b) {
  const sa = new Set(a); const sb = new Set(b)
  let inter = 0
  for (const c of sa) if (sb.has(c)) inter++
  const union = sa.size + sb.size - inter
  return union ? inter / union : 0
}

/** 建议标签：按关键词简单命中。 */
export function suggestTags(text) {
  const tags = []
  const map = [
    ['AI', /ai|人工智能|模型|大模型|llm/i], ['出海', /出海|跨境|海外/i], ['写作', /写作|文章|文案|选题/i],
    ['阅读', /读书|阅读|笔记/i], ['健康', /跑步|健身|运动|睡眠/i], ['理财', /理财|投资|钱|基金/i],
    ['产品', /产品|副业|创业|项目/i], ['效率', /效率|时间管理|习惯/i],
  ]
  for (const [tag, re] of map) if (re.test(text)) tags.push(tag)
  return tags
}

export function listCaptures(db, filter = 'unprocessed') {
  if (filter === 'all') return db.captures.slice()
  return db.captures.filter((c) => c.status === filter)
}
