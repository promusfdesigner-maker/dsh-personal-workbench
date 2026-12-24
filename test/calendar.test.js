import { test } from 'node:test'
import assert from 'node:assert/strict'
import { MONTH_WEEKDAYS, monthGrid, addMonthsKey, shiftMonthKey, weekStart, addDays, monthStart, monthEnd } from '../src/client/dates.js'
import { migrate } from '../src/host/store.js'

test('月历固定周一开头：星期栏为一、二、三、四、五、六、日', () => {
  assert.deepEqual(MONTH_WEEKDAYS, ['一', '二', '三', '四', '五', '六', '日'])
  assert.equal(weekStart('2026-12-06'), '2026-11-30') // 周日归属同一周（周一开头）
  assert.equal(weekStart('2026-12-07'), '2026-12-07')
})

test('2026 年 12 月月历：1 日周二第一行第二列，6 日周日第一行最后，7 日第二行第一列，24 日周四列', () => {
  const cells = monthGrid('2026-12-24')
  assert.equal(cells.length, 35) // 5 行
  assert.equal(cells.length % 7, 0)
  assert.equal(cells[0], null) // 第一行第一列（周一）为空
  assert.equal(cells[1], '2026-12-01')
  assert.equal(1 % 7, 1) // 第一行第二列
  assert.equal(cells[6], '2026-12-06')
  assert.equal(6 % 7, 6) // 第一行最后一列
  assert.equal(cells[7], '2026-12-07')
  assert.equal(7 % 7, 0) // 第二行第一列
  assert.equal(cells.filter(Boolean).length, 31)
  const idx24 = cells.indexOf('2026-12-24')
  assert.equal(idx24, 24)
  assert.equal(idx24 % 7, 3) // 一 0 / 二 1 / 三 2 / 四 3 / 五 4 / 六 5 / 日 6
  // 每个有日期的格子所在列 = 该日 weekday（周一=0 … 周日=6）
  for (let i = 0; i < cells.length; i++) {
    if (!cells[i]) continue
    const [y, m, d] = cells[i].split('-').map(Number)
    const col = i % 7
    assert.equal(col, (new Date(y, m - 1, d).getDay() + 6) % 7, `${cells[i]} 列错位`)
  }
})

test('月历跨行与首尾空格：28 天月、31 天月、闰年 2 月都排满整周且首尾补空', () => {
  const feb2024 = monthGrid('2024-02-15') // 闰年 2 月 29 天，周四开始
  assert.equal(feb2024.length, 35)
  assert.equal(feb2024[3], '2024-02-01') // 第一行第 4 列（周四）
  assert.equal(feb2024.indexOf('2024-02-29'), 31)
  assert.equal(feb2024.filter(Boolean).length, 29)
  const feb2026 = monthGrid('2026-02-01') // 28 天，周日开始：前面 6 个空
  assert.equal(feb2026.length, 35)
  assert.equal(feb2026.slice(0, 6).every((x) => x === null), true)
  assert.equal(feb2026[6], '2026-02-01')
  assert.equal(feb2026[34], null)
  const aug2026 = monthGrid('2026-08-10') // 31 天，周六开始：6 行
  assert.equal(aug2026.length, 42)
  assert.equal(aug2026.slice(0, 5).every((x) => x === null), true)
  assert.equal(aug2026[5], '2026-08-01')
  assert.equal(monthStart('2026-12-24'), '2026-12-01')
  assert.equal(monthEnd('2026-12-24'), '2026-12-31')
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
})

test('月份步进按年月计算并钳制日期：1 月 31 日 → 2 月 28/29 日，不跳到 3 月', () => {
  assert.equal(addMonthsKey('2026-01-31', 1), '2026-02-28')
  assert.equal(addMonthsKey('2026-01-31', 2), '2026-03-31')
  assert.equal(addMonthsKey('2024-01-31', 1), '2024-02-29')
  assert.equal(addMonthsKey('2026-03-31', -1), '2026-02-28')
  assert.equal(addMonthsKey('2026-12-31', 1), '2027-01-31')
  assert.equal(addMonthsKey('2026-12-24', -1), '2026-11-24')
  // 月视图左右箭头实际使用：以当前显示年月为基准，保留选中日号，连续点击不会溢出
  assert.equal(shiftMonthKey('2026-12-24', '2026-12-24', -1), '2026-11-24')
  assert.equal(shiftMonthKey('2026-11-24', '2026-11-24', 1), '2026-12-24')
  assert.equal(shiftMonthKey('2026-12-24', '2026-12-24', 1), '2027-01-24')
  let k = shiftMonthKey('2026-01-31', '2026-01-31', 1)
  assert.equal(k, '2026-02-28')
  k = shiftMonthKey(k, k, 1)
  assert.equal(k, '2026-03-28') // 连续两次：2 月 → 3 月，不跳过
  let leap = shiftMonthKey('2024-01-31', '2024-01-31', 1)
  assert.equal(leap, '2024-02-29')
  leap = shiftMonthKey(leap, leap, 1)
  assert.equal(leap, '2024-03-29')
  // 选中日不在当前显示月时，用当前 anchor 的日号
  assert.equal(shiftMonthKey('2026-01-31', '2026-12-24', 1), '2026-02-28')
})

test('每周起始日统一为周一：迁移与设置一致', () => {
  assert.equal(migrate({ schemaVersion: 2, settings: { weekStart: 0 } }).settings.weekStart, 1)
  const old = migrate({ schemaVersion: 1, settings: { timezone: 'Asia/Shanghai', weekStart: 0 }, tasks: [] })
  assert.equal(old.settings.weekStart, 1)
  assert.equal(old.settings.timezone, 'Asia/Shanghai')
  assert.equal(old.settings.timezoneAuto, false)
})
