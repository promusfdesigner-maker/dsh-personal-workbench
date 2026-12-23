import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  parseRelativeTime, addMonths, addDays, expandOccurrences, weekdayOf, daysBetween, habitPeriodKey, blocksOverlap,
} from '../src/host/time.js'

test('解析“明天下午三点”', () => {
  const r = parseRelativeTime('明天下午三点去银行', { now: new Date('2026-12-23T02:00:00Z'), tz: 'Asia/Shanghai' })
  assert.equal(r.dateKey, '2026-12-24')
  assert.equal(r.time, '15:00')
  assert.equal(r.allDay, false)
  assert.equal(r.remainder, '去银行')
})

test('解析“15:30”与“下午三点半”', () => {
  assert.equal(parseRelativeTime('下午三点半', { now: new Date('2026-12-23T02:00:00Z') }).time, '15:30')
  assert.equal(parseRelativeTime('15:30', { now: new Date('2026-12-23T02:00:00Z') }).time, '15:30')
})

test('解析“下周三”', () => {
  // 2026-12-23 是周三
  const r = parseRelativeTime('下周三', { now: new Date('2026-12-23T02:00:00Z'), tz: 'Asia/Shanghai' })
  assert.equal(r.dateKey, '2026-12-30')
})

test('addMonths 跨年与 31 号钳制', () => {
  assert.equal(addMonths('2026-12-15', 1), '2027-01-15')
  assert.equal(addMonths('2026-01-31', 1), '2026-02-28')
})

test('每周重复', () => {
  const keys = expandOccurrences({ freq: 'weekly', byweekday: [3] }, '2026-12-23', '2026-12-20', '2027-01-10')
  assert.deepEqual(keys, ['2026-12-23', '2026-12-30', '2027-01-06'])
})

test('每日重复（含起止）', () => {
  const keys = expandOccurrences({ freq: 'daily' }, '2026-12-20', '2026-12-20', '2026-12-30')
  assert.equal(keys.length, 11)
  assert.equal(keys[0], '2026-12-20')
  assert.equal(keys[10], '2026-12-30')
})

test('每月重复 31 号钳制不漂移', () => {
  const keys = expandOccurrences({ freq: 'monthly', bymonthday: 31 }, '2026-01-31', '2026-01-01', '2026-05-01')
  assert.deepEqual(keys, ['2026-01-31', '2026-02-28', '2026-03-31', '2026-04-30'])
})

test('结束条件 until 与 count', () => {
  const until = expandOccurrences({ freq: 'daily', end: { type: 'until', until: '2026-12-25' } }, '2026-12-20', '2026-12-20', '2026-12-31')
  assert.deepEqual(until, ['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24'])
  const count = expandOccurrences({ freq: 'daily', end: { type: 'count', count: 3 } }, '2026-12-20', '2026-12-20', '2026-12-31')
  assert.deepEqual(count, ['2026-12-20', '2026-12-21', '2026-12-22'])
})

test('跨日与周几', () => {
  assert.equal(weekdayOf('2026-12-23'), 3)
  assert.equal(daysBetween('2026-12-23', '2026-12-24'), 1)
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
})

test('习惯周期键', () => {
  assert.equal(habitPeriodKey(new Date('2026-12-23T00:00:00'), 'day'), '2026-12-23')
  assert.equal(habitPeriodKey(new Date('2026-12-23T00:00:00'), 'month'), '2026-12')
  // 周三所在周的周一
  assert.equal(habitPeriodKey(new Date('2026-12-23T00:00:00'), 'week'), '2026-12-21')
})

test('时间块重叠', () => {
  assert.equal(blocksOverlap({ start: '09:00', end: '10:00' }, { start: '09:30', end: '11:00' }), true)
  assert.equal(blocksOverlap({ start: '09:00', end: '10:00' }, { start: '10:00', end: '11:00' }), false)
})
