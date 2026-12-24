// 个人工作台 · 备份/恢复、回收站、Markdown 导出、自动备份
import { mkdirSync, readFileSync, writeFileSync, readdirSync, existsSync, cpSync, statSync, renameSync } from 'node:fs'
import { join, basename } from 'node:path'
import { newId, nowIso, SCHEMA_VERSION, filesDir, dataRoot, migrate } from './store.js'
import { ensureCollections, reconcileToday } from './quotes.js'

const BACKUP_DIR = () => join(dataRoot(), 'backups')

export function backupDir() { return BACKUP_DIR() }

/** 校验一段数据是否是可导入的工作台数据。 */
export function validateImport(data) {
  if (!data || typeof data !== 'object') return { ok: false, error: '数据格式错误' }
  if (!data.schemaVersion || !Array.isArray(data.tasks)) return { ok: false, error: '不是有效的工作台数据' }
  if (data.schemaVersion > SCHEMA_VERSION) return { ok: false, error: `数据版本 ${data.schemaVersion} 高于当前支持版本 ${SCHEMA_VERSION}` }
  if (data.schemaVersion < 1 || !Number.isFinite(Number(data.schemaVersion))) return { ok: false, error: '数据版本无效' }
  return { ok: true }
}

const NEW_COLLECTIONS = ['quotes', 'quoteMeta', 'quoteDaily', 'quoteDecks', 'quoteHistory', 'reflections', 'reflectionDrafts', 'aiLetters']

/** 统计导入预览。 */
export function importPreview(data) {
  const count = (k) => (Array.isArray(data[k]) ? data[k].length : 0)
  return {
    schemaVersion: data.schemaVersion,
    counts: {
      tasks: count('tasks'), events: count('events'), goals: count('goals'),
      inspirations: count('inspirations'), topics: count('topics'), materials: count('materials'),
      articles: count('articles'), captures: count('captures'), logs: count('logs'),
      labs: count('labs'), decisions: count('decisions'), incubations: count('incubations'),
      libraryItems: count('libraryItems'), styles: count('styles'),
      quotes: count('quotes'), quoteHistory: count('quoteHistory'), reflections: count('reflections'),
      reflectionDrafts: count('reflectionDrafts'), quoteMeta: count('quoteMeta'), quoteDaily: count('quoteDaily'), aiLetters: count('aiLetters'),
    },
  }
}

/** 完整导出（不含凭据；本插件不保存凭据）。 */
export function exportData(db) {
  const copy = JSON.parse(JSON.stringify(db))
  delete copy.backups
  delete copy._recoverNotice
  delete copy._migration
  return { schemaVersion: copy.schemaVersion || SCHEMA_VERSION, exportedAt: nowIso(), data: copy }
}

/** 导入：先校验、自动备份当前数据，再整体替换（保留 settings 主题等可合并）。 */
export function importData(db, payload, opts = {}) {
  const data = payload?.data || payload
  const valid = validateImport(data)
  if (!valid.ok) return valid
  const before = exportData(db)
  const backupName = createBackupFile(before.data, 'pre-import')
  // 合并：保留当前主题偏好（以及迁移提示），其余用导入内容。旧版本备份先补齐到当前 schema。
  const keepSettings = db.settings
  let migrated
  if (Number(data.schemaVersion) < SCHEMA_VERSION) migrated = migrate(JSON.parse(JSON.stringify(data)))
  else migrated = JSON.parse(JSON.stringify(data))
  for (const key of Object.keys(db)) delete db[key]
  Object.assign(db, migrated)
  if (opts.keepTheme !== false && keepSettings?.theme) db.settings.theme = keepSettings.theme
  db.backups = db.backups || []
  ensureCollections(db)
  reconcileToday(db)
  db._recoverNotice = null
  return { ok: true, preview: importPreview(data), importedVersion: Number(data.schemaVersion) || 1, backupCreated: backupName }
}

/** 创建备份文件，返回文件名。 */
export function createBackup(db, label = 'manual') {
  const snapshot = JSON.parse(JSON.stringify(db))
  delete snapshot.backups
  delete snapshot._recoverNotice
  return createBackupFile(snapshot, label)
}

function createBackupFile(snapshot, label) {
  const dir = backupDir()
  mkdirSync(dir, { recursive: true })
  const name = `backup-${new Date().toISOString().replace(/[:.]/g, '-')}-${label}.json`
  writeFileSync(join(dir, name), JSON.stringify(snapshot, null, 2), 'utf8')
  // 附件目录一并备份
  try {
    if (existsSync(filesDir())) cpSync(filesDir(), join(dir, name.replace('.json', '-files')), { recursive: true })
  } catch { /* 附件目录缺失时忽略 */ }
  pruneBackups(dir, 20)
  return name
}

function pruneBackups(dir, keep) {
  try {
    const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort().reverse()
    for (const f of files.slice(keep)) {
      try { renameSync(join(dir, f), join(dir, `${f}.pruned`)) } catch { /* ignore */ }
    }
  } catch { /* ignore */ }
}

export function listBackups() {
  const dir = backupDir()
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json') && !f.endsWith('.pruned'))
    .map((f) => ({ name: f, size: statSync(join(dir, f)).size, path: join(dir, f) }))
    .sort((a, b) => b.name.localeCompare(a.name))
}

export function readBackup(name) {
  const dir = backupDir()
  const safe = basename(String(name || ''))
  const p = join(dir, safe)
  if (!safe.endsWith('.json') || !existsSync(p)) return null
  return JSON.parse(readFileSync(p, 'utf8'))
}

