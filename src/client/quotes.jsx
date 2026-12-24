// 每日一言 / 个人感悟 / 灵感池联动 —— 共享 UI 组件
// 首页一言行、详情抽屉、感悟编辑器、转入灵感预览、来源追溯与 AI 解读。
import React from 'react'
import { useWorkbench } from './store.jsx'
import { Icon, Button, Checkbox, Tag, Modal, Input, Textarea, Field, Empty } from './components.jsx'
import { api } from './api.js'

const h = React.createElement

// ---------------------------------------------------------------------------
// 常量与小工具
// ---------------------------------------------------------------------------

export const TOPIC_LABEL = {
  growth: '励志成长', wisdom: '人生智慧', philosophy: '哲学思考', psychology: '心理学', eastern: '东方智慧',
  history: '历史名言', literature: '文学经典', business: '创业与商业', efficiency: '时间与效率', healing: '温暖治愈',
}
export const TOPIC_KEYS = Object.keys(TOPIC_LABEL)
export const AI_SOURCE_LABEL = { goals: '近期目标', tasks: '任务进展', logs: '工作复盘', journal: '私人日记' }

const pad2 = (n) => String(n).padStart(2, '0')

export function fmtDateTime(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return String(iso).replace('T', ' ').slice(0, 16)
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}
export function fmtDay(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return String(iso).slice(0, 10)
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}
export function fmtTime(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

/** 署名：优先使用语录自带 signature，去掉前置破折号；缺省用 作者《作品》。 */
export function quoteSignature(q) {
  if (!q) return ''
  const raw = String(q.signature || '').replace(/^——\s*/, '').trim()
  if (raw) return raw
  const a = String(q.author || '').trim()
  const w = String(q.work || '').replace(/^[《〈]|[》〉]$/g, '').trim()
  if (a && w) return `${a}《${w}》`
  return a || (w ? `《${w}》` : '')
}
export function signatureDisplay(q) {
  const s = quoteSignature(q)
  return s ? `—— ${s}` : ''
}
/** 首页署名：遵守 showAuthor（隐藏署名）与 showSource（仅作者）。 */
export function homeSignature(q, settings) {
  if (!q) return ''
  if (settings && settings.showAuthor === false) return ''
  if (settings && settings.showSource === false) return String(q.author || '').trim()
  return quoteSignature(q)
}
export function quoteTypeLabel(q) {
  return q?.type === 'custom' ? '个人语录' : '公版典籍'
}
export function quoteIdOf(q) {
  return q?.quoteId || q?.id || ''
}

/** 复制文本：默认「正文 + 作者 + 作品」，绝不包含个人感悟。 */
export function copyTextOfQuote(q, mode = 'full') {
  const text = String(q?.text || '')
  if (mode === 'body') return text
  const sig = quoteSignature(q)
  return sig ? `${text}\n—— ${sig}` : text
}

/** 复制到剪贴板；navigator.clipboard 失败时退回 textarea + execCommand。 */
export async function writeClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch { /* fall through */ }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '-1000px'
    ta.style.left = '-1000px'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.focus(); ta.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { ok = false }
    document.body.removeChild(ta)
    return ok
  } catch { return false }
}

export function goQuotesLibrary(navigate, action) {
  try {
    localStorage.setItem('pwb.libraryTab', 'quotes')
    if (action === 'add') localStorage.setItem('pwb.quotesAdd', '1')
  } catch { /* ignore */ }
  navigate?.('library', { tab: 'quotes' })
}
export function goReflectionsLibrary(navigate) {
  try { localStorage.setItem('pwb.libraryTab', 'reflections') } catch { /* ignore */ }
  navigate?.('library', { tab: 'reflections' })
}
export function goSettingsDaily(navigate) {
  try { localStorage.setItem('pwb.settingsFocus', 'dailyQuote') } catch { /* ignore */ }
  navigate?.('settings')
}
export function focusInspiration(navigate, id) {
  if (!id) return
  try {
    localStorage.setItem('pwb.inspirationFocus', id)
    localStorage.setItem('pwb.creationTab', 'inspirations')
  } catch { /* ignore */ }
  navigate?.('creation', { tab: 'inspirations' })
}

function truncate(s, n = 70) {
  const t = String(s || '').replace(/\s+/g, ' ').trim()
  return t.length > n ? t.slice(0, n) + '…' : t
}

function focusableIn(root) {
  if (!root) return []
  return [...root.querySelectorAll('a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')]
    .filter((el) => el.offsetParent !== null || el === document.activeElement)
}

// ---------------------------------------------------------------------------
// 首页：每日一言行（日期下、副标题旁；无卡片/边框/底板）
// ---------------------------------------------------------------------------

