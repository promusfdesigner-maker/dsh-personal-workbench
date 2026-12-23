// 第二轮体验修复的回归测试：重复日程「仅本次」移动、仅删除本次、落盘持久化
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Store } from '../src/host/store.js'
import * as tasks from '../src/host/tasks.js'

function makeDb() {
  return { tasks: [], events: [], goals: [], inspirations: [], topics: [], materials: [], articles: [], captures: [], aiRuns: [], logs: [], focusSessions: [], platformPosts: [], commands: [], labs: [], decisions: [], incubations: [], libraryItems: [], styles: [], automations: [], automationRuns: [], recycle: [], backups: [], settings: { timezone: 'Asia/Shanghai' } }
}

test('仅本次移动：日期、结束时间与结束日期都正确落到新的一次性日程', () => {
  const db = makeDb()
  const series = tasks.createEvent(db, {
    title: '每日站会', startDate: '2026-12-23', startTime: '09:00', endTime: '10:30',
    recurrence: { freq: 'daily', interval: 1, end: { type: 'never' } },
  })
  const res = tasks.editOccurrence(db, series.id, {
    instanceDate: '2026-12-23', mode: 'this',
    patch: { title: '站会（改到 24 日）', startDate: '2026-12-24', startTime: '14:00', endTime: '15:30', allDay: false },
  })
  assert.equal(res.ok, true)
  const one = res.event
  assert.equal(one.startDate, '2026-12-24')
  assert.equal(one.endDate, '2026-12-24')
  assert.equal(one.startTime, '14:00')
  assert.equal(one.endTime, '15:30')
  assert.equal(one.recurrence, null)
  // 原系列跳过 23 日
  assert.ok(series.recurrence.exceptionDates.includes('2026-12-23'))
})

test('仅本次移动：跨天日程保持原持续天数', () => {
  const db = makeDb()
  const series = tasks.createEvent(db, {
    title: '跨天活动', startDate: '2026-12-23', endDate: '2026-12-24', startTime: '20:00', endTime: '08:00',
    recurrence: { freq: 'weekly', interval: 1, byweekday: [3], end: { type: 'never' } },
  })
  const res = tasks.editOccurrence(db, series.id, {
    instanceDate: '2026-12-23', mode: 'this',
    patch: { startDate: '2026-12-30', startTime: '20:00', endTime: '08:00', allDay: false },
  })
  assert.equal(res.event.startDate, '2026-12-30')
  assert.equal(res.event.endDate, '2026-12-31')
})

test('仅删除本次：只加例外日期，不删除整个系列', () => {
  const db = makeDb()
  const series = tasks.createEvent(db, { title: '每日站会', startDate: '2026-12-23', startTime: '09:00', endTime: '09:30', recurrence: { freq: 'daily', interval: 1, end: { type: 'never' } } })
  const r = tasks.deleteOccurrence(db, series.id, '2026-12-24')
  assert.equal(r.ok, true)
  assert.ok(series.recurrence.exceptionDates.includes('2026-12-24'))
  assert.equal(db.events.length, 1)
  const expanded = tasks.expandEvents(db, '2026-12-23', '2026-12-25')
  assert.deepEqual(expanded.map((e) => e.instanceDate), ['2026-12-23', '2026-12-25'])
})

test('Store.commit 将变更同步落盘，重新打开仍保留', async () => {
  const root = mkdtempSync(join(tmpdir(), 'pwb-persist-'))
  const s1 = new Store(root)
  await s1.ready()
  tasks.createTask(s1.read(), { title: '重启后仍保留', due: '2026-12-23' })
  s1.commit()
  const s2 = new Store(root)
  await s2.ready()
  assert.equal(s2.read().tasks.length, 1)
  assert.equal(s2.read().tasks[0].title, '重启后仍保留')
})
