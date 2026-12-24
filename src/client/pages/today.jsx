import React from 'react'
import { useWorkbench } from '../store.jsx'
import { Icon, Button, Checkbox, Tag, Modal, Input, Empty, Toggle } from '../components.jsx'
import { api } from '../api.js'
import { TaskModal, EventModal, GoalModal, ArticleCreateModal, ArticlePickerModal, RescheduleModal } from '../editors.jsx'
import { formatCn, weekdayLabel, todayKey } from '../dates.js'
import { DailyQuoteBar, QuoteDrawer } from '../quotes.jsx'

const MODULE_DEFS = [
  { id: 'today3', label: '今天三件事' },
  { id: 'todayTasks', label: '今日待办' },
  { id: 'timeline', label: '接下来的日程' },
  { id: 'carryover', label: '昨日遗留' },
  { id: 'continue', label: '继续上次工作' },
  { id: 'goals', label: '目标摘要' },
  { id: 'quickNote', label: '快速记录' },
]
const MODULE_LABEL = Object.fromEntries(MODULE_DEFS.map((m) => [m.id, m.label]))

function normalizeLayout(saved) {
  const arr = Array.isArray(saved) ? saved : []
  const known = new Set(MODULE_DEFS.map((m) => m.id))
  const map = new Map()
  arr.forEach((x, i) => {
    if (x && known.has(x.id) && !map.has(x.id)) {
      map.set(x.id, { id: x.id, order: typeof x.order === 'number' ? x.order : i, hidden: !!x.hidden })
    }
  })
  MODULE_DEFS.forEach((m, idx) => {
    if (!map.has(m.id)) map.set(m.id, { id: m.id, order: arr.length ? idx - 0.5 : idx, hidden: false })
  })
  return [...map.values()].sort((a, b) => a.order - b.order)
}