export function DailyQuoteBar({ dq, setDq, reloadQuote, navigate, onOpen, onWrite, onQuoteChanged }) {
  const { state, pushToast, refresh } = useWorkbench()
  const [fading, setFading] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [fav, setFav] = React.useState(false)
  const [expanded, setExpanded] = React.useState(false)
  const [letterDone, setLetterDone] = React.useState(false)
  const [letterBusy, setLetterBusy] = React.useState(false)
  const [letterCheck, setLetterCheck] = React.useState(0)

  const quote = dq?.quote || null
  const quoteId = quoteIdOf(quote)
  const text = String(quote?.text || '')
  const dqs = dq?.settings || (state && state.settings && state.settings.dailyQuote) || {}
  const sig = homeSignature(quote, dqs)
  const aiCfg = state?.settings?.aiLetter || null
  const aiKey = JSON.stringify(aiCfg || null)
  const ai = React.useMemo(() => { try { return JSON.parse(aiKey) || null } catch { return null } }, [aiKey])

  React.useEffect(() => {
    setFav(!!(dq?.quoteDetail?.favorite))
    setExpanded(false)
  }, [quoteId, dq?.date])

  // 当天首次展示：仅在 AI 寄语已开启、已授权来源且用户未手动换句时检查/生成一次。
  // 用 localStorage 记录 date+授权指纹，避免刷新反复请求；失败时保留本地句。
  React.useEffect(() => {
    if (!dq?.enabled || !quoteId) { setLetterDone(false); return }
    if (!ai || ai.enabled !== true) { setLetterDone(false); return }
    const hasSource = ['goals', 'tasks', 'logs', 'journal'].some((k) => ai.sources && ai.sources[k] === true)
    if (!hasSource) { setLetterDone(false); return }
    let cancelled = false
    ;(async () => {
      try {
        const st = await api.aiLetterStatus(dq.date)
        if (cancelled) return
        const done = !!(st && st.status === 'done' && st.letter && st.letter.text)
        setLetterDone(done)
        if (dq.manual) return
        if (done) {
          if (dq.engine !== 'ai' || !dq.aiLetter || !dq.aiLetter.text) reloadQuote?.()
          return
        }
        if (!st || st.status !== 'idle') return
        let key = 'pwb.dailyQuote.aiAuto.' + dq.date
        let stamp = ''
        try { stamp = localStorage.getItem(key) || '' } catch { /* ignore */ }
        const mine = aiKey + '|' + dq.date
        if (stamp === mine) return
        try { localStorage.setItem(key, mine) } catch { /* ignore */ }
        const generationId = 'lg_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8)
        const r = await api.aiLetterGenerate({ date: dq.date, generationId })
        if (cancelled) return
        if (r && r.letter && r.letter.text && (r.status === 'done' || r.ok)) reloadQuote?.()
      } catch { /* 本地句继续展示，不阻塞 */ }
    })()
    return () => { cancelled = true }
  }, [dq?.date, dq?.manual, dq?.engine, dq?.aiLetter && dq.aiLetter.id, dq?.enabled, quoteId, aiKey, letterCheck])

  // 跨零点 / 休眠恢复 / 重新聚焦：重新拉取 /quotes/today（服务端按工作台时区计算日期）
  React.useEffect(() => {
    const check = () => {
      if (document.hidden) return
      reloadQuote?.()
    }
    const onVis = () => { if (!document.hidden) reloadQuote?.() }
    window.addEventListener('focus', check)
    document.addEventListener('visibilitychange', onVis)
    const timer = setInterval(check, 60000)
    return () => {
      window.removeEventListener('focus', check)
      document.removeEventListener('visibilitychange', onVis)
      clearInterval(timer)
    }
  }, [reloadQuote])

  if (!dq) return null
  const settingsDisabled = state?.settings?.dailyQuote && state.settings.dailyQuote.enabled === false
  if (dq.enabled === false || settingsDisabled) return null

  const openDrawer = () => onOpen?.(quoteId)
  const btnStop = (fn) => (e) => { e.stopPropagation(); fn(e) }

  const switchNext = async (e) => {
    e?.stopPropagation?.()
    if (busy) return
    setBusy(true); setFading(true)
    try {
      const t0 = Date.now()
      const res = await api.quotesNext({})
      const wait = Math.max(0, 130 - (Date.now() - t0))
      if (wait) await new Promise((r) => setTimeout(r, wait))
      if (res && res.quote) {
        setDq(res); setExpanded(false)
        onQuoteChanged?.(res)
        try { localStorage.removeItem('pwb.dailyQuote.aiAuto.' + res.date) } catch { /* ignore */ }
      } else pushToast('暂时没有可切换的语录', 'info')
    } catch (err) {
      pushToast(err.message || '换一句失败', 'error')
    }
    setFading(false); setBusy(false)
  }

  const toggleFav = async () => {
    if (!quoteId) return
    try {
      const r = await api.quoteFavorite(quoteId, !fav)
      setFav(!!r.favorite)
      pushToast(r.favorite ? '已收藏' : '已取消收藏', 'success')
      onQuoteChanged?.()
      refresh(true)
    } catch (err) { pushToast(err.message || '收藏失败', 'error') }
  }

  const doCopy = async () => {
    const ok = await writeClipboard(copyTextOfQuote(quote, 'full'))
    pushToast(ok ? '已复制' : '复制失败，请打开详情手动复制', ok ? 'success' : 'error')
  }

  const restoreLetter = async () => {
    if (letterBusy) return
    setLetterBusy(true)
    try {
      await api.aiLetterRestore({ date: dq.date })
      pushToast('已换回 AI 寄语', 'success')
      await reloadQuote?.()
    } catch (err) { pushToast(err.message || '换回失败', 'error') }
    setLetterBusy(false)
  }

  // 当前偏好无候选：给出调整偏好 / 添加语录入口（不放宽筛选）
  if (!quote) {
    return h('div', { className: 'pwb-dq pwb-dq-empty', 'data-pwb': 'daily-quote-empty' },
      h('span', null, '今天还没有可展示的语录（当前偏好没有候选）。'),
      h('button', { type: 'button', className: 'pwb-q-linkbtn', 'data-pwb': 'dq-adjust', onClick: () => goSettingsDaily(navigate) }, '调整偏好'),
      h('button', { type: 'button', className: 'pwb-q-linkbtn', 'data-pwb': 'dq-add', onClick: () => goQuotesLibrary(navigate, 'add') }, '添加语录'),
    )
  }

  const longText = text.length > 68 || text.split('\n').length > 2
  const clamped = longText && !expanded
  const aiText = dq.engine === 'ai' && dq.aiLetter && dq.aiLetter.text ? String(dq.aiLetter.text) : ''
  const showRestore = !!dq.manual && letterDone

  return h('div', { className: 'pwb-dq' + (aiText ? ' has-ai' : ''), 'data-pwb': 'daily-quote', 'data-manual': dq.manual ? '1' : '0', 'data-engine': dq.engine || 'local' },
    h('div', { className: 'pwb-dq-main', 'data-fading': fading ? '1' : '0' },
      h('div', { className: 'pwb-dq-quote' },
        h('div', {
          className: 'pwb-dq-line' + (clamped ? ' is-clamped' : ''),
          role: 'button', tabIndex: 0,
          'aria-label': '查看语录详情：' + text,
          title: '查看语录详情',
          'data-pwb': 'dq-text',
          onClick: openDrawer,
          onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer() } },
        },
          h('span', { className: 'pwb-dq-text' }, '“' + text + '”'),
          sig ? h('span', { className: 'pwb-dq-sig' }, '—— ' + sig) : null,
        ),
        longText ? h('button', {
          type: 'button', className: 'pwb-q-linkbtn pwb-dq-toggle', 'aria-expanded': expanded ? 'true' : 'false',
          onClick: (e) => { e.stopPropagation(); setExpanded((v) => !v) },
        }, expanded ? '收起' : '展开全文') : null,
      ),
      aiText ? h('div', { className: 'pwb-dq-ai', 'data-pwb': 'dq-ai-letter' },
        h('span', { className: 'pwb-dq-ai-label' }, h(Icon, { name: 'spark', size: 11 }), 'AI 寄语'),
        h('span', { className: 'pwb-dq-ai-text' }, aiText),
        dq.aiLetter && dq.aiLetter.model ? h('span', { className: 'pwb-dq-ai-model' }, dq.aiLetter.model) : null,
      ) : null,
      showRestore ? h('div', { className: 'pwb-dq-restore' },
        h('span', null, '今天已生成过 AI 寄语。'),
        h('button', { type: 'button', className: 'pwb-q-linkbtn', 'data-pwb': 'dq-restore', onClick: restoreLetter, disabled: letterBusy }, letterBusy ? '换回中…' : '换回 AI 寄语'),
      ) : null,
    ),
    h('div', { className: 'pwb-dq-actions', 'data-pwb': 'dq-actions' },
      h(Button, { size: 'sm', variant: 'ghost', icon: 'refresh', 'aria-label': '换一句', title: '换一句', 'data-pwb': 'dq-next', onClick: switchNext, disabled: busy }),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'heart', 'aria-label': fav ? '取消收藏' : '收藏', title: fav ? '取消收藏' : '收藏', 'data-pwb': 'dq-fav', onClick: toggleFav, style: fav ? { color: 'var(--pwb-danger)' } : undefined }),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'copy', 'aria-label': '复制语录', title: '复制语录（正文 + 作者 + 作品）', 'data-pwb': 'dq-copy', onClick: doCopy }),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'pen', 'aria-label': '写感悟', title: '写感悟', 'data-pwb': 'dq-write', onClick: (e) => { e.stopPropagation(); onWrite?.(quoteId) } }),
    ),
  )
}

// ---------------------------------------------------------------------------
// 右侧语录详情抽屉
// ---------------------------------------------------------------------------

