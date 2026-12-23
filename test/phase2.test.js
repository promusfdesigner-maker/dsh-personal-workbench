import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as phase2 from '../src/host/phase2.js'
import * as phase3 from '../src/host/phase3.js'
import * as search from '../src/host/search.js'
import * as tasks from '../src/host/tasks.js'
import * as creation from '../src/host/creation.js'

function makeDb() {
  return { tasks: [], events: [], goals: [], inspirations: [], topics: [], materials: [], articles: [], captures: [], aiRuns: [], logs: [], focusSessions: [], platformPosts: [], commands: [], labs: [], decisions: [], incubations: [], libraryItems: [], styles: [], automations: [], automationRuns: [], recycle: [], backups: [], settings: { timezone: 'Asia/Shanghai' } }
}

test('专注：暂停不计入有效时长', () => {
  const db = makeDb()
  const s = phase2.createFocusSession(db, { title: '专注' })
  // 两段已闭合的专注：10 分钟 + 5 分钟，中间的 10 分钟为暂停，不应计入
  s.segments = [
    { start: '2026-12-23T01:00:00.000Z', end: '2026-12-23T01:10:00.000Z' },
    { start: '2026-12-23T01:20:00.000Z', end: '2026-12-23T01:25:00.000Z' },
  ]
  phase2.pauseFocus(db, s.id)
  assert.equal(s.effectiveSec, 15 * 60)
})

test('专注结束累计到任务实际耗时', () => {
  const db = makeDb()
  const t = tasks.createTask(db, { title: '任务' })
  const s = phase2.createFocusSession(db, { title: '专注', taskId: t.id })
  s.segments = [{ start: new Date('2026-12-23T01:00:00Z').toISOString(), end: new Date('2026-12-23T01:30:00Z').toISOString() }]
  phase2.endFocus(db, s.id, {})
  assert.equal(t.actualMin, 30)
})

test('平台指标：空值 null 与零区分', () => {
  const db = makeDb()
  const p = phase2.createPlatformPost(db, { title: '贴', platform: '公众号' })
  phase2.recordMetrics(db, p.id, { views: 0, likes: null })
  const stats = phase2.platformStats(db)
  assert.equal(stats[0].views, 0) // 零：确实没有阅读
  assert.equal(stats[0].likes, null) // 空值：未采集
  assert.equal(stats[0].hasData, true)
})

test('快捷指令模板渲染', () => {
  const db = makeDb()
  const c = phase2.createCommand(db, { name: '反方观点', prompt: '针对 {topic} 提出反方观点' })
  const out = phase2.renderCommand(c, { topic: 'AI 出海' })
  assert.equal(out, '针对 AI 出海 提出反方观点')
})

test('关键词搜索跨模块分组', () => {
  const db = makeDb()
  tasks.createTask(db, { title: '研究 AI 出海工具' })
  creation.createInspiration(db, { content: 'AI 出海的文章' })
  const res = search.searchAll(db, 'AI 出海')
  assert.ok(res.length >= 2)
  const groups = search.groupResults(res)
  assert.ok(groups.some((g) => g.kind === 'task'))
  assert.ok(groups.some((g) => g.kind === 'inspiration'))
})

test('语义搜索能找到相关灵感', () => {
  const db = makeDb()
  const i = creation.createInspiration(db, { content: '失业焦虑可以写篇文章聊聊 AI 出海' })
  const similar = phase2.similarInspirations(db, i.id)
  assert.equal(similar.length, 0) // 只有自己
  creation.createInspiration(db, { content: 'AI 出海工具的机会与焦虑' })
  const similar2 = phase2.similarInspirations(db, i.id)
  assert.equal(similar2.length, 1)
})

test('自动化周期去重', () => {
  const db = makeDb()
  const a = phase3.createAutomation(db, { name: '晨间', trigger: 'daily' })
  const r1 = phase3.runAutomation(db, a, { now: new Date('2026-12-23T08:00:00') })
  assert.equal(r1.ok, true)
  const r2 = phase3.runAutomation(db, a, { now: new Date('2026-12-23T09:00:00') })
  assert.equal(r2.deduplicated, true)
})