export function TodayPage({ navigate }) {
  const { state, run, refresh } = useWorkbench()
  const [today, setToday] = React.useState(null)
  const [quoteDq, setQuoteDq] = React.useState(null)
  const [drawer, setDrawer] = React.useState(null)
  const [focusOpen, setFocusOpen] = React.useState(false)
  const [note, setNote] = React.useState('')
  const [layoutOpen, setLayoutOpen] = React.useState(false)

  const [editingTask, setEditingTask] = React.useState(null)
  const [editingEvent, setEditingEvent] = React.useState(null)
  const [editingGoal, setEditingGoal] = React.useState(null)
  const [reschedule, setReschedule] = React.useState(null)
  const [newArticleOpen, setNewArticleOpen] = React.useState(false)
  const [articlePickerOpen, setArticlePickerOpen] = React.useState(false)

  const reloadToday = React.useCallback(async () => {
    try { setToday(await api.today()) } catch { /* ignore */ }
  }, [])

  const todayDateRef = React.useRef(null)
  todayDateRef.current = today?.date || null

  // 每日一言：始终让服务端按工作台时区返回「今天」；跨日（休眠/聚焦/零点）时一并重载首页数据。
  const loadQuote = React.useCallback(async () => {
    try {
      const r = await api.quotesToday()
      setQuoteDq(r)
      if (r && r.date && todayDateRef.current && r.date !== todayDateRef.current) reloadToday()
      return r
    } catch { /* 保留旧展示，不阻塞首页 */ return null }
  }, [reloadToday])

  React.useEffect(() => { reloadToday() }, [state, reloadToday])
  React.useEffect(() => { loadQuote() }, [today?.date, state?.settings?.dailyQuote?.enabled, loadQuote])

  const act = async (fn, opts) => {
    const r = await run(fn, opts)
    await reloadToday()
    return r
  }

  const quickNote = async () => {
    const text = note.trim()
    if (!text) return
    setNote('')
    await act(() => api.create('captures', { text, source: 'quick' }), { successMsg: '已记入收集箱' })
  }

  const saveFocus = async (ids) => {
    await act(() => api.setFocusToday(ids))
    setFocusOpen(false)
  }

  const openArticle = (a) => {
    localStorage.setItem('pwb.articleId', a.id)
    localStorage.setItem('pwb.creationTab', 'articles')
    navigate('creation', { tab: 'articles', articleId: a.id })
  }

  if (!today) return React.createElement('div', { className: 'pwb-empty' }, '加载中…')

  const allArticles = state?.articles || []
  const layout = normalizeLayout(state?.settings?.homeModules)
  const visible = layout.filter((m) => !m.hidden)

  const moduleNode = (id) => {
    switch (id) {
      case 'today3': return React.createElement(Today3Module, { today, onPick: () => setFocusOpen(true), onOpenTask: (t) => setEditingTask(t), onComplete: (t) => act(() => api.completeTask(t.id)), onRemove: (t) => act(() => api.setFocusToday(today.focus.filter((x) => x.id !== t.id).map((x) => x.id))) })
      case 'todayTasks': return React.createElement(TodayTasksModule, { today, onNew: () => setEditingTask({}), onOpen: (t) => setEditingTask(t), onToggle: (t) => act(() => t.status === 'done' ? api.reopenTask(t.id) : api.completeTask(t.id)), onAll: () => navigate('calendar') })
      case 'timeline': return React.createElement(TimelineModule, { today, onNew: () => setEditingEvent({ startDate: today.date }), onOpen: (e) => setEditingEvent(e) })
      case 'carryover': return React.createElement(CarryoverModule, { today, onOpen: (t) => setEditingTask(t), onComplete: (t) => act(() => api.completeTask(t.id)), onMoveToday: (t) => act(() => api.update('tasks', t.id, { due: today.date }), { successMsg: '已移到今天' }), onReschedule: (t) => setReschedule(t), onCancel: (t) => act(() => api.update('tasks', t.id, { status: 'cancelled' }), { successMsg: '已取消' }), onAll: () => navigate('calendar') })
      case 'continue': return React.createElement(ContinueModule, { today, allArticles, onNew: () => setNewArticleOpen(true), onPick: () => setArticlePickerOpen(true), onOpen: openArticle })
      case 'goals': return React.createElement(GoalsModule, { today, onNew: () => setEditingGoal({}), onOpen: (g) => setEditingGoal(g), onAll: () => navigate('goals') })
      case 'quickNote': return React.createElement('div', { key: 'quickNote', className: 'pwb-module pwb-quicknote-module', 'data-module': 'quickNote' },
        React.createElement('div', { className: 'pwb-quicknote' },
          React.createElement(Input, { value: note, onChange: (e) => setNote(e.target.value), placeholder: '快速记录：想到什么先记下来，稍后整理…', style: { flex: 1 }, 'aria-label': '快速记录', onKeyDown: (e) => { if (e.key === 'Enter') quickNote() } }),
          React.createElement(Button, { variant: 'primary', icon: 'plus', onClick: quickNote, disabled: !note.trim() }, '记下'),
        ),
      )
      default: return null
    }
  }

  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('div', { className: 'pwb-page-head' },
      React.createElement('div', { className: 'pwb-today-headmain' },
        React.createElement('h1', { className: 'pwb-h1' }, formatCn(today.date)),
        React.createElement('div', { className: 'pwb-today-subrow' },
          React.createElement('p', { className: 'pwb-sub pwb-today-sub' }, weekdayLabel(today.date) + ' · ' + (today.overdue.length ? `${today.overdue.length} 项已逾期` : '一切就绪')),
          React.createElement(DailyQuoteBar, {
            dq: quoteDq, setDq: setQuoteDq, reloadQuote: loadQuote, navigate,
            onOpen: (id) => setDrawer({ quoteId: id, quote: quoteDq?.quote || null, startWriting: false }),
            onWrite: (id) => setDrawer({ quoteId: id || quoteDq?.quote?.quoteId || quoteDq?.quote?.id, quote: quoteDq?.quote || null, startWriting: true }),
            onQuoteChanged: () => { loadQuote() },
          }),
        ),
      ),
      React.createElement('div', { className: 'pwb-actions' },
        React.createElement(Button, { variant: 'ghost', size: 'sm', icon: 'layout', onClick: () => setLayoutOpen(true) }, '布局'),
        React.createElement(Button, { variant: 'primary', icon: 'target', onClick: () => setFocusOpen(true) }, '今天三件事'),
      ),
    ),

    React.createElement('div', { className: 'pwb-modules' },
      visible.map((m) => moduleNode(m.id)),
    ),

    focusOpen ? React.createElement(FocusPicker, { onClose: () => setFocusOpen(false), onSave: saveFocus, current: today.focus.map((t) => t.id) }) : null,
    layoutOpen ? React.createElement(LayoutModal, { layout, onClose: () => setLayoutOpen(false), onSave: async (next) => { await run(() => api.saveSettings({ homeModules: next.map((m, i) => ({ id: m.id, hidden: !!m.hidden, order: i })) }), { successMsg: '已保存布局' }); setLayoutOpen(false) } }) : null,
    drawer ? React.createElement(QuoteDrawer, {
      key: (drawer.quoteId || 'q') + ':' + (drawer.startWriting ? 'write' : 'view'),
      quoteId: drawer.quoteId, quoteSnapshot: drawer.quote || quoteDq?.quote || null,
      startWriting: !!drawer.startWriting, navigate,
      onClose: () => setDrawer(null),
      onQuoteChanged: () => { loadQuote(); reloadToday() },
    }) : null,
    editingTask ? React.createElement(TaskModal, { task: editingTask, defaultDate: editingTask.id ? undefined : today.date, onClose: () => setEditingTask(null), onSaved: () => { setEditingTask(null); reloadToday() } }) : null,
    editingEvent ? React.createElement(EventModal, { event: editingEvent, defaultDate: today.date, onClose: () => setEditingEvent(null), onSaved: () => { setEditingEvent(null); reloadToday() } }) : null,
    editingGoal ? React.createElement(GoalModal, { goal: editingGoal, onClose: () => setEditingGoal(null), onSaved: () => { setEditingGoal(null); reloadToday() } }) : null,
    reschedule ? React.createElement(RescheduleModal, { task: reschedule, onClose: () => setReschedule(null), onSaved: () => { setReschedule(null); reloadToday() } }) : null,
    newArticleOpen ? React.createElement(ArticleCreateModal, { onClose: () => setNewArticleOpen(false), onCreated: (a) => { setNewArticleOpen(false); openArticle(a) } }) : null,
    articlePickerOpen ? React.createElement(ArticlePickerModal, { onClose: () => setArticlePickerOpen(false), onPick: (a) => { setArticlePickerOpen(false); openArticle(a) }, onNew: () => { setArticlePickerOpen(false); setNewArticleOpen(true) } }) : null,
  )
}

