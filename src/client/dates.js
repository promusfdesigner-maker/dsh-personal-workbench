// 个人工作台 · 日期工具（客户端，YYYY-MM-DD 字符串）
export const fmtKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const parseKey = (k) => { const [y, m, d] = String(k).split('-').map(Number); return new Date(y, m - 1, d) }
export const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return fmtKey(d) }
export const todayKey = () => fmtKey(new Date())
export const weekStart = (k) => { const d = parseKey(k); const wd = d.getDay(); d.setDate(d.getDate() - (wd === 0 ? 6 : wd - 1)); return fmtKey(d) }
export const monthStart = (k) => k.slice(0, 8) + '01'
export const monthEnd = (k) => { const d = parseKey(monthStart(k)); d.setMonth(d.getMonth() + 1, 0); return fmtKey(d) }
export const weekdayLabel = (k) => ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][parseKey(k).getDay()]
export const anchorLabel = (k, view) => {
  if (view === 'month') return `${k.slice(0, 4)}年${+k.slice(5, 7)}月`
  if (view === 'week') { const s = weekStart(k); return `${s} ~ ${addDays(s, 6)}` }
  return `${k} ${weekdayLabel(k)}`
}
export const formatCn = (key) => {
  if (!key) return ''
  const [y, m, d] = String(key).split('-')
  return `${y}年${+m}月${+d}日`
}
export const addMonthsKey = (k, n) => { const d = parseKey(k); d.setMonth(d.getMonth() + n); return fmtKey(d) }