export function restoreBackup(db, name) {
  const data = readBackup(name)
  if (!data) return { ok: false, error: '备份不存在' }
  return importData(db, { data }, { keepTheme: false })
}

// ---------------------------------------------------------------------------
// 回收站
// ---------------------------------------------------------------------------

const COLLECTIONS = ['tasks', 'events', 'goals', 'inspirations', 'topics', 'materials', 'articles', 'captures', 'logs', 'platformPosts', 'commands', 'labs', 'decisions', 'incubations', 'libraryItems', 'styles', 'quotes', 'reflections']

export function softDelete(db, kind, id) {
  if (!COLLECTIONS.includes(kind)) return { ok: false, error: '未知类型' }
  const coll = db[kind]
  if (!Array.isArray(coll)) return { ok: false, error: '未知类型' }
  const idx = coll.findIndex((x) => x.id === id)
  if (idx < 0) return { ok: false, error: '对象不存在' }
  const [obj] = coll.splice(idx, 1)
  db.recycle = Array.isArray(db.recycle) ? db.recycle : []
  db.recycle.push({ recycleId: newId('rc'), kind, object: obj, deletedAt: nowIso() })
  if (kind === 'quotes' || kind === 'reflections') reconcileToday(db)
  return { ok: true, recycle: db.recycle[db.recycle.length - 1] }
}

export function restoreRecycled(db, recycleId) {
  const idx = db.recycle.findIndex((r) => r.recycleId === recycleId)
  if (idx < 0) return { ok: false, error: '回收站条目不存在' }
  const entry = db.recycle[idx]
  if (!COLLECTIONS.includes(entry.kind) || !Array.isArray(db[entry.kind])) return { ok: false, error: '回收站条目的类型无法恢复' }
  const obj = entry.object
  if (!obj || typeof obj !== 'object' || (obj.id && db[entry.kind].some((x) => x.id === obj.id))) return { ok: false, error: '同一条记录已存在，未重复恢复' }
  db.recycle.splice(idx, 1)
  db[entry.kind].push(obj)
  if (entry.kind === 'quotes' || entry.kind === 'reflections') reconcileToday(db)
  return { ok: true, object: entry.object }
}

export function purgeRecycled(db, recycleId) {
  const idx = db.recycle.findIndex((r) => r.recycleId === recycleId)
  if (idx < 0) return { ok: false, error: '回收站条目不存在' }
  db.recycle.splice(idx, 1)
  return { ok: true }
}

export function emptyRecycle(db) {
  db.recycle = []
  return { ok: true }
}

// ---------------------------------------------------------------------------
// Markdown / HTML 导出
// ---------------------------------------------------------------------------

export function exportArticleMarkdown(article) {
  const title = article.title || '未命名'
  const meta = [
    `# ${title}`,
    '',
    `> 导出时间：${nowIso()}`,
    article.published?.platform ? `> 发布平台：${article.published.platform}` : '',
    article.published?.url ? `> 链接：${article.published.url}` : '',
    '',
  ].filter((l, i) => i === 0 || i === 1 || l).join('\n')
  return meta + '\n' + (article.content || '')
}

export function articleToHtml(article) {
  const md = exportArticleMarkdown(article)
  // 轻量 Markdown → HTML（标题/列表/引用/代码块/段落/加粗/斜体/图片）
  let lines = md.split('\n')
  let html = ''
  let list = null
  let code = false
  const flushList = () => { if (list) { html += `</${list}>`; list = null } }
  for (const line of lines) {
    if (/^```/.test(line)) { flushList(); code = !code; html += code ? '<pre><code>' : '</code></pre>'; continue }
    if (code) { html += escapeHtml(line) + '\n'; continue }
    if (/^#{1,6}\s/.test(line)) { flushList(); const n = line.match(/^#+/)[0].length; html += `<h${n}>${inline(line.slice(n).trim())}</h${n}>`; continue }
    if (/^>\s?/.test(line)) { flushList(); html += `<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`; continue }
    if (/^[-*]\s/.test(line)) { if (list !== 'ul') { flushList(); html += '<ul>'; list = 'ul' } html += `<li>${inline(line.replace(/^[-*]\s/, ''))}</li>`; continue }
    if (/^\d+\.\s/.test(line)) { if (list !== 'ol') { flushList(); html += '<ol>'; list = 'ol' } html += `<li>${inline(line.replace(/^\d+\.\s/, ''))}</li>`; continue }
    flushList()
    if (line.trim()) html += `<p>${inline(line)}</p>`
  }
  flushList()
  return `<!doctype html><html lang="zh"><head><meta charset="utf-8"><title>${escapeHtml(article.title || '未命名')}</title><style>body{font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;line-height:1.8;max-width:720px;margin:40px auto;padding:0 24px;color:#29332F}blockquote{border-left:3px solid #638574;margin:0;padding-left:16px;color:#69756F}</style></head><body>${html}</body></html>`
}

function inline(s) {
  return escapeHtml(s)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// ---------------------------------------------------------------------------
// 自动备份：显著变更后节流创建
// ---------------------------------------------------------------------------

export function attachAutoBackup(store, { intervalMs = 5 * 60 * 1000, threshold = 30 } = {}) {
  let count = 0
  let lastBackup = 0
  const off = store.onMutate(() => {
    count++
    const now = Date.now()
    if (count >= threshold || (now - lastBackup > intervalMs && count > 0)) {
      count = 0
      lastBackup = now
      try { createBackup(store.read(), 'auto') } catch { /* ignore */ }
    }
  })
  return off
}