// ---------------------------------------------------------------------------
// 首页模块
// ---------------------------------------------------------------------------

function ModuleHead({ icon, title, children }) {
  return React.createElement('div', { className: 'pwb-module-head' },
    React.createElement('div', { className: 'pwb-module-title' }, React.createElement(Icon, { name: icon, size: 15 }), React.createElement('span', null, title)),
    children ? React.createElement('div', { className: 'pwb-module-actions' }, children) : null,
  )
}

function EmptyRow({ text, children }) {
  return React.createElement('div', { className: 'pwb-module-empty' },
    React.createElement('span', null, text),
    children ? React.createElement('span', { className: 'pwb-actions', style: { gap: 6 } }, children) : null,
  )
}

function Today3Module({ today, onPick, onOpenTask, onComplete, onRemove }) {
  return React.createElement('section', { className: 'pwb-module', 'data-module': 'today3' },
    React.createElement(ModuleHead, { icon: 'target', title: '今天三件事' },
      React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: onPick }, today.focus.length ? '更换' : '选择'),
    ),
    today.focus.length === 0
      ? React.createElement(EmptyRow, { text: '从待办中选出最多三件重点任务。' },
          React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onPick }, '选择三件事'))
      : today.focus.map((t, i) => React.createElement('div', { key: t.id, className: 'pwb-focus-row' },
          React.createElement('span', { className: 'pwb-focus-index' }, i + 1),
          React.createElement(Checkbox, { checked: false, onChange: () => onComplete(t) }),
          React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', style: { flex: 1 }, onClick: () => onOpenTask(t) }, t.title),
          React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'close', 'aria-label': '移出今天三件事', onClick: () => onRemove(t) }),
        )),
  )
}

function TodayTasksModule({ today, onNew, onOpen, onToggle, onAll }) {
  return React.createElement('section', { className: 'pwb-module', 'data-module': 'todayTasks' },
    React.createElement(ModuleHead, { icon: 'list', title: '今日待办' },
      React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: onAll }, '全部待办'),
      React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNew }, '新增待办'),
    ),
    today.todaysTasks.length === 0
      ? React.createElement(EmptyRow, { text: '今天没有到期的待办。' },
          React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNew }, '新增待办'))
      : today.todaysTasks.map((t) => React.createElement('div', { key: t.id, className: 'pwb-focus-row' },
          React.createElement(Checkbox, { checked: t.status === 'done', onChange: () => onToggle(t) }),
          React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', style: { flex: 1, textDecoration: t.status === 'done' ? 'line-through' : 'none', color: t.status === 'done' ? 'var(--pwb-muted)' : undefined }, onClick: () => onOpen(t) }, t.title),
          t.estimateMin ? React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `预计 ${t.estimateMin} 分钟`) : null,
        )),
  )
}

