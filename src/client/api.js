// 个人工作台 · 客户端 API（同源 fetch）
const BASE = '/personal-workbench/api'

function qs(query = {}) {
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(query || {})) {
    if (v === undefined || v === null || v === '') continue
    p.set(k, String(v))
  }
  const s = p.toString()
  return s ? `?${s}` : ''
}

async function req(method, path, body) {
  const opts = { method, headers: { 'content-type': 'application/json' } }
  if (body !== undefined) opts.body = JSON.stringify(body)
  const res = await fetch(BASE + path, opts)
  let data = null
  try { data = await res.json() } catch { /* ignore */ }
  if (!res.ok) throw new Error(data?.error || `请求失败（${res.status}）`)
  return data
}

export const api = {
  state: () => req('GET', '/state'),
  today: (date) => req('GET', '/today' + (date ? `?date=${date}` : '')),
  health: () => req('GET', '/health'),

  // 通用
  create: (kind, body) => req('POST', `/${kind}`, body),
  update: (kind, id, body) => req('PUT', `/${kind}/${id}`, body),
  remove: (kind, id) => req('DELETE', `/${kind}/${id}`),
  act: (kind, id, action, body) => req('POST', `/${kind}/${id}/${action}`, body || {}),
  eventOccurrence: (id, body) => req('POST', `/events/${id}/occurrence`, body),
  deleteOccurrence: (id, instanceDate) => req('POST', `/events/${id}/occurrence-delete`, { instanceDate }),
  eventsRange: (from, to) => req('GET', `/events/range?from=${from}&to=${to}`),

  // 任务
  completeTask: (id) => req('POST', `/tasks/${id}/complete`),
  setFocusToday: (ids) => req('POST', '/tasks/focus', { ids }),
  reopenTask: (id) => req('POST', `/tasks/${id}/reopen`),
  archiveTask: (id) => req('POST', `/tasks/${id}/archive`),
  restoreTask: (id) => req('POST', `/tasks/${id}/restore`),

  // 目标
  checkin: (id, body) => req('POST', `/goals/${id}/checkin`, body),
  milestone: (id, body) => req('POST', `/goals/${id}/milestone`, body),
  goalValue: (id, body) => req('POST', `/goals/${id}/value`, body),

  // 收集箱
  split: (id) => req('POST', `/captures/${id}/split`),
  applySplit: (id, selected) => req('POST', `/captures/${id}/apply`, { selected }),
  undoCapture: (id) => req('POST', `/captures/${id}/undo`),
  duplicates: (text) => req('POST', `/captures/duplicates`, { text }),
  tags: (text) => req('POST', `/captures/tags`, { text }),

  // 稿件
  version: (id, body) => req('POST', `/articles/${id}/version`, body),
  restoreVersion: (id, versionId) => req('POST', `/articles/${id}/restore`, { versionId }),
  publishArticle: (id, body) => req('POST', `/articles/${id}/publish`, body),
  exportArticle: (id) => req('GET', `/articles/${id}/export`),

  // 专注
  focusStart: (body) => req('POST', `/focus`, body),
  focusPause: (id) => req('POST', `/focus/${id}/pause`),
  focusResume: (id) => req('POST', `/focus/${id}/resume`),
  focusEnd: (id, body) => req('POST', `/focus/${id}/end`, body),

  // 日志
  saveLog: (date, body) => req('PUT', `/logs/${date}`, body),

  // 平台
  recordMetrics: (id, metrics) => req('POST', `/platformPosts/${id}/metrics`, { metrics }),
  publishPost: (id, body) => req('POST', `/platformPosts/${id}/publish`, body),

  // 自动化
  runAutomation: (id) => req('POST', `/automations/${id}/run`, { force: true }),
  insights: (days) => req('GET', `/insights?days=${days || 90}`),
  insightsRange: (from, to) => req('GET', `/insights/range?from=${from}&to=${to}`),
  platformStats: () => req('GET', `/insights/platform`),

  // 搜索
  search: (q, extra = {}) => {
    const p = new URLSearchParams({ q, fuzzy: 'true' })
    for (const k of ['status', 'tag', 'from', 'to']) if (extra[k]) p.set(k, extra[k])
    return req('GET', `/search?${p.toString()}`)
  },

  // 设置 / 备份
  saveSettings: (settings) => req('PUT', `/settings`, settings),
  backups: () => req('GET', `/backups`),
  backup: (label) => req('POST', `/backup`, { label }),
  restore: (name) => req('POST', `/restore`, { name }),
  exportData: () => req('POST', `/export`),
  importPreview: (data) => req('POST', `/import`, data),
  importConfirm: (data) => req('POST', `/import/confirm`, data),
  recycle: () => req('GET', `/recycle`),
  restoreRecycled: (id) => req('POST', `/recycle/${id}/restore`),
  purgeRecycled: (id) => req('DELETE', `/recycle/${id}`),
  emptyRecycle: () => req('POST', `/recycle/empty`),

  // AI
  aiStatus: () => req('GET', '/ai/status'),
  aiSplit: (captureId) => req('POST', '/ai/split', { captureId }),
  aiTopics: (inspirationIds) => req('POST', '/ai/topics', { inspirationIds }),
  aiOutline: (articleId, topicId) => req('POST', '/ai/outline', { articleId, topicId }),
  aiDraft: (articleId) => req('POST', '/ai/draft', { articleId }),
  aiRewrite: (articleId, selection, instruction, before) => req('POST', '/ai/rewrite', { articleId, selection, instruction, before }),
  aiBreakdown: (goalId) => req('POST', '/ai/breakdown', { goalId }),
  aiApply: (runId, selected) => req('POST', '/ai/apply', { runId, selected }),
  aiCancel: (runId) => req('POST', '/ai/cancel', { runId }),
  aiUndo: (runId) => req('POST', '/ai/undo', { runId }),
  aiReview: (from, to) => req('POST', '/ai/review', { from, to }),
  aiChat: (message, context) => req('POST', '/ai/chat', { message, context }),

  // 每日一言 / 个人感悟 / 灵感池联动（第三轮）
  quotesToday: (date) => req('GET', '/quotes/today' + qs({ date })),
  quotesNext: (body) => req('POST', '/quotes/next', body || {}),
  quotesLibrary: (query) => req('GET', '/quotes/library' + qs(query)),
  quotesHistory: (query) => req('GET', '/quotes/history' + qs(query)),
  quoteDetail: (id) => req('GET', `/quotes/${encodeURIComponent(id)}/detail`),
  quoteFavorite: (id, favorite) => req('POST', `/quotes/${encodeURIComponent(id)}/favorite`, favorite === undefined ? {} : { favorite }),
  quoteCreate: (body) => req('POST', '/quotes/custom', body),
  quoteUpdate: (id, body) => req('PUT', `/quotes/custom/${encodeURIComponent(id)}`, body),
  quoteDelete: (id) => req('DELETE', `/quotes/custom/${encodeURIComponent(id)}`),
  quotesExport: () => req('GET', '/quotes/export'),
  quotesImportPreview: (payload) => req('POST', '/quotes/import/preview', { payload }),
  quotesImportConfirm: (payload) => req('POST', '/quotes/import/confirm', { payload }),

  reflections: (query) => req('GET', '/reflections' + qs(query)),
  reflectionCreate: (body) => req('POST', '/reflections', body),
  reflectionUpdate: (id, body) => req('PUT', `/reflections/${encodeURIComponent(id)}`, body),
  reflectionDelete: (id) => req('DELETE', `/reflections/${encodeURIComponent(id)}`),
  reflectionDrafts: (quoteId) => req('GET', '/reflection-drafts' + qs({ quoteId })),
  reflectionDraftSave: (body) => req('POST', '/reflection-drafts', body),
  reflectionDraftDelete: (id) => req('DELETE', `/reflection-drafts/${encodeURIComponent(id)}`),

  inspirationFromQuotePreview: (body) => req('POST', '/inspirations/from-quote/preview', body || {}),
  inspirationFromQuote: (body) => req('POST', '/inspirations/from-quote', body || {}),
  inspirationOrigin: (id) => req('GET', `/inspirations/${encodeURIComponent(id)}/origin`),
  inspirationOriginApply: (id, reflectionIds) => req('POST', `/inspirations/${encodeURIComponent(id)}/origin/apply`, { reflectionIds: reflectionIds || [] }),

  aiLetterStatus: (date) => req('GET', '/ai/letter' + qs({ date })),
  aiLetterGenerate: (body) => req('POST', '/ai/letter', body || {}),
  aiLetterRevoke: (body) => req('POST', '/ai/letter/revoke', body || {}),
  aiLetterRestore: (body) => req('POST', '/ai/letter/restore', body || {}),
  aiInterpret: (body) => req('POST', '/ai/interpret', body || {}),
}