export function QuoteDrawer({ quoteId, quoteSnapshot: snapProp, startWriting, onClose, navigate, onQuoteChanged, showPrior, onWriteAnother }) {
  const { state, pushToast, refresh, aiStatus } = useWorkbench()
  const [detail, setDetail] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [loadErr, setLoadErr] = React.useState('')
  const [snapshotOnly, setSnapshotOnly] = React.useState(false)
  const [favorite, setFavorite] = React.useState(false)
  const [copyMode, setCopyMode] = React.useState('full')
  const [mode, setMode] = React.useState(startWriting ? 'write' : 'view')
  const [editingId, setEditingId] = React.useState(null)
  const [confirmDel, setConfirmDel] = React.useState(null)
  const [convert, setConvert] = React.useState(null)
  const [notice, setNotice] = React.useState(null)
  const [priorOpen, setPriorOpen] = React.useState(!!showPrior)
  const [reloadKey, setReloadKey] = React.useState(0)
  const [histOpen, setHistOpen] = React.useState(false)
  const [draftDel, setDraftDel] = React.useState(null)
  const sheetRef = React.useRef(null)
  const closeRef = React.useRef(onClose)
  closeRef.current = onClose
  const snapText = snapProp && snapProp.text ? snapProp.text : ''

  const load = React.useCallback(async () => {
    setLoading(true); setLoadErr('')
    let det = null
    let snapOnly = false
    try {
      det = await api.quoteDetail(quoteId)
    } catch (err) {
      if (snapText) {
        try {
          const [rr, dr] = await Promise.all([api.reflections({ quoteId }), api.reflectionDrafts(quoteId)])
          det = { quote: snapProp, favorite: false, hidden: false, reflections: rr.items || [], drafts: dr.items || [], history: [], quoteExists: false }
          snapOnly = true
        } catch { setLoadErr(err.message || '加载失败') }
      } else setLoadErr(err.message || '加载失败')
    }
    if (det) {
      const q = det.quote || snapProp || {}
      setDetail({ ...det, quote: q })
      setFavorite(!!det.favorite)
      setSnapshotOnly(snapOnly || det.quoteExists === false)
    }
    setLoading(false)
  }, [quoteId, snapText])

  React.useEffect(() => { load() }, [load, reloadKey])

  // 焦点管理与 Esc / Tab 约束
  React.useEffect(() => {
    const previous = document.activeElement
    const onKey = (e) => {
      // 有嵌套弹窗时交给弹窗自己处理 Esc / Tab
      if (document.querySelector('.pwb-modal-mask')) return
      if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); closeRef.current?.(); return }
      if (e.key === 'Tab') {
        const root = sheetRef.current
        if (!root) return
        const els = focusableIn(root)
        if (!els.length) { e.preventDefault(); root.focus(); return }
        const first = els[0]; const last = els[els.length - 1]
        if (e.shiftKey && (document.activeElement === first || document.activeElement === root)) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey, true)
    const t = setTimeout(() => {
      const root = sheetRef.current
      if (!root) return
      if (root.contains(document.activeElement)) return
      if (mode === 'write' || mode === 'edit') {
        const ta = root.querySelector('textarea')
        if (ta) { try { ta.focus() } catch { /* ignore */ } ; return }
      }
      try { root.focus() } catch { /* ignore */ }
    }, 40)
    return () => {
      document.removeEventListener('keydown', onKey, true)
      clearTimeout(t)
      if (previous && previous.focus && document.contains(previous)) { try { previous.focus() } catch { /* ignore */ } }
    }
    // 仅首次挂载时绑定；mode 变化时下面另有聚焦逻辑
  }, [])

  React.useEffect(() => {
    if (mode !== 'write' && mode !== 'edit') return
    const t = setTimeout(() => {
      const root = sheetRef.current
      const ta = root && root.querySelector('textarea')
      if (ta && !root.contains(document.activeElement)) { try { ta.focus() } catch { /* ignore */ } }
    }, 30)
    return () => clearTimeout(t)
  }, [mode, editingId])

  const reload = () => setReloadKey((k) => k + 1)
  const changed = () => { onQuoteChanged?.() }

  const quote = detail?.quote || snapProp || {}
  const qid = quoteIdOf(quote) || quoteId
  const sig = quoteSignature(quote)
  const reflections = ((detail && detail.reflections) || []).slice().sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
  const drafts = (detail && detail.drafts) || []
  const newDraft = drafts.find((d) => !d.editingReflectionId)
  const history = (detail && detail.history) || []
  const materials = state?.materials || []

  const openInspiration = (id) => {
    if (!id) return
    closeRef.current?.()
    focusInspiration(navigate, id)
  }

  const toggleFav = async () => {
    if (snapshotOnly) { pushToast('原语录已删除，无法收藏快照', 'info'); return }
    try {
      const r = await api.quoteFavorite(qid, !favorite)
      setFavorite(!!r.favorite)
      pushToast(r.favorite ? '已收藏' : '已取消收藏', 'success')
      changed(); refresh(true)
    } catch (err) { pushToast(err.message || '收藏失败', 'error') }
  }

  const doCopy = async () => {
    const ok = await writeClipboard(copyTextOfQuote(quote, copyMode))
    pushToast(ok ? (copyMode === 'body' ? '已复制正文' : '已复制（正文 + 作者 + 作品）') : '复制失败，请手动选择文本复制', ok ? 'success' : 'error')
  }

  const startEdit = (r) => { setEditingId(r.id); setMode('edit'); setPriorOpen(false) }
  const startWrite = () => { setEditingId(null); setMode('write'); setPriorOpen(false) }

  const afterSaved = () => {
    setMode('view'); setEditingId(null); reload(); changed(); refresh(true)
  }

  const doDeleteReflection = async () => {
    const r = confirmDel
    setConfirmDel(null)
    if (!r) return
    try {
      const res = await api.reflectionDelete(r.id)
      pushToast('已删除感悟', 'success')
      if (res && Array.isArray(res.linked) && res.linked.length) {
        setNotice({ linked: res.linked })
        pushToast('相关灵感副本保留', 'info')
      }
      if (editingId === r.id) { setMode('view'); setEditingId(null) }
      reload(); changed(); refresh(true)
    } catch (err) { pushToast(err.message || '删除失败', 'error') }
  }

  const discardDraft = async (d) => {
    try {
      await api.reflectionDraftDelete(d.id)
      pushToast('已丢弃草稿', 'success')
      reload()
    } catch (err) { pushToast(err.message || '丢弃失败', 'error') }
    setDraftDel(null)
  }

  const resumeDraft = (d) => {
    if (d.editingReflectionId) { setEditingId(d.editingReflectionId); setMode('edit') }
    else { setEditingId(null); setMode('write') }
  }

  const onConverted = () => { reload(); changed(); refresh(true) }
  const onConvertContinue = () => { setConvert(null); setEditingId(null); setMode('write') }

  const drawer = (
    h('div', {
      className: 'pwb-q-drawer-mask', 'data-window-drag-exclude': '',
      onMouseDown: (e) => { if (e.target === e.currentTarget) closeRef.current?.() },
    },
      h('aside', {
        className: 'pwb-q-drawer', role: 'dialog', 'aria-modal': 'true', 'aria-label': '语录详情', tabIndex: -1, ref: sheetRef,
        'data-pwb': 'quote-drawer',
      },
        h('div', { className: 'pwb-q-drawer-head' },
          h('div', { className: 'pwb-q-drawer-title' }, h(Icon, { name: 'quote', size: 15 }), '每日一言'),
          h('div', { className: 'pwb-q-row', style: { gap: 6 } },
            h(Button, { size: 'sm', variant: 'ghost', 'aria-label': favorite ? '取消收藏' : '收藏', title: favorite ? '取消收藏' : '收藏', icon: 'heart', onClick: toggleFav, style: favorite ? { color: 'var(--pwb-danger)' } : undefined }, favorite ? '已收藏' : '收藏'),
            h(Button, { size: 'sm', variant: 'ghost', icon: 'close', 'aria-label': '关闭详情', title: '关闭（Esc）', 'data-pwb': 'drawer-close', onClick: () => closeRef.current?.() }),
          ),
        ),
        h('div', { className: 'pwb-q-drawer-body pwb-scroll-thin' },
          loading && !detail ? h('div', { className: 'pwb-q-loading' }, '加载中…') : null,
          loadErr && !detail ? h('div', { className: 'pwb-form-error' }, loadErr) : null,
          detail ? h(React.Fragment, null,
            snapshotOnly ? h('div', { className: 'pwb-q-banner' }, '原语录已删除，以下为记录时保存的原文快照；你的感悟仍可查看和编辑。') : null,
            h('div', { className: 'pwb-q-detail-quote' },
              h('blockquote', { className: 'pwb-q-bigquote' }, '“' + quote.text + '”'),
              sig ? h('div', { className: 'pwb-q-detail-sig' }, '—— ' + sig) : null,
              h('div', { className: 'pwb-q-tags' },
                h(Tag, { tone: quote.type === 'custom' ? 'blue' : 'green' }, quoteTypeLabel(quote)),
                (quote.topics || []).map((t) => h(Tag, { key: t, tone: 'purple' }, TOPIC_LABEL[t] || t)),
              ),
              h('div', { className: 'pwb-q-meta' },
                quote.author ? h('span', null, '作者：' + quote.author) : null,
                quote.work ? h('span', null, '作品：《' + String(quote.work).replace(/^[《〈]|[》〉]$/g, '') + '》') : null,
                quote.section ? h('span', null, '篇章：' + quote.section) : null,
                quote.sourceUrl ? h('a', { href: quote.sourceUrl, target: '_blank', rel: 'noreferrer noopener', className: 'pwb-q-srclink' }, '查看来源 ↗') : null,
              ),
            ),
            h('div', { className: 'pwb-q-detail-actions' },
              h(Button, { variant: 'primary', icon: 'pen', 'data-pwb': 'drawer-write', onClick: startWrite }, '写感悟'),
              h(Button, { icon: 'spark', 'data-pwb': 'drawer-convert', onClick: () => setConvert({ reflectionIds: [] }) }, '转为灵感'),
              h('div', { className: 'pwb-q-copybox' },
                h('select', { value: copyMode, onChange: (e) => setCopyMode(e.target.value), 'aria-label': '复制内容范围', 'data-pwb': 'drawer-copy-mode' },
                  h('option', { value: 'full' }, '正文 + 作者 + 作品'),
                  h('option', { value: 'body' }, '仅复制正文'),
                ),
                h(Button, { icon: 'copy', 'data-pwb': 'drawer-copy', onClick: doCopy }, '复制'),
              ),
            ),
            h('div', { className: 'pwb-q-tiny pwb-q-copynote' }, '复制仅包含语录与出处，不会夹带任何个人感悟。'),
            notice ? h('div', { className: 'pwb-q-banner pwb-q-notice' },
              h('span', null, notice.linked ? '相关灵感副本仍保留：' : ''),
              (notice.linked || []).map((l) => h('button', { key: l.id, type: 'button', className: 'pwb-q-linkbtn', onClick: () => openInspiration(l.id) }, l.title || '查看灵感')),
              h('button', { type: 'button', className: 'pwb-q-linkbtn', 'aria-label': '关闭提示', onClick: () => setNotice(null) }, '知道了'),
            ) : null,
            reflections.length ? h('div', { className: 'pwb-q-priorbar' },
              h('button', { type: 'button', className: 'pwb-q-linkbtn', 'data-pwb': 'drawer-prior', 'aria-expanded': priorOpen ? 'true' : 'false', onClick: () => setPriorOpen((v) => !v) }, (priorOpen ? '收起此前的感悟' : '回看此前的感悟') + `（${reflections.length}）`),
              h('span', { className: 'pwb-q-tiny' }, '同一句可以写下多条；默认新增一条，编辑请点选已有记录。'),
            ) : null,
            priorOpen && reflections.length ? h('div', { className: 'pwb-q-priorlist' },
              reflections.map((r) => h('div', { key: r.id, className: 'pwb-q-prioritem' },
                h('div', { className: 'pwb-q-tiny' }, fmtDateTime(r.createdAt) + (r.updatedAt && r.updatedAt !== r.createdAt ? ' · 最后修改 ' + fmtDateTime(r.updatedAt) : '')),
                h('div', { className: 'pwb-q-priortext' }, r.content),
              )),
            ) : null,
            newDraft && mode === 'view' ? h('div', { className: 'pwb-q-draftbar' },
              h('div', { className: 'pwb-q-draftbar-main' },
                h('strong', null, '有未完成的草稿'),
                h('span', { className: 'pwb-q-tiny' }, ' · 草稿保存于 ' + fmtDateTime(newDraft.updatedAt)),
                h('div', { className: 'pwb-q-priortext' }, truncate(newDraft.content, 120)),
              ),
              h(Button, { size: 'sm', icon: 'pen', onClick: () => resumeDraft(newDraft) }, '继续写'),
              h(Button, { size: 'sm', variant: 'ghost', onClick: () => setDraftDel(newDraft) }, '丢弃'),
            ) : null,
            (mode === 'write' || mode === 'edit') ? h(ReflectionEditor, {
              key: (mode === 'edit' ? (editingId || 'edit') : 'new') + ':' + qid,
              quoteId: qid, quote: quote, editing: mode === 'edit' ? reflections.find((r) => r.id === editingId) || null : null,
              priorReflections: reflections,
              onSaved: afterSaved,
              onSavedAndConvert: (refl) => { setMode('view'); setEditingId(null); reload(); changed(); setConvert({ reflectionIds: [refl.id], savedByEditor: true }) },
              onCancel: () => { setMode('view'); setEditingId(null) },
            }) : null,
            h('div', { className: 'pwb-q-sectionhead' },
              h('div', { className: 'pwb-q-h' }, '我的感悟 · 正式记录'),
              h('span', { className: 'pwb-q-tiny' }, reflections.length ? `共 ${reflections.length} 条` : ''),
            ),
            reflections.length === 0
              ? h('div', { className: 'pwb-q-emptyline' }, mode === 'write' ? '写下第一条感悟吧；保存后会出现在这里。' : '还没有正式感悟。点「写感悟」写下此刻想到的。')
              : h('div', { className: 'pwb-q-reflist' },
                  reflections.map((r) => h(ReflectionCard, {
                    key: r.id, r,
                    isEditing: mode === 'edit' && editingId === r.id,
                    onEdit: () => startEdit(r),
                    onDelete: () => setConfirmDel(r),
                    onConvert: () => setConvert({ reflectionIds: [r.id] }),
                    onOpenInspiration: openInspiration,
                  })),
                ),
            h(InterpretPanel, { quoteId: qid, quote, reflections, materials, aiAvailable: !!(aiStatus && aiStatus.available) }),
            history.length ? h('div', { className: 'pwb-q-history' },
              h('button', { type: 'button', className: 'pwb-q-linkbtn', 'aria-expanded': histOpen ? 'true' : 'false', onClick: () => setHistOpen((v) => !v) }, (histOpen ? '收起展示记录' : '展示记录') + `（${history.length}）`),
              histOpen ? h('div', { className: 'pwb-q-histlist' },
                history.slice(0, 40).map((it, i) => h('div', { key: (it.id || it.shownAt || i) + ':' + i, className: 'pwb-q-histrow' },
                  h('span', { className: 'pwb-q-tiny' }, (it.date || '') + ' ' + fmtTime(it.shownAt || it.createdAt || '')),
                  h(Tag, { tone: it.engine === 'ai' ? 'purple' : 'gray' }, it.engine === 'ai' ? 'AI 寄语' : '本地语录'),
                  it.manual ? h(Tag, { tone: 'apricot' }, '手动换句') : null,
                  it.aiText ? h('div', { className: 'pwb-q-aihist' }, it.aiText) : null,
                )),
                history.length > 40 ? h('div', { className: 'pwb-q-tiny' }, '仅显示最近 40 条。') : null,
              ) : null,
            ) : null,
          ) : null,
        ),
      ),
    )
  )

  return h(React.Fragment, null,
    drawer,
    confirmDel ? h(ConfirmDeleteReflection, {
      reflection: confirmDel, onCancel: () => setConfirmDel(null), onConfirm: doDeleteReflection,
    }) : null,
    draftDel ? h(Modal, {
      title: '丢弃草稿？', onClose: () => setDraftDel(null), width: 420,
      footer: [
        h(Button, { key: 'c', variant: 'ghost', onClick: () => setDraftDel(null) }, '取消'),
        h(Button, { key: 'd', variant: 'danger', onClick: () => discardDraft(draftDel) }, '丢弃草稿'),
      ],
    }, h('div', { className: 'pwb-q-tiny' }, '丢弃后这段输入不会成为正式记录。正式感悟不受影响。')) : null,
    convert ? h(ConvertModal, {
      quoteId: qid, quote,
      reflectionIds: convert.reflectionIds || [],
      savedByEditor: !!convert.savedByEditor,
      onClose: () => setConvert(null),
      onConverted,
      onContinue: onConvertContinue,
      navigate,
    }) : null,
  )
}