function TimelineModule({ today, onNew, onOpen }) {
  return React.createElement('section', { className: 'pwb-module', 'data-module': 'timeline' },
    React.createElement(ModuleHead, { icon: 'clock', title: '接下来的日程' },
      React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNew }, '新增日程'),
    ),
    today.events.length === 0
      ? React.createElement(EmptyRow, { text: '今天没有安排。' },
          React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNew }, '新增日程'))
      : React.createElement('div', { className: 'pwb-timeline' },
          today.events.slice(0, 12).map((e) => React.createElement('button', { key: e.instanceId, type: 'button', className: 'pwb-tl', onClick: () => onOpen(e) },
            React.createElement('span', { className: 'pwb-tl-time' }, e.allDay ? '全天' : e.startTime),
            React.createElement('span', { className: 'pwb-tl-main' },
              React.createElement('span', { className: 'pwb-tl-title' }, e.title),
              e.recurrence?.freq ? React.createElement(Tag, { tone: 'purple' }, '重复') : null,
              e.reminder ? React.createElement(Tag, { tone: 'blue' }, '提醒') : null,
            ),
          )),
        ),
  )
}

function CarryoverModule({ today, onOpen, onComplete, onMoveToday, onReschedule, onCancel, onAll }) {
  return React.createElement('section', { className: 'pwb-module', 'data-module': 'carryover' },
    React.createElement(ModuleHead, { icon: 'list', title: '昨日遗留' },
      React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: onAll }, '查看全部待办'),
    ),
    today.carryover.length === 0
      ? React.createElement(EmptyRow, { text: '没有遗留任务。' })
      : today.carryover.map((t) => React.createElement('div', { key: t.id, className: 'pwb-item', style: { alignItems: 'center', flexWrap: 'wrap' } },
          React.createElement('div', { className: 'pwb-item-main' },
            React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', onClick: () => onOpen(t) }, t.title),
            React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `原定 ${t.due || '无日期'}`),
          ),
          React.createElement('div', { className: 'pwb-actions', style: { gap: 4 } },
            React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'check', onClick: () => onComplete(t) }, '完成'),
            React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => onMoveToday(t) }, '移到今天'),
            React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => onReschedule(t) }, '重新排期'),
            React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => onCancel(t) }, '取消'),
          ),
        )),
  )
}

function ContinueModule({ today, allArticles, onNew, onPick, onOpen }) {
  const recent = today.recentArticles
  return React.createElement('section', { className: 'pwb-module', 'data-module': 'continue' },
    React.createElement(ModuleHead, { icon: 'pen', title: '继续上次工作' },
      React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNew }, '新建稿件'),
      React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: onPick }, '打开已有稿件'),
    ),
    recent.length === 0
      ? React.createElement(EmptyRow, { text: allArticles.length ? '还没有最近编辑的稿件。' : '还没有稿件，新建一篇开始写作。' },
          React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNew }, '新建稿件'),
          allArticles.length ? React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: onPick }, '打开已有稿件') : null)
      : recent.map((a) => React.createElement('button', { key: a.id, type: 'button', className: 'pwb-item clickable', style: { alignItems: 'center', width: '100%', textAlign: 'left' }, onClick: () => onOpen(a) },
          React.createElement('span', { className: 'pwb-item-main' },
            React.createElement('span', { className: 'title', style: { display: 'block' } }, a.title || '未命名'),
            React.createElement('span', { style: { display: 'block', fontSize: 12, color: 'var(--pwb-muted)' } }, '最近编辑 ' + (a.updatedAt || '').slice(0, 10)),
          ),
          React.createElement(Icon, { name: 'arrowRight', size: 14 }),
        )),
  )
}

function GoalsModule({ today, onNew, onOpen, onAll }) {
  const goals = today.goalSummaries
  return React.createElement('section', { className: 'pwb-module', 'data-module': 'goals' },
    React.createElement(ModuleHead, { icon: 'target', title: '目标摘要' },
      goals.length > 6 ? React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: onAll }, '查看全部') : null,
      React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNew }, '新建目标'),
    ),
    goals.length === 0
      ? React.createElement(EmptyRow, { text: '还没有目标。' },
          React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNew }, '新建目标'))
      : goals.slice(0, 6).map((g) => React.createElement('button', { key: g.id, type: 'button', className: 'pwb-goal-mini', onClick: () => onOpen(g) },
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between', gap: 8 } },
            React.createElement('span', { className: 'pwb-goal-mini-title' }, g.title),
            React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)', whiteSpace: 'nowrap' } }, g.progress?.label || '待设置'),
          ),
          React.createElement('div', { className: 'pwb-goal-mini-meta' },
            React.createElement('div', { style: { flex: 1 } }, React.createElement(ProgressBar, { percent: g.progress?.percent })),
            g.nextStep ? React.createElement('span', { className: 'pwb-goal-mini-next' }, '下一步：' + g.nextStep) : null,
          ),
        )),
  )
}

