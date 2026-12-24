// 个人工作台 · 时间与重复规则
// 所有“日期”一律用 `YYYY-MM-DD` 字符串（用户时区的墙上日历），时间为 `HH:mm`。
// 日历算术在“年/月/日”分量上完成，避免 DST 与 23:59:59 之类边界问题。
const WEEKDAYS_CN = { 日: 0, 天: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6 }
const NUM_CN = { 零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 十一: 11, 十二: 12, 廿: 20 }

export function pad2(n) { return String(n).padStart(2, '0') }

export function dateKey(d) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}

export function parseDateKey(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''))
  if (!m) return null
  return { y: +m[1], m: +m[2], d: +m[3] }
}

export function dateKeyOf(y, m, d) { return `${y}-${pad2(m)}-${pad2(d)}` }

/** 解析“跟随系统”的时区：设置值优先；空值/无效值回退到运行时系统时区，再回退 Asia/Shanghai。 */
export function resolveTimeZone(tz) {
  const candidates = [typeof tz === 'string' && tz.trim() ? tz.trim() : null, Intl.DateTimeFormat().resolvedOptions().timeZone, 'Asia/Shanghai']
  for (const c of candidates) {
    if (!c) continue
    try { new Intl.DateTimeFormat('en-CA', { timeZone: c }).format(new Date(0)); return c } catch { /* try next */ }
  }
  return 'UTC'
}

/** 任意时刻 → 指定时区（缺省跟随系统）的墙上日期 YYYY-MM-DD。 */
export function todayKey(tz, now = new Date()) {
  return dateKeyOf(...ymdOf(now, tz))
}

export function ymdOf(date, tz) {
  const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: resolveTimeZone(tz), year: 'numeric', month: '2-digit', day: '2-digit' })
  const parts = fmt.formatToParts(date)
  const get = (t) => parts.find((p) => p.type === t)?.value
  return [+get('year'), +get('month'), +get('day')]
}

export function nowHm(tz, now = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: resolveTimeZone(tz), hour: '2-digit', minute: '2-digit', hour12: false })
  return fmt.format(now) // e.g. "15:03"
}

export function weekdayOf(key) {
  const p = parseDateKey(key)
  if (!p) return -1
  const dt = new Date(p.y, p.m - 1, p.d)
  return dt.getDay()
}

export function addDays(key, n) {
  const p = parseDateKey(key)
  if (!p) return key
  const dt = new Date(p.y, p.m - 1, p.d + n)
  return dateKey(dt)
}

export function addMonths(key, n) {
  const p = parseDateKey(key)
  if (!p) return key
  const total = p.y * 12 + (p.m - 1) + n
  const y = Math.floor(total / 12)
  const m = ((total % 12) + 12) % 12 + 1
  const maxDay = new Date(y, m, 0).getDate()
  return dateKeyOf(y, m, Math.min(p.d, maxDay))
}

export function daysBetween(a, b) {
  const pa = parseDateKey(a); const pb = parseDateKey(b)
  const da = new Date(pa.y, pa.m - 1, pa.d)
  const db = new Date(pb.y, pb.m - 1, pb.d)
  return Math.round((db - da) / 86400000)
}

export function addWeeks(key, n) { return addDays(key, n * 7) }

/** 分钟 → "1h 30m" / "45m" */
export function fmtMinutes(min) {
  if (min == null || !isFinite(min)) return '—'
  const m = Math.round(min)
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60); const r = m % 60
  return r ? `${h}h ${r}m` : `${h}h`
}

export function hmToMinutes(hm) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hm || '')
  if (!m) return 0
  return +m[1] * 60 + +m[2]
}

export function minutesToHm(min) {
  const m = Math.max(0, Math.round(min))
  return `${pad2(Math.floor(m / 60) % 24)}:${pad2(m % 60)}`
}

/** 两个时间块是否重叠（[start,end)，支持跨午夜由调用方处理） */
export function blocksOverlap(a, b) {
  return a.start < b.end && b.start < a.end
}

// ---------------------------------------------------------------------------
// 中文相对时间解析
// ---------------------------------------------------------------------------

function cnNum(s) {
  if (s in NUM_CN) return NUM_CN[s]
  if (/^\d{1,2}$/.test(s)) return +s
  if (/^十[一二三四五六七八九]?$/.test(s)) return 10 + (s.length > 1 ? NUM_CN[s[1]] : 0)
  if (/^[一二三四五六七八九]十[一二三四五六七八九]?$/.test(s)) {
    const t = NUM_CN[s[0]]; return t * 10 + (s.length > 1 ? NUM_CN[s[1]] : 0)
  }
  return NaN
}

const PERIOD = [
  [/凌晨/, 0], [/夜里/, 0], [/深夜/, 0],
  [/早上|早晨|清晨/, 7], [/上午/, 9], [/中午|正午/, 12],
  [/下午/, 14], [/傍晚|黄昏/, 17], [/晚上|晚间|夜间/, 20],
]