function ReflectionCard({ r, isEditing, onEdit, onDelete, onConvert, onOpenInspiration }) {
  const linked = r.inspirations || []
  return h('div', { className: 'pwb-q-refcard', 'data-pwb': 'reflection-card', 'data-ref-id': r.id },
    h('div', { className: 'pwb-q-refcard-head' },
      h('span', { className: 'pwb-q-tiny' }, '记录于 ' + fmtDateTime(r.createdAt)),
      r.updatedAt && r.updatedAt !== r.createdAt ? h('span', { className: 'pwb-q-tiny' }, ' · 最后修改 ' + fmtDateTime(r.updatedAt)) : null,
      isEditing ? h(Tag, { tone: 'apricot' }, '正在编辑') : null,
      r.draft ? h(Tag, { tone: 'blue' }, '有编辑草稿') : null,
    ),
    h('div', { className: 'pwb-q-reftext' }, r.content),
    linked.length ? h('div', { className: 'pwb-q-reflinks' },
      h('span', { className: 'pwb-q-tiny' }, '已转入灵感：'),
      linked.map((i) => h('button', { key: i.id, type: 'button', className: 'pwb-q-linkbtn', onClick: () => onOpenInspiration(i.id) }, i.title || '查看灵感')),
    ) : null,
    h('div', { className: 'pwb-q-row', style: { gap: 4, marginTop: 6 } },
      h(Button, { size: 'sm', variant: 'ghost', icon: 'pen', onClick: onEdit }, '编辑'),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'spark', onClick: onConvert }, '转为灵感'),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: onDelete }, '删除'),
    ),
  )
}

function ConfirmDeleteReflection({ reflection, onConfirm, onCancel }) {
  const linked = reflection.inspirations || []
  return h(Modal, {
    title: '删除这条感悟？', onClose: onCancel, width: 460,
    footer: [
      h(Button, { key: 'c', variant: 'ghost', onClick: onCancel }, '取消'),
      h(Button, { key: 'd', variant: 'danger', icon: 'trash', onClick: onConfirm }, '确认删除'),
    ],
  },
    h('div', { className: 'pwb-q-delbody' },
      h('div', { className: 'pwb-q-tiny' }, '记录于 ' + fmtDateTime(reflection.createdAt)),
      h('div', { className: 'pwb-q-priortext' }, truncate(reflection.content, 160)),
      linked.length
        ? h('div', { className: 'pwb-q-banner' }, `这条感悟已转入灵感池（${linked.map((i) => i.title || '灵感').join('、')}）。删除感悟后，相关灵感副本仍会保留，不会一起删除。`)
        : h('div', { className: 'pwb-q-tiny' }, '删除后可在设置 → 回收站恢复（若回收站机制保留）。'),
    ),
  )
}

// ---------------------------------------------------------------------------
// AI 解读（先预览将发送的内容；默认不读日记/其他材料）
// ---------------------------------------------------------------------------

function InterpretPanel({ quoteId, quote, reflections, materials, aiAvailable }) {
  const { pushToast } = useWorkbench()
  const [open, setOpen] = React.useState(false)
  const [picked, setPicked] = React.useState([])
  const [matPicked, setMatPicked] = React.useState([])
  const [busy, setBusy] = React.useState(false)
  const [result, setResult] = React.useState(null)
  const [error, setError] = React.useState('')
  const [sent, setSent] = React.useState(null)

  const toggle = (id) => { setPicked((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]); setResult(null); setError('') }
  const toggleMat = (id) => { setMatPicked((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]); setResult(null); setError('') }

  const run = async () => {
    if (busy) return
    setBusy(true); setError(''); setResult(null)
    try {
      const body = { quoteId, reflectionIds: picked, materialIds: matPicked }
      const res = await api.aiInterpret(body)
      if (res && res.ok) {
        setResult({ text: res.text || '', engine: res.engine || 'model', model: res.model || null })
        setSent(body)
      } else {
        setError((res && res.error) || 'AI 解读暂不可用，未写入任何记录。')
      }
    } catch (err) {
      setError(err.message || 'AI 解读失败，原始记录未受影响。')
    }
    setBusy(false)
  }

  return h('div', { className: 'pwb-q-interp', 'data-pwb': 'interpret-panel' },
    h('div', { className: 'pwb-q-sectionhead' },
      h('div', { className: 'pwb-q-h' }, h(Icon, { name: 'spark', size: 14 }), 'AI 解读'),
      h(Button, { size: 'sm', variant: 'ghost', 'data-pwb': 'interpret-toggle', onClick: () => setOpen((v) => !v), 'aria-expanded': open ? 'true' : 'false' }, open ? '收起' : '请 DSH 解读'),
    ),
    h('div', { className: 'pwb-q-tiny' }, '发送前先确认将使用的内容；默认只发送这条语录，不读取其他日记，也不包含未勾选的感悟。'),
    open ? h('div', { className: 'pwb-q-interpbox' },
      !aiAvailable ? h('div', { className: 'pwb-q-banner' }, '当前没有可用模型。点击「解读」不会发送任何内容，会明确提示未发送；你仍可继续本地记录。') : null,
      h('div', { className: 'pwb-q-sendpreview' },
        h('div', { className: 'pwb-q-st-label' }, '将发送 · 语录'),
        h('div', { className: 'pwb-q-previewquote' }, '“' + quote.text + '”', h('span', { className: 'pwb-q-tiny' }, ' ' + signatureDisplay(quote))),
        h('div', { className: 'pwb-q-st-label', style: { marginTop: 8 } }, '可选 · 你的感悟（默认不勾选）'),
        reflections.length === 0
          ? h('div', { className: 'pwb-q-tiny' }, '这条语录还没有感悟。')
          : reflections.map((r) => h('label', { key: r.id, className: 'pwb-q-checkrow' },
              h(Checkbox, { checked: picked.includes(r.id), onChange: () => toggle(r.id) }),
              h('span', { className: 'pwb-q-checktext' }, truncate(r.content, 96) + '（' + fmtDay(r.createdAt) + '）'),
            )),
        materials.length ? h(React.Fragment, null,
          h('div', { className: 'pwb-q-st-label', style: { marginTop: 8 } }, '可选 · 其他材料（默认不勾选）'),
          h('div', { className: 'pwb-q-matlist' }, materials.slice(0, 30).map((m) => h('label', { key: m.id, className: 'pwb-q-checkrow' },
            h(Checkbox, { checked: matPicked.includes(m.id), onChange: () => toggleMat(m.id) }),
            h('span', { className: 'pwb-q-checktext' }, m.title || '未命名材料'),
          ))),
        ) : h('div', { className: 'pwb-q-tiny', style: { marginTop: 8 } }, '未选择任何其他材料；不会读取工作日志或私人日记。'),
      ),
      h('div', { className: 'pwb-q-row', style: { gap: 8, marginTop: 10 } },
        h(Button, { variant: 'primary', icon: 'spark', onClick: run, disabled: busy, 'data-pwb': 'interpret-run' }, busy ? '解读中…' : '解读'),
        h('span', { className: 'pwb-q-tiny' }, `将发送 ${1 + picked.length + matPicked.length} 项`),
      ),
      error ? h('div', { className: 'pwb-form-error', style: { marginTop: 10 } },
        error,
        h('div', { style: { marginTop: 6 } }, h(Button, { size: 'sm', variant: 'ghost', icon: 'refresh', onClick: run, disabled: busy }, '重试解读')),
      ) : null,
      result ? h('div', { className: 'pwb-q-airesult', 'data-pwb': 'interpret-result' },
        h('div', { className: 'pwb-q-airesult-head' },
          h('strong', null, 'AI 分析'),
          h(Tag, { tone: 'purple' }, 'AI 分析，仅供参考，不是事实/诊断'),
          result.model ? h('span', { className: 'pwb-q-tiny' }, result.model) : null,
        ),
        h('div', { className: 'pwb-q-airesult-text' }, result.text),
        sent ? h('details', { className: 'pwb-q-sentdetail' },
          h('summary', { className: 'pwb-q-tiny' }, '查看本次发送内容'),
          h('div', { className: 'pwb-q-tiny' }, '语录 1 条 · 感悟 ' + (sent.reflectionIds || []).length + ' 条 · 其他材料 ' + (sent.materialIds || []).length + ' 项；未发送日记。'),
        ) : null,
        h('div', { className: 'pwb-q-tiny', style: { marginTop: 6 } }, '以上为模型生成的分析视角，不是事实认定或心理诊断；原始语录与你的感悟未被修改。'),
      ) : null,
    ) : null,
  )
}

