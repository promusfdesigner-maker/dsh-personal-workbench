import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Store } from '../src/host/store.js'
import * as tasks from '../src/host/tasks.js'

function makeDb() {
  return { tasks: [], events: [], goals: [], inspirations: [], topics: [], materials: [], articles: [], captures: [], aiRuns: [], logs: [], focusSessions: [], platformPosts: [], commands: [], labs: [], decisions: [], incubations: [], libraryItems: [], styles: [], automations: [], automationRuns: [], recycle: [], backups: [], settings: { timezone: 'Asia/Shanghai' } }
}

test('昨日遗留', () => {
  const db = makeDb()
  tasks.createTask(db, { title: '遗留', due: '2026-12-22' })
  tasks.createTask(db, { title: '今天', due: '2026-12-23' })
  const carry = tasks.listCarryover(db, '2026-12-23')
  assert.equal(carry.length, 1)
  assert.equal(carry[0].title, '遗留')
})

test('逾期筛选', () => {
  const db = makeDb()
  tasks.createTask(db, { title: '逾期', due: '2026-12-20' })
  const overdue = tasks.listOverdue(db, '2026-12-23')
  assert.equal(overdue.length, 1)
})

test('完成与撤销回算', () => {
  const db = makeDb()
  const t = tasks.createTask(db, { title: 'x' })
  assert.equal(t.status, 'todo')
  tasks.completeTask(db, t.id)
  assert.equal(t.status, 'done')
  assert.ok(t.completedAt)
  tasks.reopenTask(db, t.id)
  assert.equal(t.status, 'todo')
  assert.equal(t.completedAt, null)
})

test('日程冲突检测', () => {
  const db = makeDb()
  const a = tasks.createEvent(db, { title: 'A', startDate: '2026-12-23', startTime: '09:00', durationMin: 60 })
  const conflicts = tasks.findConflicts(db, { startDate: '2026-12-23', startTime: '09:30', durationMin: 30, allDay: false })
  assert.equal(conflicts.length, 1)
  assert.equal(conflicts[0].id, a.id)
})

test('重复任务完成生成下一实例', () => {
  const db = makeDb()
  const t = tasks.createTask(db, { title: '每周例会', due: '2026-12-23', recurrence: { freq: 'weekly', byweekday: [3] } })
  const r = tasks.completeTask(db, t.id)
  assert.ok(r.next)
  assert.equal(r.next.title, '每周例会')
  assert.equal(r.next.due, '2026-12-30')
})

test('日程时间范围展开', () => {
  const db = makeDb()
  tasks.createEvent(db, { title: 'E', startDate: '2026-12-23', startTime: '10:00', durationMin: 30 })
  const items = tasks.expandEvents(db, '2026-12-23', '2026-12-23')
  assert.equal(items.length, 1)
})