function resolveHour(h, period) {
  if (period == null) return h
  const [lo, hi] = [period, period + 6]
  if (period >= 0 && period <= 12) {
    // 上午/中午/凌晨区间
    if (h >= 0 && h <= 6 && period >= 12) return h + 12
    return h
  }
  // 下午/傍晚/晚上区间
  if (h < 12) return h + 12
  return h
}

const DATE_WORDS = [
  [/大后天/, 3], [/后天/, 2], [/明天|明日/, 1], [/大前天/, -3], [/前天/, -2], [/昨天|昨日/, -1], [/今天|今日|今晚|今儿/, 0],
]

const WEEK_CN = ['周日', '周天', '周一', '周二', '周三', '周四', '周五', '周六', '星期日', '星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']

/**
 * 解析中文/自然语言时间描述，返回：
 * { dateKey, time?, allDay, needsConfirm, matchedText, remainder, confidence }
 * 无法解析时返回 null；有歧义时 needsConfirm=true 且给出一个保守猜测。
 */
export function parseRelativeTime(text, opts = {}) {
  const tz = opts.tz || 'Asia/Shanghai'
  const now = opts.now || new Date()
  const today = todayKey(tz, now)
  let s = String(text || '').trim()
  if (!s) return null

  let dateKey = null
  let time = null
  let allDay = false
  let needsConfirm = false
  let matched = []
  let period = null

  // 1) 相对日期词
  for (const [re, delta] of DATE_WORDS) {
    const m = re.exec(s)
    if (m) {
      dateKey = addDays(today, delta)
      matched.push(m[0])
      s = s.slice(0, m.index) + s.slice(m.index + m[0].length)
      break
    }
  }

  // 2) 显式月日 / 完整日期
  let m2 = /(\d{4})[年\-/.](\d{1,2})[月\-/.](\d{1,2})/.exec(s)
  if (m2) {
    dateKey = dateKeyOf(+m2[1], +m2[2], +m2[3])
    matched.push(m2[0]); s = s.replace(m2[0], ' ')
  } else {
    m2 = /(\d{1,2})月(\d{1,2})/.exec(s)
    if (m2) {
      const y = ymdOf(now, tz)[0]
      dateKey = dateKeyOf(y, +m2[1], +m2[2])
      if (daysBetween(today, dateKey) < -180) dateKey = dateKeyOf(y + 1, +m2[1], +m2[2])
      matched.push(m2[0]); s = s.replace(m2[0], ' ')
    }
  }

  // 3) 周几（含下周/这周/上周，前缀为“下/这/本/上”单字，周几标记为“周/星期/礼拜”）
  const weekRe = /(下|这|本|上)?\s*(周|星期|礼拜)([日天一二三四五六])/
  const wm = weekRe.exec(s)
  if (wm) {
    const want = WEEKDAYS_CN[wm[3]]
    const shift = wm[1] === '下' ? 7 : wm[1] === '上' ? -7 : 0
    let base = addDays(today, shift)
    const cur = weekdayOf(base)
    const delta = (want - cur + 7) % 7
    dateKey = addDays(base, delta)
    matched.push(wm[0]); s = s.replace(wm[0], ' ')
  }

  // 4) 时间（点/时/：）
  // 先找 时段词
  for (const [re, base] of PERIOD) {
    const m = re.exec(s)
    if (m) { period = base; matched.push(m[0]); s = s.replace(m[0], ' '); break }
  }
  let hm = /(\d{1,2})[:：](\d{2})/.exec(s)
  if (hm) {
    time = `${pad2(+hm[1])}:${pad2(+hm[2])}`
    matched.push(hm[0]); s = s.replace(hm[0], ' ')
  } else {
    const tRe = /(\d{1,2}|[一二两三四五六七八九十]+)\s*(点|时|点钟)(半|一刻|三刻|\d{1,2}分|整)?/
    const tm = tRe.exec(s)
    if (tm) {
      const h = cnNum(tm[1])
      if (!isNaN(h)) {
        let min = 0
        if (tm[3] === '半') min = 30
        else if (tm[3] === '一刻') min = 15
        else if (tm[3] === '三刻') min = 45
        else if (/^(\d{1,2})分$/.test(tm[3] || '')) min = +tm[3].slice(0, -1)
        let hour = resolveHour(h, period)
        if (hour > 23) hour -= 24
        if (period == null && h <= 11) needsConfirm = true
        time = `${pad2(hour)}:${pad2(min)}`
        matched.push(tm[0]); s = s.replace(tm[0], ' ')
      }
    }
  }

  // 无日期且无时间 → 失败
  if (!dateKey && !time) return null
  if (!dateKey && time) dateKey = today
  if (dateKey && !time) allDay = true

  const confidence = needsConfirm ? 0.5 : (dateKey && time ? 1 : 0.8)
  return {
    dateKey,
    time: allDay ? null : (time || '09:00'),
    allDay,
    needsConfirm,
    matchedText: matched.join(''),
    remainder: s.replace(/\s+/g, ' ').trim(),
    confidence,
  }
}

// ---------------------------------------------------------------------------
// 重复规则（RRULE-lite）
// ---------------------------------------------------------------------------