function ProgressBar({ percent }) {
  const p = percent == null ? 0 : Math.min(100, Math.max(0, percent))
  return React.createElement('div', { className: 'pwb-bar' }, React.createElement('i', { style: { width: `${p}%` } }))
}

// ---------------------------------------------------------------------------
// 今天三件事选择
// ---------------------------------------------------------------------------

function FocusPicker({ current, onSave, onClose }) {
  const { state } = useWorkbench()
  const [sel, setSel] = React.useState(() => [...current])
  const todos = (state?.tasks || []).filter((t) => t.status !== 'done' && t.status !== 'cancelled' && !t.archivedAt)
  const toggle = (id) => setSel((s) => s.includes(id) ? s.filter((x) => x !== id) : (s.length < 3 ? [...s, id] : s))
  return React.createElement(Modal, {
    title: '选择今天三件事', onClose, width: 520,
    footer: [
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: 'primary', icon: 'check', onClick: () => onSave(sel) }, `确定（${sel.length}/3）`),
    ],
  },
    React.createElement('div', { style: { maxHeight: 380, overflowY: 'auto' } },
      todos.length === 0
        ? React.createElement(Empty, { hint: '暂无待办，先去「日程与待办」创建一个。' })
        : todos.map((t) => React.createElement('button', { key: t.id, type: 'button', className: 'pwb-pick-row', onClick: () => toggle(t.id) },
            React.createElement('span', { style: { flex: 1, textAlign: 'left' } }, t.title),
            React.createElement(Checkbox, { checked: sel.includes(t.id), onChange: () => toggle(t.id) }),
          )),
    ),
  )
}

// ---------------------------------------------------------------------------
// 首页布局编辑
// ---------------------------------------------------------------------------

function LayoutModal({ layout, onClose, onSave }) {
  const { state, run } = useWorkbench()
  const [rows, setRows] = React.useState(() => layout.map((m) => ({ ...m })))
  const [busy, setBusy] = React.useState(false)
  const move = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= rows.length) return
    const next = rows.slice()
    ;[next[i], next[j]] = [next[j], next[i]]
    setRows(next)
  }
  const toggleHidden = (i) => setRows((r) => r.map((x, j) => j === i ? { ...x, hidden: !x.hidden } : x))
  const reset = () => setRows(MODULE_DEFS.map((m) => ({ id: m.id, hidden: false })))
  const submit = async () => { setBusy(true); await onSave(rows); setBusy(false) }
  return React.createElement(Modal, {
    title: '首页布局', onClose, width: 480,
    footer: [
      React.createElement(Button, { key: 'r', variant: 'ghost', onClick: reset, style: { marginRight: 'auto' } }, '恢复默认'),
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: 'primary', icon: 'check', onClick: submit, disabled: busy }, '保存布局'),
    ],
  },
    React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', marginBottom: 8 } }, '调整首页模块的顺序，或隐藏暂时不用的模块。'),
    React.createElement('div', { className: 'pwb-layout-row', style: { marginBottom: 6 } },
      React.createElement('span', { className: 'pwb-layout-label' }, '显示每日一言（日期下方）'),
      React.createElement(Toggle, {
        checked: state?.settings?.dailyQuote?.enabled !== false,
        onChange: (v) => run(() => api.saveSettings({ dailyQuote: { enabled: v } }), { successMsg: v ? '已显示每日一言' : '已隐藏每日一言（记录保留）' }),
      }),
    ),
    React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)', margin: '0 0 10px' } }, '与设置 → 每日一言共用同一开关；关闭后首页不占位，历史与感悟全部保留。'),
    rows.map((m, i) => React.createElement('div', { key: m.id, className: 'pwb-layout-row', 'data-hidden': m.hidden ? '1' : '0' },
      React.createElement('span', { className: 'pwb-layout-label' }, MODULE_LABEL[m.id] || m.id),
      React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'up', 'aria-label': `上移${MODULE_LABEL[m.id] || ''}`, onClick: () => move(i, -1), disabled: i === 0 }),
      React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'down', 'aria-label': `下移${MODULE_LABEL[m.id] || ''}`, onClick: () => move(i, 1), disabled: i === rows.length - 1 }),
      React.createElement(Button, { size: 'sm', variant: 'ghost', icon: m.hidden ? 'eyeOff' : 'eye', 'aria-label': m.hidden ? `显示${MODULE_LABEL[m.id] || ''}` : `隐藏${MODULE_LABEL[m.id] || ''}`, onClick: () => toggleHidden(i) }),
    )),
  )
}