// ---------------------------------------------------------------------------
// 感悟编辑器（自动草稿、幂等保存、保存并转为灵感）
// ---------------------------------------------------------------------------

export function ReflectionEditor({ quoteId, quote, editing, priorReflections, onSaved, onSavedAndConvert, onCancel }) {
  const { pushToast } = useWorkbench()
  const qid = quoteId || editing?.quoteId || quoteIdOf(quote)
  const [content, setContent] = React.useState(() => (editing && editing.content) || '')
  const [draftId, setDraftId] = React.useState(null)
  const [draftAt, setDraftAt] = React.useState(null)
  const [draftState, setDraftState] = React.useState('idle')
  const [draftErr, setDraftErr] = React.useState('')
  const [saving, setSaving] = React.useState(false)
  const [saveErr, setSaveErr] = React.useState('')
  const [showPrior, setShowPrior] = React.useState(false)
  const taRef = React.useRef(null)
  const timerRef = React.useRef(null)
  const contentRef = React.useRef(content)
  const draftIdRef = React.useRef(null)
  const seqRef = React.useRef(0)
  const savedRef = React.useRef(false)
  const clientKeyRef = React.useRef('rf-' + qid + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8))
  const flushRef = React.useRef(() => {})
  const quoteForDraft = editing?.quote || quote || null

  React.useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const r = await api.reflectionDrafts(qid)
        if (cancelled) return
        const d = (r.items || []).find((x) => (editing && editing.id ? x.editingReflectionId === editing.id : !x.editingReflectionId))
        if (d && d.content) {
          setContent(d.content); contentRef.current = d.content
          setDraftId(d.id); draftIdRef.current = d.id
          setDraftAt(d.updatedAt || null); setDraftState('restored')
        }
      } catch { /* 草稿加载失败不阻塞正式编辑 */ }
    })()
    return () => { cancelled = true }
  }, [])

  React.useEffect(() => {
    const ta = taRef.current
    if (!ta) return
    const t = setTimeout(() => {
      try {
        ta.focus()
        const len = ta.value.length
        ta.setSelectionRange(len, len)
      } catch { /* ignore */ }
    }, 20)
    return () => clearTimeout(t)
  }, [])

  const persistDraft = async (value, seq) => {
    try {
      if (!value.trim()) {
        if (draftIdRef.current) {
          const id = draftIdRef.current
          draftIdRef.current = null; setDraftId(null)
          try { await api.reflectionDraftDelete(id) } catch { /* ignore */ }
        }
        if (seq === seqRef.current) { setDraftState('idle'); setDraftAt(null); setDraftErr('') }
        return
      }
      if (seq === seqRef.current) setDraftState('saving')
      const body = {
        id: draftIdRef.current || undefined,
        quoteId: qid,
        content: value,
        editingReflectionId: editing && editing.id ? editing.id : undefined,
        quote: quoteForDraft,
        clientUpdatedAt: new Date().toISOString(),
      }
      let res
      try {
        res = await api.reflectionDraftSave(body)
      } catch (err) {
        // 草稿可能已被清理：去掉 id 重试一次（不覆盖其他记录）
        if (draftIdRef.current) {
          draftIdRef.current = null; setDraftId(null)
          res = await api.reflectionDraftSave({ ...body, id: undefined })
        } else throw err
      }
      if (seq !== seqRef.current) return
      if (res && res.draft) {
        draftIdRef.current = res.draft.id; setDraftId(res.draft.id)
        setDraftAt(res.draft.updatedAt || new Date().toISOString())
        setDraftState('saved'); setDraftErr('')
      } else {
        draftIdRef.current = null; setDraftId(null)
        setDraftState('idle'); setDraftAt(null)
      }
    } catch (err) {
      if (seq === seqRef.current) { setDraftState('error'); setDraftErr(err.message || '') }
    }
  }

  const scheduleDraft = (value) => {
    const seq = ++seqRef.current
    setDraftState('saving')
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => { timerRef.current = null; persistDraft(value, seq) }, 600)
  }

  flushRef.current = () => {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null }
    if (savedRef.current) return
    const value = contentRef.current
    if (!value.trim()) return
    api.reflectionDraftSave({
      id: draftIdRef.current || undefined,
      quoteId: qid,
      content: value,
      editingReflectionId: editing && editing.id ? editing.id : undefined,
      quote: quoteForDraft,
      clientUpdatedAt: new Date().toISOString(),
    }).catch(() => {})
  }

  React.useEffect(() => () => { flushRef.current() }, [])

  const onChange = (e) => {
    const v = e.target.value
    setContent(v); contentRef.current = v
    setSaveErr('')
    scheduleDraft(v)
  }

  const doSave = async () => {
    const text = contentRef.current.trim()
    if (!text) { pushToast('感悟内容不能为空', 'error'); return null }
    if (saving) return null
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null }
    setSaving(true); setSaveErr('')
    try {
      let res
      if (editing && editing.id) {
        res = await api.reflectionUpdate(editing.id, { content: text })
        if (draftIdRef.current) {
          const did = draftIdRef.current
          draftIdRef.current = null; setDraftId(null)
          try { await api.reflectionDraftDelete(did) } catch { /* ignore */ }
        }
      } else {
        res = await api.reflectionCreate({
          quoteId: qid, content: text,
          clientKey: clientKeyRef.current,
          draftId: draftIdRef.current || undefined,
          quote: quoteForDraft,
        })
      }
      savedRef.current = true
      contentRef.current = (res.reflection && res.reflection.content) || text
      setContent(contentRef.current)
      setDraftState('idle'); setDraftAt(null); setDraftErr('')
      draftIdRef.current = null; setDraftId(null)
      setSaving(false)
      pushToast(editing && editing.id ? '感悟已更新' : '感悟已保存', 'success')
      return res.reflection || null
    } catch (err) {
      setSaving(false)
      setSaveErr(err.message || '保存失败，输入已保留，请重试')
      pushToast(err.message || '保存失败，输入已保留', 'error')
      return null
    }
  }

  const saveOnly = async () => {
    const r = await doSave()
    if (r) onSaved?.(r)
  }
  const saveAndConvert = async () => {
    const r = await doSave()
    if (r) onSavedAndConvert?.(r)
  }
  const cancel = () => {
    flushRef.current()
    onCancel?.()
  }

  const draftText = draftState === 'saving' ? '草稿保存中…'
    : draftState === 'saved' ? '草稿已保存 ' + (fmtTime(draftAt) || '')
      : draftState === 'restored' ? '已恢复草稿 ' + (fmtTime(draftAt) || '')
        : draftState === 'error' ? '草稿保存失败，输入已保留'
          : '输入后会自动保存草稿'

  const prior = priorReflections || []

  return h('section', { className: 'pwb-q-editor', 'data-pwb': 'reflection-editor', 'data-editing': editing && editing.id ? editing.id : '' },
    h('div', { className: 'pwb-q-editor-sticky' },
      h('div', { className: 'pwb-q-editor-label' }, editing && editing.id ? '编辑感悟' : '写下此刻的感悟'),
      h('blockquote', { className: 'pwb-q-editor-quote' }, '“' + (quote && quote.text || '') + '”',
        quoteSignature(quote) ? h('span', { className: 'pwb-q-editor-quote-sig' }, ' —— ' + quoteSignature(quote)) : null,
      ),
      editing && editing.id ? h('div', { className: 'pwb-q-tiny' }, '记录于 ' + fmtDateTime(editing.createdAt) + (editing.updatedAt ? ' · 最后修改 ' + fmtDateTime(editing.updatedAt) : '')) : null,
    ),
    prior.length ? h('div', { className: 'pwb-q-editor-prior' },
      h('button', { type: 'button', className: 'pwb-q-linkbtn', 'aria-expanded': showPrior ? 'true' : 'false', onClick: () => setShowPrior((v) => !v) }, (showPrior ? '收起' : '回看此前的感悟') + `（${prior.length}）`),
      showPrior ? h('div', { className: 'pwb-q-prior' }, prior.map((r) => h('div', { key: r.id, className: 'pwb-q-prioritem' },
        h('div', { className: 'pwb-q-tiny' }, fmtDateTime(r.createdAt)),
        h('div', { className: 'pwb-q-priortext' }, r.content),
      ))) : null,
    ) : null,
    h('div', { className: 'pwb-q-editor-tools' },
      h('span', { className: 'pwb-q-draftbadge' }, '草稿 · 未保存为正式记录'),
      h('span', { className: 'pwb-q-draftstate', 'data-state': draftState, role: 'status', 'aria-live': 'polite', 'data-pwb': 'draft-state' }, draftText),
    ),
    h('textarea', {
      ref: taRef, className: 'pwb-q-editor-textarea', value: content, autoFocus: true, rows: 5,
      placeholder: '这句话让你想到了什么？', 'aria-label': '感悟内容', 'data-pwb': 'reflection-input',
      onChange,
      onKeyDown: (e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); saveOnly() } },
    }),
    saveErr ? h('div', { className: 'pwb-form-error', 'data-pwb': 'reflection-save-error' }, saveErr + '（输入已保留，可直接重试）') : null,
    h('div', { className: 'pwb-q-editor-actions' },
      h(Button, { variant: 'primary', icon: 'check', 'data-pwb': 'reflection-save', onClick: saveOnly, disabled: saving || !content.trim() }, saving ? '保存中…' : '保存感悟'),
      h(Button, { icon: 'spark', 'data-pwb': 'reflection-save-convert', onClick: saveAndConvert, disabled: saving || !content.trim() }, '保存并转为灵感'),
      h('div', { style: { flex: 1 } }),
      h(Button, { variant: 'ghost', onClick: cancel }, '收起'),
    ),
    h('div', { className: 'pwb-q-tiny' }, '只点击「保存感悟」不会创建灵感，也不会调用 AI。可以稍后再从感悟里转入灵感。'),
  )
}

