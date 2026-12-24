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
// 月历固定从周一开始：2026-12-01（周二）落在第一行第二列，06（周日）第一行最后，07（周一）第二行第一列。
export const MONTH_WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日']
export const daysInMonth = (k) => new Date(parseKey(monthStart(k)).getFullYear(), parseKey(monthStart(k)).getMonth() + 1, 0).getDate()
export const monthGrid = (k) => {
  const start = monthStart(k)
  const lead = (parseKey(start).getDay() + 6) % 7 // 周一 = 0 … 周日 = 6
  const cells = Array.from({ length: lead }, () => null)
  for (let d = 1; d <= daysInMonth(k); d++) cells.push(addDays(start, d - 1))
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}
// 以目标“年月”为基准加 n 个自然月；日期钳制到目标月最后一天（1 月 31 日 → 2 月 28/29 日，绝不溢出到 3 月）。
export const addMonthsKey = (k, n) => {
  const d = parseKey(k)
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1)
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  return fmtKey(new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last)))
}
// 从当前显示的年月翻 n 个月：保留“选中日”的日号（若选中日在当前月），并钳制到目标月；用于月视图左右箭头。
export const shiftMonthKey = (anchor, selectedDate, n) => {
  const cur = monthStart(anchor)
  const day = selectedDate && monthStart(selectedDate) === cur ? +selectedDate.slice(8, 10) : +anchor.slice(8, 10)
  const target = new Date(+anchor.slice(0, 4), +anchor.slice(5, 7) - 1 + n, 1)
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()
  return fmtKey(new Date(target.getFullYear(), target.getMonth(), Math.min(day || 1, last)))
}
