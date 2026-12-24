import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Store } from '../src/host/store.js'
import * as captures from '../src/host/captures.js'
import { addDays, todayKey } from '../src/host/time.js'

function makeDb() {
  return { tasks: [], events: [], goals: [], inspirations: [], topics: [], materials: [], articles: [], captures: [], aiRuns: [], logs: [], focusSessions: [], platformPosts: [], commands: [], labs: [], decisions: [], incubations: [], libraryItems: [], styles: [], automations: [], automationRuns: [], recycle: [], backups: [], settings: { timezone: 'Asia/Shanghai' } }
}

test('拆分：一条日程 + 一条待办 + 一条灵感', () => {
  const db = makeDb()
  const cap = captures.createCapture(db, { text: '明天下午三点去银行，研究 AI 出海工具，失业焦虑可以写篇文章' })
  const p = captures.proposeSplit(db, cap)
  assert.deepEqual(p.items.map((i) => i.type), ['event', 'task', 'inspiration'])
  assert.equal(p.items[0].startDate, addDays(todayKey('Asia/Shanghai'), 1))
  assert.equal(p.items[0].startTime, '15:00')
})

test('应用拆分并双向链接', () => {
  const db = makeDb()
  const cap = captures.createCapture(db, { text: '研究 AI 出海工具，失业焦虑可以写篇文章' })
  const p = captures.proposeSplit(db, cap)
  const res = captures.applySplit(db, cap.id, p.items)
  assert.equal(res.ok, true)
  assert.equal(res.derivedIds.length, 2)
  assert.equal(db.tasks.length, 1)
  assert.equal(db.inspirations.length, 1)
  assert.equal(cap.status, 'processed')
  assert.deepEqual(db.tasks[0].captureIds, [cap.id])
})

test('重复应用不重复创建（幂等）', () => {
  const db = makeDb()
  const cap = captures.createCapture(db, { text: '研究 AI 出海工具' })
  const p = captures.proposeSplit(db, cap)
  captures.applySplit(db, cap.id, p.items)
  const res2 = captures.applySplit(db, cap.id, p.items)
  assert.equal(res2.alreadyApplied, true)
  assert.equal(db.tasks.length, 1)
})

test('撤销应用', () => {
  const db = makeDb()
  const cap = captures.createCapture(db, { text: '研究 AI 出海工具' })
  const p = captures.proposeSplit(db, cap)
  captures.applySplit(db, cap.id, p.items)
  captures.undoApply(db, cap.id)
  assert.equal(db.tasks.length, 0)
  assert.equal(cap.status, 'unprocessed')
})

test('疑似重复检测', () => {
  const db = makeDb()
  captures.createCapture(db, { text: '明天下午三点去银行' })
  const dup = captures.findDuplicates(db, '明天下午三点去银行')
  assert.equal(dup.length, 1)
  assert.equal(dup[0].kind, 'capture')
})

test('建议标签', () => {
  const tags = captures.suggestTags('研究 AI 出海工具，写篇文章')
  assert.ok(tags.includes('AI'))
  assert.ok(tags.includes('出海'))
  assert.ok(tags.includes('写作'))
})