/** 独立弹窗版感悟编辑器（资料库「我的感悟」编辑用）。 */
export function ReflectionEditorModal({ quoteId, quote, editing, onClose, onSaved, navigate }) {
  const [convert, setConvert] = React.useState(null)
  const { pushToast, refresh } = useWorkbench()
  const q = quote || editing?.quote || null
  const qid = quoteId || editing?.quoteId || quoteIdOf(q)
  if (convert) {
    return h(ConvertModal, {
      quoteId: qid, quote: q,
      reflectionIds: convert.reflectionIds,
      savedByEditor: true,
      onClose: onClose,
      onConverted: () => { refresh(true) },
      onContinue: onClose,
      navigate,
    })
  }
  return h(Modal, { title: editing && editing.id ? '编辑感悟' : '写感悟', onClose, width: 640 },
    h('div', { className: 'pwb-q-editormodal' },
      h(ReflectionEditor, {
        quoteId: qid, quote: q, editing: editing || null,
        onSaved: (r) => { onSaved?.(r); onClose?.() },
        onSavedAndConvert: (r) => { onSaved?.(r); setConvert({ reflectionIds: [r.id] }) },
        onCancel: onClose,
      }),
    ),
  )
}

// ---------------------------------------------------------------------------
// 转为灵感：预览 → 可改标题/正文/标签 → 勾选感悟 → 幂等提交
// ---------------------------------------------------------------------------

