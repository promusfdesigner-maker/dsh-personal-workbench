// 个人工作台 · 全局关键词搜索（覆盖所有模块与 AI 记录；实时计算，删除即同步移除）
import { similarity } from './phase2.js'

const FIELD_MAP = [
  { coll: 'tasks', kind: 'task', title: 'title', body: 'notes', statusOf: (x) => x.status, tags: (x) => x.tags, date: (x) => x.due || x.updatedAt },
  { coll: 'events', kind: 'event', title: 'title', body: 'notes', statusOf: () => null, tags: (x) => x.tags, date: (x) => x.startDate },
  { coll: 'goals', kind: 'goal', title: 'title', body: 'description', statusOf: (x) => x.status, tags: () => [], date: (x) => x.due || x.updatedAt },
  { coll: 'inspirations', kind: 'inspiration', title: 'title', body: 'content', statusOf: (x) => x.status, tags: (x) => x.tags, date: (x) => x.updatedAt },
  { coll: 'topics', kind: 'topic', title: 'title', body: 'coreIdea', statusOf: (x) => x.status, tags: () => [], date: (x) => x.plannedPublishAt || x.updatedAt },
  { coll: 'materials', kind: 'material', title: 'title', body: 'content', statusOf: () => null, tags: (x) => x.tags, date: (x) => x.updatedAt },
  { coll: 'articles', kind: 'article', title: 'title', body: 'content', statusOf: (x) => x.status, tags: () => [], date: (x) => x.updatedAt },
  { coll: 'captures', kind: 'capture', title: 'text', body: 'text', statusOf: (x) => x.status, tags: () => [], date: (x) => x.updatedAt },
  { coll: 'logs', kind: 'log', title: 'summary', body: 'reflection', statusOf: () => null, tags: () => [], date: (x) => x.date },
  { coll: 'platformPosts', kind: 'platformPost', title: 'title', body: 'content', statusOf: (x) => x.status, tags: () => [], date: (x) => x.plannedPublishAt || x.updatedAt },
  { coll: 'commands', kind: 'command', title: 'name', body: 'prompt', statusOf: () => null, tags: () => [], date: (x) => x.updatedAt },
  { coll: 'labs', kind: 'lab', title: 'title', body: 'idea', statusOf: (x) => x.status, tags: () => [], date: (x) => x.updatedAt },
  { coll: 'decisions', kind: 'decision', title: 'title', body: 'background', statusOf: () => null, tags: () => [], date: (x) => x.reviewDate || x.updatedAt },
  { coll: 'incubations', kind: 'incubation', title: 'title', body: 'content', statusOf: (x) => x.status, tags: () => [], date: (x) => x.updatedAt },
  { coll: 'libraryItems', kind: 'library', title: 'title', body: 'content', statusOf: () => null, tags: (x) => x.tags, date: (x) => x.updatedAt },
  { coll: 'styles', kind: 'style', title: 'name', body: 'description', statusOf: () => null, tags: () => [], date: (x) => x.updatedAt },
]

export function searchAll(db, query, opts = {}) {
  const q = String(query || '').trim().toLowerCase()
  if (!q) return []
  const results = []
  for (const def of FIELD_MAP) {
    const coll = db[def.coll]
    if (!Array.isArray(coll)) continue
    for (const x of coll) {
      const title = String(x[def.title] || '')
      const body = String(x[def.body] || '')
      const hay = (title + '\n' + body).toLowerCase()
      let match = false
      let excerpt = ''
      if (hay.includes(q)) {
        match = true
        const i = hay.indexOf(q)
        excerpt = (title + ' ' + body).slice(Math.max(0, i - 30), i + 90)
      } else if (opts.fuzzy) {
        const score = Math.max(similarity(q, title), similarity(q, body))
        if (score >= (opts.threshold ?? 0.35)) { match = true; excerpt = body.slice(0, 90); }
      }
      if (!match) continue
      if (opts.status && def.statusOf(x) !== opts.status) continue
      if (opts.tag && !(def.tags(x) || []).includes(opts.tag)) continue
      if (opts.from && x[def.date] && x[def.date] < opts.from) continue
      if (opts.to && x[def.date] && x[def.date] > opts.to) continue
      results.push({
        kind: def.kind, id: x.id, title: title.slice(0, 140), excerpt: excerpt.slice(0, 200),
        status: def.statusOf(x), tags: def.tags(x), date: x[def.date] || x.updatedAt,
      })
    }
  }
  // AI 记录也纳入检索
  for (const r of db.aiRuns || []) {
    const context = JSON.stringify(r.context || {})
    const cands = JSON.stringify(r.candidates || '')
    if (context.toLowerCase().includes(q) || cands.toLowerCase().includes(q)) {
      results.push({ kind: 'aiRun', id: r.id, title: r.operation, excerpt: context.slice(0, 200), status: r.status, date: r.createdAt })
    }
  }
  return results
}

export function groupResults(results) {
  const groups = new Map()
  for (const r of results) {
    if (!groups.has(r.kind)) groups.set(r.kind, [])
    groups.get(r.kind).push(r)
  }
  return [...groups.entries()].map(([kind, items]) => ({ kind, count: items.length, items }))
}

/** 统计所有可检索对象数量（用于“索引重建”反馈）。 */
export function indexStats(db) {
  const stats = {}
  for (const def of FIELD_MAP) stats[def.kind] = (db[def.coll] || []).length
  stats.aiRun = (db.aiRuns || []).length
  return stats
}
