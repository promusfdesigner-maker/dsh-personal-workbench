import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Store } from '../src/host/store.js'
import * as backup from '../src/host/backup.js'
import * as tasks from '../src/host/tasks.js'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// 备份相关测试写入临时 DSH_HOME，不污染日常实例的存储目录
process.env.DSH_HOME = mkdtempSync(join(tmpdir(), 'pwb-test-home-'))

test('导出/导入往返保留对象数量与关联', () => {
  const s = new Store('/tmp/wb-test-backup-' + Math.random().toString(36).slice(2))
  const db = s.read()
  const t = tasks.createTask(db, { title: '任务', goalIds: ['g1'] })
  const exported = backup.exportData(db)
  assert.equal(exported.data.tasks.length, 1)
  // 导入到空白库
  const fresh = new Store('/tmp/wb-test-backup-fresh-' + Math.random().toString(36).slice(2))
  const res = backup.importData(fresh.read(), exported)
  assert.equal(res.ok, true)
  assert.equal(fresh.read().tasks.length, 1)
  assert.deepEqual(fresh.read().tasks[0].goalIds, ['g1'])
})

test('校验拒绝高版本与错误格式', () => {
  assert.equal(backup.validateImport({ schemaVersion: 99, tasks: [] }).ok, false)
  assert.equal(backup.validateImport({ foo: 1 }).ok, false)
  assert.equal(backup.validateImport({ schemaVersion: 1, tasks: [] }).ok, true)
})

test('回收站：软删除 → 恢复 → 永久删除', () => {
  const db = { tasks: [], events: [], goals: [], inspirations: [], topics: [], materials: [], articles: [], captures: [], logs: [], platformPosts: [], commands: [], labs: [], decisions: [], incubations: [], libraryItems: [], styles: [], recycle: [], backups: [] }
  const t = tasks.createTask(db, { title: '要删的' })
  const del = backup.softDelete(db, 'tasks', t.id)
  assert.equal(db.tasks.length, 0)
  assert.equal(db.recycle.length, 1)
  backup.restoreRecycled(db, del.recycle.recycleId)
  assert.equal(db.tasks.length, 1)
  backup.softDelete(db, 'tasks', t.id)
  backup.purgeRecycled(db, db.recycle[0].recycleId)
  assert.equal(db.recycle.length, 0)
})

test('Markdown 导出含标题与正文', () => {
  const a = { title: '标题', content: '正文', published: { platform: '公众号', url: 'https://x' } }
  const md = backup.exportArticleMarkdown(a)
  assert.ok(md.includes('# 标题'))
  assert.ok(md.includes('正文'))
  const html = backup.articleToHtml(a)
  assert.ok(html.includes('<h1>标题</h1>'))
})
