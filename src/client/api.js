// 个人工作台 · 客户端 API（同源 fetch）
const BASE = '/personal-workbench/api'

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
}
