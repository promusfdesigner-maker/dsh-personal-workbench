// 个人工作台 · 存储层
// 本地优先的 JSON 存储：原子写入、schema 版本与迁移前快照、回收站、附件目录。
// 数据与普通 DSH 会话/聊天完全隔离，放在独立的命名目录下。
import { randomUUID } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { homedir } from 'node:os'

export const SCHEMA_VERSION = 2

export const QUOTE_TOPICS = [
  ['growth', '励志成长'], ['wisdom', '人生智慧'], ['philosophy', '哲学思考'], ['psychology', '心理学'], ['eastern', '东方智慧'],
  ['history', '历史名言'], ['literature', '文学经典'], ['business', '创业与商业'], ['efficiency', '时间与效率'], ['healing', '温暖治愈'],
]

export const DEFAULT_DAILY_QUOTE = () => ({
  enabled: true,
  topics: [],            // 空数组 = 全部主题
  showAuthor: true,
  showSource: true,
  includeCustom: true,
  includeBuiltin: true,
  favoritesOnly: false,
})

export const DEFAULT_AI_LETTER = () => ({
  enabled: false,        // 默认关闭；必须显式授权才会调用模型
  sources: { goals: false, tasks: false, logs: false, journal: false },
  rangeDays: 7,
})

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
    timezone: '',        // 空 = 跟随系统时区
    timezoneAuto: true,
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
    dailyQuote: DEFAULT_DAILY_QUOTE(),
    aiLetter: DEFAULT_AI_LETTER(),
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
  // ---- schema v2：每日一言 / 个人感悟 ----
  quotes: [],             // 用户自定义语录（type: 'custom'）
  quoteMeta: [],          // 对任意语录的用户元数据：收藏、隐藏、个人修订（内置语料本身只读）
  quoteDaily: [],         // 每日抽取结果（按日期保留，用于同日内跨窗口同步）
  quoteDecks: [],         // 轮换牌堆（洗牌队列，跨日保留直到一轮耗尽）
  quoteHistory: [],       // 展示历史（看过未收藏也可找回）
  reflections: [],        // 个人感悟（正式记录）
  reflectionDrafts: [],   // 自动保存的草稿
  aiLetters: [],          // 可选的 AI 寄语（当天缓存、撤回）
})

export class Store {
  constructor(root = dataRoot()) {
    this.root = root
    this.file = join(root, 'store.json')
    this.db = null
    this._hooks = []
    this._writeQueued = false
    this.lastPersistError = null
    this._loaded = this._load()
  }

