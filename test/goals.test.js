import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Store } from '../src/host/store.js'
import * as goals from '../src/host/goals.js'
import * as tasks from '../src/host/tasks.js'
import { todayKey } from '../src/host/time.js'

function makeDb() {
  return { tasks: [], events: [], goals: [], inspirations: [], topics: [], materials: [], articles: [], captures: [], aiRuns: [], logs: [], focusSessions: [], platformPosts: [], commands: [], labs: [], decisions: [], incubations: [], libraryItems: [], styles: [], automations: [], automationRuns: [], recycle: [], backups: [], settings: { timezone: 'Asia/Shanghai', weekStart: 1 } }
}

test('任务型进度：完成 1/4 = 25%，撤销后回到 0%', () => {
  const db = makeDb()
  const g = goals.createGoal(db, { title: '目标', progressType: 'task' })
  const ids = ['a', 'b', 'c', 'd'].map((t) => tasks.createTask(db, { title: t, goalIds: [g.id] }).id)
  assert.equal(goals.computeProgress(db, g).percent, 0)
  tasks.completeTask(db, ids[0])
  assert.equal(goals.computeProgress(db, g).percent, 25)
  tasks.reopenTask(db, ids[0])
  assert.equal(goals.computeProgress(db, g).percent, 0)
})

test('任务型进度：取消项不计入分母', () => {
  const db = makeDb()
  const g = goals.createGoal(db, { title: '目标', progressType: 'task' })
  const t1 = tasks.createTask(db, { title: 'a', goalIds: [g.id] })
  const t2 = tasks.createTask(db, { title: 'b', goalIds: [g.id] })
  tasks.updateTask(db, t2.id, { status: 'cancelled' })
  tasks.completeTask(db, t1.id)
  assert.equal(goals.computeProgress(db, g).percent, 100) // 1/1
})

test('任务型进度：通过多条路径到达同一目标只计一次（去重）', () => {
  const db = makeDb()
  const parent = goals.createGoal(db, { title: '父目标', progressType: 'task' })
  const child = goals.createGoal(db, { title: '子目标', parentId: parent.id })
  const t = tasks.createTask(db, { title: 't', goalIds: [parent.id, child.id] })
  assert.equal(goals.computeProgress(db, parent).percent, 0)
  tasks.completeTask(db, t.id)
  assert.equal(goals.computeProgress(db, parent).percent, 100)
})

test('里程碑型：按权重求和', () => {
  const db = makeDb()
  const g = goals.createGoal(db, { title: '里程碑目标', progressType: 'milestone', milestones: [{ title: 'a', weight: 1 }, { title: 'b', weight: 3 }] })
  assert.equal(goals.computeProgress(db, g).percent, 0)
  goals.setMilestoneDone(db, g.id, g.milestones[0].id, true)
  assert.equal(goals.computeProgress(db, g).percent, 25)
  goals.setMilestoneDone(db, g.id, g.milestones[1].id, true)
  assert.equal(goals.computeProgress(db, g).percent, 100)
})

test('数值型与手动型', () => {
  const db = makeDb()
  const n = goals.createGoal(db, { title: '读书', progressType: 'numeric', numeric: { current: 0, target: 0, unit: '本' } })
  assert.equal(goals.computeProgress(db, n).label, '待设置')
  goals.updateGoal(db, n.id, { numeric: { current: 5, target: 10, unit: '本' } })
  assert.equal(goals.computeProgress(db, n).percent, 50)
  const m = goals.createGoal(db, { title: '手动', progressType: 'manual' })
  goals.updateGoal(db, m.id, { manual: { percent: 42 } })
  assert.equal(goals.computeProgress(db, m).percent, 42)
})

test('数值型超额保留真实值', () => {
  const db = makeDb()
  const g = goals.createGoal(db, { title: 'g', progressType: 'numeric', numeric: { current: 15, target: 10, unit: '次' } })
  const p = goals.computeProgress(db, g)
  assert.equal(p.percent, 100)
  assert.equal(p.detail.raw, 1.5)
})

test('习惯型：当前周期打卡计数', () => {
  const db = makeDb()
  const g = goals.createGoal(db, { title: '跑步', progressType: 'habit', habit: { targetPerPeriod: 3, period: 'day' } })
  goals.checkinHabit(db, g.id, { date: todayKey(db.settings.timezone) })
  goals.checkinHabit(db, g.id, { date: todayKey(db.settings.timezone) })
  assert.equal(goals.computeProgress(db, g).percent, 66.7) // 2/3
  goals.checkinHabit(db, g.id, { date: todayKey(db.settings.timezone) })
  assert.equal(goals.computeProgress(db, g).percent, 100)
})

test('无有效分母显示待设置', () => {
  const db = makeDb()
  const g = goals.createGoal(db, { title: '空目标', progressType: 'task' })
  assert.equal(goals.computeProgress(db, g).label, '待设置')
})
