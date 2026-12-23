// 个人工作台 · 存储层
// 本地优先的 JSON 存储：原子写入、schema 版本、回收站、附件目录。
// 数据与普通 DSH 会话/聊天完全隔离，放在独立的命名目录下。
import { randomUUID } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { homedir } from 'node:os'

export const SCHEMA_VERSION = 1

export function dshHome() {
  return process.env.DSH_HOME || join(homedir(), '.dsh')
}

export function dataRoot() {
  return join(dshHome(), 'storages', 'personal-workbench')
}

export function filesDir() {
  return join(dataRoot(), 'files')
}

export function newId(prefix = 'id') {
  return `${prefix}_${randomUUID().replace(/-/g, '').slice(0, 16)}`
}

export function nowIso() {
  return new Date().toISOString()
}

const EMPTY = () => ({
  schemaVersion: SCHEMA_VERSION,
  settings: {
    theme: 'system',
    timezone: 'Asia/Shanghai',
    weekStart: 1,
    quickCaptureKey: 'Mod+K',
    remindersEnabled: true,
    aiContext: { includeTasks: true, includeEvents: true, includeGoals: true, includeInspirations: true, includeMaterials: true, includeArticles: true },
    homeModules: [
      { id: 'today3', order: 0, hidden: false },
      { id: 'todayTasks', order: 1, hidden: false },
      { id: 'timeline', order: 2, hidden: false },
      { id: 'carryover', order: 3, hidden: false },
      { id: 'continue', order: 4, hidden: false },
      { id: 'goals', order: 5, hidden: false },
      { id: 'quickNote', order: 6, hidden: false },
    ],
  },
  tasks: [],
  events: [],
  goals: [],
  inspirations: [],
  topics: [],
  materials: [],
  articles: [],
  captures: [],
  aiRuns: [],
  logs: [],
  focusSessions: [],
  platformPosts: [],
  commands: [],
  labs: [],
  decisions: [],
  incubations: [],
  libraryItems: [],
  styles: [],
  automations: [],
  automationRuns: [],
  recycle: [],
  backups: [],
})

export class Store {
  constructor(root = dataRoot()) {
    this.root = root
    this.file = join(root, 'store.json')
    this.db = null
    this._hooks = []
    this._writeQueued = false
    this._loaded = this._load()
  }

  _load() {
    if (existsSync(this.file)) {
      try {
        const parsed = JSON.parse(readFileSync(this.file, 'utf8'))
        this.db = migrate(parsed)
      } catch (err) {
        // 损坏时保留原文件并回退到空库，绝不静默清空用户数据。
        const backup = `${this.file}.corrupt-${Date.now()}`
        try { renameSync(this.file, backup) } catch { /* ignore */ }
        this.db = EMPTY()
        this.db._recoverNotice = `store.json 损坏，已保留为 ${backup}，从空库启动。`
      }
    } else {
      this.db = EMPTY()
    }
    return Promise.resolve()
  }

  async ready() {
    await this._loaded
    return this
  }

  read() {
    return this.db
  }

  onMutate(fn) {
    this._hooks.push(fn)
    return () => { this._hooks = this._hooks.filter((f) => f !== fn) }
  }

  /** 事务：同步修改后立即持久化（写排队去抖，保证进程内一致性）。 */
  mutate(fn) {
    const result = fn(this.db)
    this._scheduleWrite()
    for (const hook of this._hooks) hook(this.db)
    return result
  }

  _scheduleWrite() {
    if (this._writeQueued) return
    this._writeQueued = true
    Promise.resolve().then(() => {
      this._writeQueued = false
      this._persist()
    })
  }

  /** 变更请求完成后同步落盘并触发挂载钩子（自动备份等）。 */
  commit() {
    this._persist()
    for (const hook of this._hooks) {
      try { hook(this.db) } catch { /* ignore */ }
    }
  }

  _persist() {
    try {
      mkdirSync(dirname(this.file), { recursive: true })
      const tmp = `${this.file}.tmp`
      writeFileSync(tmp, JSON.stringify(this.db, null, 2), 'utf8')
      renameSync(tmp, this.file)
    } catch (err) {
      // 保存失败时保留内存状态，交由调用方提示重试。
      console.warn('[personal-workbench] persist failed:', err?.message)
    }
  }

  collection(name) {
    if (!Array.isArray(this.db[name])) this.db[name] = []
    return this.db[name]
  }
}

function migrate(db) {
  if (!db || typeof db !== 'object') return EMPTY()
  if (!db.schemaVersion) db.schemaVersion = 1
  // 未来版本迁移在此处逐级升迁，迁移前由 backup.js 做快照。
  const base = EMPTY()
  for (const key of Object.keys(base)) {
    if (!(key in db)) db[key] = base[key]
  }
  for (const key of Object.keys(base.settings)) {
    if (!(key in db.settings)) db.settings[key] = base.settings[key]
  }
  return db
}