export function ConvertModal({ quoteId, quote, reflectionIds = [], savedByEditor, onClose, onConverted, onContinue, navigate }) {
  const { state, pushToast, refresh } = useWorkbench()
  const [loading, setLoading] = React.useState(true)
  const [preview, setPreview] = React.useState(null)
  const [loadErr, setLoadErr] = React.useState('')
  const [sel, setSel] = React.useState(() => reflectionIds.slice())
  const [title, setTitle] = React.useState('')
  const [content, setContent] = React.useState('')
  const [tags, setTags] = React.useState([])
  const [tagInput, setTagInput] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [err, setErr] = React.useState('')
  const [conflict, setConflict] = React.useState(null)
  const [done, setDone] = React.useState(null)
  const [reloadKey, setReloadKey] = React.useState(0)
  const idemRef = React.useRef(null)
  const dirtyRef = React.useRef(false)
  const selRef = React.useRef(sel)
  selRef.current = sel

  const qid = quoteId || quoteIdOf(quote)
  const q = quote || (preview && preview.quote) || {}

  const loadPreview = React.useCallback(async (ids, { keepDirty = false, silent = false } = {}) => {
    if (!silent) setLoading(true)
    setLoadErr('')
    try {
      const p = await api.inspirationFromQuotePreview({ quoteId: qid, reflectionIds: ids })
      setPreview(p)
      if (!keepDirty) {
        setTitle((p.defaults && p.defaults.title) || '')
        setContent((p.defaults && p.defaults.content) || '')
        setTags((p.defaults && p.defaults.tags) || [])
        dirtyRef.current = false
      }
      if (!silent) setLoading(false)
      return p
    } catch (e) {
      setLoadErr(e.message || '加载转入预览失败')
      if (!silent) setLoading(false)
      return null
    }
  }, [qid])

  React.useEffect(() => { loadPreview(selRef.current, {}) }, [reloadKey, loadPreview])

  const existing = React.useMemo(() => {
    const list = state?.inspirations || []
    const key = sel.slice().sort().join(',')
    return list.find((i) => i.origin === 'daily-quote' && (i.quoteId === qid || (i.sourceQuote && i.sourceQuote.quoteId === qid)) && (i.sourceReflections || []).map((r) => r.id).sort().join(',') === key) || null
  }, [state?.inspirations, sel, qid])

  const dup = conflict || (preview && preview.alreadyConverted ? (existing || { id: null }) : null)
  const existingId = conflict ? conflict.id : (existing && existing.id)

  const toggleSel = async (id) => {
    const next = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]
    setSel(next); setConflict(null); setErr('')
    await loadPreview(next, { keepDirty: dirtyRef.current, silent: true })
  }

  const addTag = () => {
    const t = tagInput.trim().replace(/[,，]/g, '')
    if (!t) return
    if (!tags.includes(t)) setTags([...tags, t])
    setTagInput('')
  }

  const submit = async (force = false) => {
    if (busy) return
    if (!String(title).trim()) { setErr('请填写标题'); return }
    if (!idemRef.current) idemRef.current = `insp-${qid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    setBusy(true); setErr('')
    try {
      const body = {
        quoteId: qid, reflectionIds: sel, idempotencyKey: idemRef.current,
        title: String(title).trim(), content, tags,
      }
      if (force) body.allowDuplicate = true
      const res = await api.inspirationFromQuote(body)
      if (res && res.ok === false && res.code === 'ALREADY_CONVERTED') {
        setConflict(res.existing || { id: null, title: '' })
        setBusy(false)
        return
      }
      if (res && res.ok === false) {
        setErr((savedByEditor ? '感悟已保存，灵感创建失败' : '灵感创建失败') + (res.error ? '：' + res.error : '') + '。可只重试转入，不会重复保存感悟。')
        setBusy(false)
        return
      }
      const insp = (res && (res.inspiration || { id: res.inspirationId })) || {}
      setDone(insp)
      pushToast('已加入灵感池', 'success')
      try { if (insp.id) localStorage.setItem('pwb.inspirationFocus', insp.id) } catch { /* ignore */ }
      await refresh(true)
      onConverted?.(insp)
      setBusy(false)
    } catch (e) {
      setErr((savedByEditor ? '感悟已保存，灵感创建失败' : '灵感创建失败') + (e && e.message ? '：' + e.message : '') + '。可只重试转入，不会重复保存感悟。')
      setBusy(false)
    }
  }

  const openExisting = () => {
    const id = existingId
    if (!id) { pushToast('找不到已有灵感，请前往创作中心查找', 'info'); return }
    onClose?.()
    focusInspiration(navigate, id)
  }

  if (done) {
    return h(Modal, {
      title: '已加入灵感池', onClose, width: 560,
      footer: [
        h(Button, { key: 'cont', variant: 'ghost', onClick: () => { if (onContinue) onContinue(); else onClose?.() } }, '继续记录'),
        h(Button, { key: 'view', variant: 'primary', icon: 'arrowRight', onClick: () => { onClose?.(); focusInspiration(navigate, done.id) } }, '查看灵感'),
      ],
    },
      h('div', { className: 'pwb-q-dones' },
        h('div', { className: 'pwb-q-doneicon' }, h(Icon, { name: 'check', size: 22 })),
        h('div', { className: 'pwb-q-donetitle' }, done.title || title || '未命名灵感'),
        h('div', { className: 'pwb-q-tiny' }, (savedByEditor ? '感悟已保存，并' : '') + '已把原句' + (sel.length ? `与 ${sel.length} 条感悟` : '') + '转成灵感，保留了引用出处与来源快照。'),
        h('div', { className: 'pwb-q-tiny' }, '后续可以到「创作中心 → 灵感池」继续生成选题、大纲与初稿；修改原感悟不会自动覆盖这条灵感。'),
      ),
    )
  }

  const avail = (preview && preview.available) || []
  const pickedRefs = sel.map((id) => avail.find((a) => a.id === id)).filter(Boolean)

  const footer = dup
    ? [
        existingId ? h(Button, { key: 'open', icon: 'arrowRight', onClick: openExisting, 'data-pwb': 'convert-open-existing' }, '打开已有灵感') : null,
        h(Button, { key: 'new', variant: 'primary', icon: 'plus', onClick: () => submit(true), disabled: busy, 'data-pwb': 'convert-force' }, busy ? '创建中…' : '仍要另建一条'),
        h(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      ].filter(Boolean)
    : [
        h(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
        h(Button, { key: 'ok', variant: 'primary', icon: 'check', onClick: () => submit(false), disabled: busy || loading || !!loadErr, 'data-pwb': 'convert-submit' }, busy ? '正在转入…' : '转入灵感池'),
      ]

  return h(Modal, { title: '转为灵感', onClose, width: 720, footer },
    loading ? h('div', { className: 'pwb-q-loading' }, '正在准备转入预览…') : null,
    loadErr ? h('div', null,
      h('div', { className: 'pwb-form-error' }, loadErr),
      h(Button, { icon: 'refresh', onClick: () => setReloadKey((k) => k + 1) }, '重新加载'),
    ) : null,
    !loading && !loadErr && preview ? h('div', { className: 'pwb-q-convert', 'data-pwb': 'convert-modal' },
      savedByEditor ? h('div', { className: 'pwb-q-banner' }, '感悟已保存。确认后只转入所选内容，不会重复保存感悟；即使转入失败，感悟也不会丢失。') : null,
      h('div', { className: 'pwb-q-convert-grid' },
        h('div', { className: 'pwb-q-convert-main' },
          h('div', { className: 'pwb-q-st-label' }, '引用出处（将随灵感保存，与「我的思考」分开）'),
          h('div', { className: 'pwb-q-previewquote' },
            '“' + (q.text || '') + '”',
            quoteSignature(q) ? h('div', { className: 'pwb-q-tiny' }, '—— ' + quoteSignature(q)) : null,
            h('div', { className: 'pwb-q-tags' },
              h(Tag, { tone: q.type === 'custom' ? 'blue' : 'green' }, quoteTypeLabel(q)),
              (q.topics || []).map((t) => h(Tag, { key: t, tone: 'purple' }, TOPIC_LABEL[t] || t)),
            ),
          ),
          h(Field, { label: '标题（可改）' }, h(Input, { value: title, onChange: (e) => { setTitle(e.target.value); dirtyRef.current = true }, 'data-pwb': 'convert-title', style: { width: '100%' } })),
          h(Field, { label: '正文（可改；来源于勾选的感悟）' }, h(Textarea, { rows: 4, value: content, onChange: (e) => { setContent(e.target.value); dirtyRef.current = true }, 'data-pwb': 'convert-content', placeholder: '可留空，或在这里补充你想写入灵感的正文…' })),
          h('div', { className: 'pwb-q-fieldlike' },
            h('div', { className: 'pwb-q-st-label' }, '标签（沿用语录分类，可增删）'),
            h('div', { className: 'pwb-q-tagedit' },
              tags.map((t) => h('span', { key: t, className: 'pwb-q-tagchip' }, t, h('button', { type: 'button', 'aria-label': '移除标签 ' + t, onClick: () => setTags(tags.filter((x) => x !== t)) }, '×'))),
              h('input', { value: tagInput, onChange: (e) => setTagInput(e.target.value), placeholder: '添加标签…', 'aria-label': '添加标签', onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); addTag() } } }),
              h(Button, { size: 'sm', variant: 'ghost', onClick: addTag, disabled: !tagInput.trim() }, '添加'),
            ),
          ),
          h('div', { className: 'pwb-q-fieldlike' },
            h('div', { className: 'pwb-q-st-label' }, '勾选带入的感悟（只带明确选中的；可不选）'),
            avail.length === 0
              ? h('div', { className: 'pwb-q-tiny' }, '这条语录还没有正式感悟；本次只转入原句，不附带任何个人记录。')
              : avail.map((r) => h('label', { key: r.id, className: 'pwb-q-checkrow' },
                  h(Checkbox, { checked: sel.includes(r.id), onChange: () => toggleSel(r.id) }),
                  h('span', { className: 'pwb-q-checktext' }, truncate(r.content, 110) + '（' + fmtDay(r.createdAt) + '）'),
                  r.converted ? h(Tag, { tone: 'gray' }, '已转入') : null,
                )),
          ),
          h('div', { className: 'pwb-q-fieldlike' },
            h('div', { className: 'pwb-q-st-label' }, '我的思考（摘自所选感悟，与引用分开保存）'),
            pickedRefs.length
              ? pickedRefs.map((r) => h('div', { key: r.id, className: 'pwb-q-thought' }, '「' + r.content + '」', h('div', { className: 'pwb-q-tiny' }, '—— 记录于 ' + fmtDay(r.createdAt))))
              : h('div', { className: 'pwb-q-tiny' }, '未选择感悟：不附带任何个人记录。'),
          ),
        ),
      ),
      dup ? h('div', { className: 'pwb-q-banner pwb-q-dup', 'data-pwb': 'convert-dup' },
        h('strong', null, '这组内容已经转入过灵感池' + (conflict && conflict.title ? '：' + conflict.title : '')),
        h('div', { className: 'pwb-q-tiny' }, '可以打开已有灵感继续编辑，或明确选择再另建一条。'),
      ) : null,
      err ? h('div', { className: 'pwb-form-error', 'data-pwb': 'convert-error' },
        err,
        h('div', { style: { marginTop: 6 } }, h(Button, { size: 'sm', variant: 'ghost', icon: 'refresh', onClick: () => submit(false), disabled: busy, 'data-pwb': 'convert-retry' }, '只重试转入')),
      ) : null,
      h('div', { className: 'pwb-q-tiny' }, '只带入上面明确勾选的内容；不会附加其他私人记录。转入后灵感独立编辑，之后修改感悟不会自动覆盖它。'),
    ) : null,
  )
}

// ---------------------------------------------------------------------------
// 灵感来源追溯面板（灵感详情）
// ---------------------------------------------------------------------------

export function OriginPanel({ inspiration, onApplied }) {
  const { pushToast, refresh } = useWorkbench()
  const [origin, setOrigin] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [err, setErr] = React.useState('')
  const [checked, setChecked] = React.useState([])
  const [busy, setBusy] = React.useState(false)
  const id = inspiration && inspiration.id

  const load = React.useCallback(async () => {
    if (!id) return
    setLoading(true); setErr('')
    try { setOrigin(await api.inspirationOrigin(id)) } catch (e) { setErr(e.message || '加载来源失败') }
    setLoading(false)
  }, [id])

  React.useEffect(() => { load() }, [load])

  const toggle = (rid) => setChecked((s) => s.includes(rid) ? s.filter((x) => x !== rid) : [...s, rid])

  const apply = async () => {
    if (!checked.length || busy) return
    setBusy(true)
    try {
      const r = await api.inspirationOriginApply(id, checked)
      if (r && r.origin) setOrigin(r.origin)
      setChecked([])
      pushToast('已应用所选感悟的更新', 'success')
      await refresh(true)
      onApplied?.()
      const fresh = await api.inspirationOrigin(id)
      setOrigin(fresh)
    } catch (e) { pushToast(e.message || '应用更新失败', 'error') }
    setBusy(false)
  }

  if (loading) return h('div', { className: 'pwb-q-origin', 'data-pwb': 'origin-panel' }, h('div', { className: 'pwb-q-loading' }, '正在读取来源…'))
  if (err) return h('div', { className: 'pwb-q-origin', 'data-pwb': 'origin-panel' },
    h('div', { className: 'pwb-q-sectionhead' }, h('div', { className: 'pwb-q-h' }, h(Icon, { name: 'link', size: 14 }), '来源追溯')),
    h('div', { className: 'pwb-form-error' }, err, ' ', h(Button, { size: 'sm', variant: 'ghost', icon: 'refresh', onClick: load }, '重试')),
  )
  if (!origin) return null
  const sq = origin.sourceQuote
  const refs = origin.reflections || []
  const qs = origin.quoteStatus
  const hasChanged = refs.some((r) => r.status === 'changed')

  return h('div', { className: 'pwb-q-origin', 'data-pwb': 'origin-panel' },
    h('div', { className: 'pwb-q-sectionhead' },
      h('div', { className: 'pwb-q-h' }, h(Icon, { name: 'link', size: 14 }), '来源追溯'),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'refresh', onClick: load }, '刷新'),
    ),
    h('div', { className: 'pwb-q-origin-grid' },
      h('div', { className: 'pwb-q-origin-block' },
        h('div', { className: 'pwb-q-st-label' }, '引用原句（转入时快照）'),
        sq ? h(React.Fragment, null,
          h('div', { className: 'pwb-q-origin-quote' }, '“' + sq.text + '”'),
          h('div', { className: 'pwb-q-tiny' }, signatureDisplay(sq)),
          h('div', { className: 'pwb-q-tags' },
            h(Tag, { tone: sq.type === 'custom' ? 'blue' : 'green' }, quoteTypeLabel(sq)),
            (sq.topics || []).slice(0, 6).map((t) => h(Tag, { key: t, tone: 'purple' }, TOPIC_LABEL[t] || t)),
          ),
          sq.sourceUrl ? h('a', { href: sq.sourceUrl, target: '_blank', rel: 'noreferrer noopener', className: 'pwb-q-srclink' }, '查看来源 ↗') : null,
          qs === 'changed' ? h('div', { className: 'pwb-q-banner', style: { marginTop: 8 } }, '当前原语录内容已有变化；灵感保留的是转入时快照，不会自动覆盖。')
            : qs === 'snapshot-only' ? h('div', { className: 'pwb-q-banner', style: { marginTop: 8 } }, '原语录已删除或隐藏，转入时快照已保留。')
              : qs === 'none' ? h('div', { className: 'pwb-q-tiny', style: { marginTop: 8 } }, '当前未找到原语录；快照仍保留。')
                : h('div', { className: 'pwb-q-tiny', style: { marginTop: 8 } }, '与当前原语录一致。'),
        ) : h('div', { className: 'pwb-q-tiny' }, '没有保存原句快照。'),
      ),
      h('div', { className: 'pwb-q-origin-block' },
        h('div', { className: 'pwb-q-st-label' }, '我的思考（转入时原话，与引用分开）'),
        inspiration && inspiration.myThoughts
          ? h('div', { className: 'pwb-q-thought' }, inspiration.myThoughts)
          : h('div', { className: 'pwb-q-tiny' }, '转入时没有附带个人感悟。'),
        h('div', { className: 'pwb-q-tiny', style: { marginTop: 6 } }, '这里的个人思考与上方引用原文分开保存；AI 生成的正文是独立内容。'),
      ),
    ),
    h('div', { className: 'pwb-q-origin-block' },
      h('div', { className: 'pwb-q-st-label' }, '来源感悟（转入时快照）' + (refs.length ? ` · ${refs.length} 条` : '')),
      refs.length === 0 ? h('div', { className: 'pwb-q-tiny' }, '这条灵感只转入了原句，没有带入感悟。') :
        refs.map((r) => h('div', { key: r.id, className: 'pwb-q-origin-ref', 'data-status': r.status },
          h('div', { className: 'pwb-q-row', style: { gap: 6 } },
            h(Tag, { tone: r.status === 'same' ? 'green' : r.status === 'changed' ? 'apricot' : 'gray' }, r.status === 'same' ? '与当前一致' : r.status === 'changed' ? '当前已修改' : '源感悟已删除'),
            h('span', { className: 'pwb-q-tiny' }, '记录于 ' + fmtDateTime(r.createdAt)),
          ),
          r.status === 'changed' ? h('div', { className: 'pwb-q-diff' },
            h('div', { className: 'pwb-q-diffcol' },
              h('div', { className: 'pwb-q-st-label' }, '快照（转入时）'),
              h('div', { className: 'pwb-q-priortext' }, r.snapshotText),
            ),
            h('div', { className: 'pwb-q-diffcol' },
              h('div', { className: 'pwb-q-st-label' }, '当前（感悟里）'),
              h('div', { className: 'pwb-q-priortext' }, r.currentText || ''),
            ),
          ) : h('div', { className: 'pwb-q-priortext' }, r.snapshotText || r.currentText || ''),
          r.status === 'changed' ? h('label', { className: 'pwb-q-checkrow' },
            h(Checkbox, { checked: checked.includes(r.id), onChange: () => toggle(r.id) }),
            h('span', { className: 'pwb-q-checktext' }, '应用更新：把这条感悟来源的最新内容更新到灵感（仅在你确认后）'),
          ) : null,
          r.status === 'deleted' ? h('div', { className: 'pwb-q-tiny' }, '源感悟已删除；快照已保留' + (r.recycled ? '（在回收站中，可恢复后再应用更新）' : '') + '。') : null,
        )),
      hasChanged ? h('div', { className: 'pwb-q-row', style: { gap: 8, marginTop: 8 } },
        h(Button, { variant: 'primary', size: 'sm', icon: 'check', disabled: !checked.length || busy, onClick: apply, 'data-pwb': 'origin-apply' }, busy ? '应用中…' : `应用所选更新（${checked.length}）`),
        h('span', { className: 'pwb-q-tiny' }, '修改感悟不会自动覆盖灵感；应用更新只更新所选感悟的来源快照，已改写的灵感正文不会被覆盖。'),
      ) : null,
    ),
  )
}

/** 灵感详情弹窗（含来源追溯）。 */
export function InspirationDetail({ inspiration, onClose, onEdit, navigate }) {
  const origin = inspiration.origin === 'daily-quote' || !!inspiration.sourceQuote
  const myThoughts = inspiration.myThoughts || ''
  return h(Modal, {
    title: inspiration.title || '灵感详情', onClose, width: 760,
    footer: [
      onEdit ? h(Button, { key: 'e', icon: 'pen', onClick: () => onEdit(inspiration) }, '编辑灵感') : null,
      h(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '关闭'),
    ].filter(Boolean),
  },
    h('div', { className: 'pwb-q-inspdetail', 'data-pwb': 'inspiration-detail' },
      h('div', { className: 'pwb-q-row', style: { gap: 6 } },
        h(Tag, { tone: 'purple' }, '灵感'),
        origin ? h(Tag, { tone: 'green' }, '来自每日一言') : null,
        inspiration.tags && inspiration.tags.length ? inspiration.tags.map((t) => h(Tag, { key: t, tone: 'blue' }, t)) : null,
        h('span', { className: 'pwb-q-tiny', style: { marginLeft: 'auto' } }, (inspiration.createdAt || '').slice(0, 10)),
      ),
      h('div', { className: 'pwb-q-fieldlike' },
        h('div', { className: 'pwb-q-st-label' }, '正文'),
        h('div', { className: 'pwb-q-inspcontent' }, inspiration.content || '（暂无正文）'),
      ),
      inspiration.source ? h('div', { className: 'pwb-q-tiny' }, '来源：' + inspiration.source) : null,
      inspiration.sourceUrl ? h('a', { href: inspiration.sourceUrl, target: '_blank', rel: 'noreferrer noopener', className: 'pwb-q-srclink' }, '查看来源链接 ↗') : null,
      origin ? h(OriginPanel, { inspiration }) : (myThoughts ? h('div', { className: 'pwb-q-fieldlike' },
        h('div', { className: 'pwb-q-st-label' }, '我的思考'),
        h('div', { className: 'pwb-q-thought' }, myThoughts),
      ) : null),
    ),
  )
}

// ---------------------------------------------------------------------------
// 提案来源追溯（AI 选题 / 大纲 / 初稿）
// ---------------------------------------------------------------------------

export function SourceTrace({ sourceContext }) {
  const list = Array.isArray(sourceContext) ? sourceContext.filter(Boolean) : []
  if (!list.length) return null
  return h('div', { className: 'pwb-q-sourcetrace', 'data-pwb': 'source-trace' },
    h('div', { className: 'pwb-q-st-head' }, h(Icon, { name: 'link', size: 13 }), '来源追溯'),
    h('div', { className: 'pwb-q-tiny' }, '以下原句与你的感悟是写作依据，与 AI 生成的分析分开显示；确认写入后会保留与灵感的来源关联。'),
    list.map((it) => h('div', { key: it.inspirationId || it.title, className: 'pwb-q-st-item' },
      h('div', { className: 'pwb-q-st-title' }, it.title || '未命名灵感'),
      it.sourceQuote ? h('div', { className: 'pwb-q-st-block' },
        h('div', { className: 'pwb-q-st-label' }, '语录原文'),
        h('div', { className: 'pwb-q-st-quote' }, '“' + it.sourceQuote.text + '”'),
        h('div', { className: 'pwb-q-tiny' }, signatureDisplay(it.sourceQuote)),
      ) : null,
      (it.sourceReflections && it.sourceReflections.length) || it.myThoughts ? h('div', { className: 'pwb-q-st-block' },
        h('div', { className: 'pwb-q-st-label' }, '你的感悟（非 AI 分析）'),
        (it.sourceReflections || []).map((r) => h('div', { key: r.id, className: 'pwb-q-st-thought' }, '「' + r.content + '」', h('span', { className: 'pwb-q-tiny' }, ' ' + fmtDay(r.createdAt)))),
        !it.sourceReflections || !it.sourceReflections.length ? (it.myThoughts ? h('div', { className: 'pwb-q-st-thought' }, it.myThoughts) : null) : null,
      ) : null,
    )),
  )
}

// re-export for pages that only import from quotes.jsx
export function QuoteSignatureText({ quote }) {
  const s = signatureDisplay(quote)
  return s ? h('span', { className: 'pwb-q-tiny' }, s) : null
}