  _load() {
    if (existsSync(this.file)) {
      let parsed = null
      let rawSource = ''
      try {
        rawSource = readFileSync(this.file, 'utf8')
        parsed = JSON.parse(rawSource)
      } catch (err) {
        // 损坏时保留原文件并回退到空库，绝不静默清空用户数据。
        const backup = `${this.file}.corrupt-${Date.now()}`
        try { renameSync(this.file, backup) } catch { /* ignore */ }
        this.db = EMPTY()
        this.db._recoverNotice = `store.json 损坏，已保留为 ${backup}，从空库启动。`
        return Promise.resolve()
      }
      const fromVersion = Number(parsed?.schemaVersion) || 1
      this.db = migrate(parsed)
      if (fromVersion < SCHEMA_VERSION) {
        // 自动迁移前先写一份原始数据快照，快照失败时不覆盖原文件。
        const stamp = new Date().toISOString().replace(/[:.]/g, '-')
        const dir = join(dirname(this.file), 'backups')
        const snap = join(dir, `pre-migration-v${fromVersion}-${stamp}.json`)
        try {
          mkdirSync(dir, { recursive: true })
          // 保存“迁移前”的原始字节：migrate() 会原地补全 parsed，必须在它之前留存。
          writeFileSync(snap, rawSource, 'utf8')
          this.db._migration = { fromVersion, toVersion: SCHEMA_VERSION, snapshot: snap, migratedAt: nowIso() }
          if (!this._persist()) throw new Error(this.lastPersistError || 'persist failed')
          delete this.db._migration
          this._persist()
        } catch (err) {
          console.warn('[personal-workbench] migration snapshot failed:', err?.message)
          this._migrationError = err?.message || String(err)
          this.db._recoverNotice = `数据迁移前快照失败（${this._migrationError}），已保留原文件，修改可能无法保存。`
        }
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

  /** 变更请求完成后同步落盘并触发挂载钩子（自动备份等）。写失败抛 503，调用方负责回滚内存。 */
  commit() {
    if (!this._persist()) {
      const err = new Error('保存失败：无法写入本地数据，请检查磁盘空间或目录权限后重试。')
      err.status = 503
      err.code = 'STORE_WRITE_FAILED'
      throw err
    }
    for (const hook of this._hooks) {
      try { hook(this.db) } catch { /* ignore */ }
    }
  }

  _persist() {
    if (this._migrationError && existsSync(this.file)) {
      this.lastPersistError = this._migrationError
      return false
    }
    try {
      mkdirSync(dirname(this.file), { recursive: true })
      const tmp = `${this.file}.tmp`
      writeFileSync(tmp, JSON.stringify(this.db, null, 2), 'utf8')
      renameSync(tmp, this.file)
      this.lastPersistError = null
      return true
    } catch (err) {
      // 保存失败时保留内存状态，交由调用方回滚/提示重试。
      this.lastPersistError = err?.message || String(err)
      console.warn('[personal-workbench] persist failed:', this.lastPersistError)
      return false
    }
  }

  collection(name) {
    if (!Array.isArray(this.db[name])) this.db[name] = []
    return this.db[name]
  }
}

/** 逐级迁移（纯函数、不落盘）：v1 → v2 只补新集合与新设置，旧集合、布局与显式时区值原样保留。 */
export function migrate(db) {
  if (!db || typeof db !== 'object' || Array.isArray(db)) return EMPTY()
  const base = EMPTY()
  const fromVersion = Number(db.schemaVersion) || 1
  if (!db.schemaVersion) db.schemaVersion = 1
  if (!db.settings || typeof db.settings !== 'object' || Array.isArray(db.settings)) db.settings = {}
  const hadTimezone = Object.prototype.hasOwnProperty.call(db.settings, 'timezone')
  const oldTimezone = db.settings.timezone
  for (const key of Object.keys(base)) {
    if (!(key in db)) db[key] = base[key]
  }
  for (const key of Object.keys(base.settings)) {
    if (!(key in db.settings)) db.settings[key] = base.settings[key]
  }
  // 嵌套设置做字段级合并，保留用户已有值
  db.settings.aiContext = { ...base.settings.aiContext, ...(db.settings.aiContext && typeof db.settings.aiContext === 'object' ? db.settings.aiContext : {}) }
  const dq = db.settings.dailyQuote && typeof db.settings.dailyQuote === 'object' ? db.settings.dailyQuote : {}
  db.settings.dailyQuote = { ...base.settings.dailyQuote, ...dq, topics: Array.isArray(dq.topics) ? dq.topics.filter((t) => QUOTE_TOPICS.some(([k]) => k === t)) : [] }
  const al = db.settings.aiLetter && typeof db.settings.aiLetter === 'object' ? db.settings.aiLetter : {}
  db.settings.aiLetter = { ...base.settings.aiLetter, ...al, sources: { ...base.settings.aiLetter.sources, ...(al.sources && typeof al.sources === 'object' ? al.sources : {}), journal: al.sources?.journal === true } }
  if (fromVersion < 2) {
    // 旧版本没有“跟随系统”选项：显式（含旧默认 Asia/Shanghai）的值保留，仅缺省/空值改为跟随系统。
    if (hadTimezone && typeof oldTimezone === 'string' && oldTimezone.trim()) {
      db.settings.timezoneAuto = false
    } else {
      db.settings.timezone = ''
      db.settings.timezoneAuto = true
    }
  }
  // 月历与周视图固定从周一开始（2026-12 月历：周二 12-01 位于第一行第二列）。
  // 旧版本若存过 weekStart=0（周日），统一归为 1，确保设置值与显示一致。
  db.settings.weekStart = 1
  if (!db.schemaVersion || db.schemaVersion < SCHEMA_VERSION) db.schemaVersion = SCHEMA_VERSION
  return db
}
