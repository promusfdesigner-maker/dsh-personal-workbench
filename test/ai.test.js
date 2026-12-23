import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Store } from '../src/host/store.js'
import * as ai from '../src/host/ai.js'
import * as captures from '../src/host/captures.js'
import * as tasks from '../src/host/tasks.js'
import * as creation from '../src/host/creation.js'
import * as goals from '../src/host/goals.js'

function makeDb() {
  return { tasks: [], events: [], goals: [], inspirations: [], topics: [], materials: [], articles: [], captures: [], aiRuns: [], logs: [], focusSessions: [], platformPosts: [], commands: [], labs: [], decisions: [], incubations: [], libraryItems: [], styles: [], automations: [], automationRuns: [], recycle: [], backups: [], settings: { timezone: 'Asia/Shanghai' } }
}

test('提案应用幂等：重复应用返回同一结果', () => {
  const db = makeDb()
  const cap = captures.createCapture(db, { text: '研究 AI 出海工具' })
  const proposal = captures.proposeSplit(db, cap)
  const run = ai.createRun(db, { operation: 'splitCapture', context: { captureId: cap.id }, items: proposal.items })
  const r1 = ai.applyRun(db, run.id)
  assert.equal(r1.ok, true)
  assert.equal(db.tasks.length, 1)
  const r2 = ai.applyRun(db, run.id)
  assert.equal(r2.alreadyApplied, true)
  assert.equal(db.tasks.length, 1)
})

test('并发保护：目标改动后拒绝应用', () => {
  const db = makeDb()
  const a = creation.createArticle(db, { title: '草稿', content: '原文' })
  const run = ai.createRun(db, { operation: 'generateDraft', targetId: a.id, context: { articleId: a.id }, items: [{ content: '新稿' }] })
  // 用户改了原文
  creation.updateArticle(db, a.id, { content: '被用户修改过' })
  const r = ai.applyRun(db, run.id)
  assert.equal(r.ok, false)
  assert.equal(r.conflict, true)
  assert.equal(a.content, '被用户修改过') // 未覆盖
})

test('撤销提案：恢复原文', () => {
  const db = makeDb()
  const a = creation.createArticle(db, { title: '草稿', content: '原文' })
  const run = ai.createRun(db, { operation: 'rewrite', targetId: a.id, context: { articleId: a.id, afterContent: '改写' }, items: [] })
  // 直接模拟已应用的改写结果
  run.status = 'applied'
  run.appliedResult = { changed: [{ type: 'article', id: a.id, field: 'content', before: '原文' }], articleId: a.id }
  creation.updateArticle(db, a.id, { content: '改写' })
  assert.equal(a.content, '改写')
  const r = ai.undoRun(db, run.id)
  assert.equal(r.ok, true)
  assert.equal(a.content, '原文')
})

test('选题提案应用创建选题并关联灵感', () => {
  const db = makeDb()
  const insp = creation.createInspiration(db, { content: '灵感内容' })
  const run = ai.createRun(db, { operation: 'createTopics', context: { inspirationIds: [insp.id] }, items: [{ title: '选题A' }, { title: '选题B' }] })
  const r = ai.applyRun(db, run.id, run.items.slice(0, 1))
  assert.equal(r.ok, true)
  assert.equal(db.topics.length, 1)
  assert.deepEqual(db.topics[0].inspirationIds, [insp.id])
})

test('目标拆解确认后一次创建并保留关联', () => {
  const db = makeDb()
  const goal = goals.createGoal(db, { title: '目标X' })
  const run = ai.createRun(db, { operation: 'goalBreakdown', targetId: goal.id, context: { goalId: goal.id }, items: [{ kind: 'task', title: '第一步' }, { kind: 'milestone', title: '里程碑' }] })
  const r = ai.applyRun(db, run.id)
  assert.equal(r.ok, true)
  assert.equal(db.tasks.length, 1)
  assert.equal(goal.milestones.length, 1)
})