/**
 * rule: { freq:'daily'|'weekly'|'monthly', interval?, byweekday?:[], bymonthday?, end?: {type:'never'|'count'|'until', count?, until?} }
 * baseKey：系列首例的日期。返回 [fromKey,toKey] 区间内所有发生日（含边界）。
 */
export function expandOccurrences(rule, baseKey, fromKey, toKey) {
  if (!rule || !rule.freq) return [baseKey]
  const freq = rule.freq
  const interval = rule.interval || 1
  const byweekday = rule.byweekday || (freq === 'weekly' ? [weekdayOf(baseKey)] : [])
  const bymonthday = rule.bymonthday || (freq === 'monthly' ? (parseDateKey(baseKey)?.d || 1) : null)
  const end = rule.end || { type: 'never' }

  // daysBetween(a,b) = (b - a) 天数：>0 表示 a 在 b 之前；==0 同一天。
  const before = (a, b) => daysBetween(a, b) > 0
  const within = (k) => daysBetween(k, fromKey) <= 0 && daysBetween(k, toKey) >= 0

  const out = []
  const limit = 5000
  let count = 0
  let cursor = baseKey
  let monthIndex = 0 // 月频的步进索引（按 base 的日号钳制，避免 31 号漂移）

  // 跳到 fromKey 附近（月频用近似步长）
  if (before(cursor, fromKey)) {
    let step = 1
    if (freq === 'daily') step = interval
    else if (freq === 'weekly') step = interval * 7
    else if (freq === 'monthly') step = interval * 31
    const jumps = Math.max(0, Math.floor(daysBetween(cursor, fromKey) / step))
    if (freq === 'daily') cursor = addDays(baseKey, jumps * interval)
    else if (freq === 'weekly') cursor = addWeeks(baseKey, jumps * interval)
    else { monthIndex = jumps * interval; cursor = monthKeyFromBase(baseKey, monthIndex, bymonthday) }
    while (before(cursor, fromKey)) cursor = nextStep(rule, cursor, () => { monthIndex += interval; return monthKeyFromBase(baseKey, monthIndex, bymonthday) })
  }

  while (daysBetween(cursor, toKey) >= 0 && count < limit) {
    if (freq === 'daily') {
      if (within(cursor)) out.push(cursor)
      cursor = addDays(cursor, interval)
    } else if (freq === 'weekly') {
      const weekStart = cursor
      for (let wd of byweekday) {
        const wk = addDays(weekStart, (wd - weekdayOf(weekStart) + 7) % 7)
        if (within(wk)) out.push(wk)
      }
      cursor = addWeeks(weekStart, interval)
    } else if (freq === 'monthly') {
      if (within(cursor)) out.push(cursor)
      monthIndex += interval
      cursor = monthKeyFromBase(baseKey, monthIndex, bymonthday)
    }
    count++
    if (end.type === 'until' && end.until && !before(cursor, end.until)) break
    if (end.type === 'count' && end.count) {
      const effective = freq === 'weekly' ? Math.max(1, byweekday.length) : 1
      if (count * effective >= end.count) break
    }
  }
  return out
}

function monthKeyFromBase(baseKey, n, day) {
  const p = parseDateKey(baseKey)
  const total = p.y * 12 + (p.m - 1) + n
  const y = Math.floor(total / 12)
  const m = ((total % 12) + 12) % 12 + 1
  const maxDay = new Date(y, m, 0).getDate()
  return dateKeyOf(y, m, Math.min(day, maxDay))
}

function nextStep(rule, key, monthlyAdvance) {
  if (rule.freq === 'daily') return addDays(key, rule.interval || 1)
  if (rule.freq === 'weekly') return addWeeks(key, rule.interval || 1)
  return monthlyAdvance ? monthlyAdvance() : addMonths(key, rule.interval || 1)
}

export function recurrenceLabel(rule, tz = 'Asia/Shanghai') {
  if (!rule || !rule.freq) return '不重复'
  const int = rule.interval || 1
  const every = int > 1 ? `每${int}` : '每'
  if (rule.freq === 'daily') return `${every}天`
  if (rule.freq === 'weekly') {
    const names = ['日', '一', '二', '三', '四', '五', '六']
    const wd = (rule.byweekday || []).sort((a, b) => a - b)
    return `${every}周（周${wd.map((w) => names[w]).join('、')}）`
  }
  if (rule.freq === 'monthly') return `${every}月（${rule.bymonthday || 1} 号）`
  return rule.freq
}

/** 判断某发生日是否被“本次修改”标记为跳过。 */
export function isException(rule, key) {
  return Array.isArray(rule?.exceptionDates) && rule.exceptionDates.includes(key)
}

/** 习惯周期键：day → YYYY-MM-DD；week → 该周周一的日期；month → YYYY-MM。 */
export function habitPeriodKey(d, period) {
  const key = dateKeyOf(d.getFullYear(), d.getMonth() + 1, d.getDate())
  if (period === 'month') return key.slice(0, 7)
  if (period === 'week') {
    const wd = d.getDay()
    return addDays(key, wd === 0 ? -6 : 1 - wd)
  }
  return key
}
