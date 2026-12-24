import React from 'react'
import { useWorkbench } from '../store.jsx'
import { Icon, Button, Checkbox, Tag, Modal, Input, Textarea, Select, Empty, Field } from '../components.jsx'
import { api } from '../api.js'
import { TaskModal, EventModal } from '../editors.jsx'
import { addDays, todayKey, weekStart, monthStart, monthEnd, weekdayLabel, anchorLabel, formatCn, monthGrid, MONTH_WEEKDAYS, shiftMonthKey } from '../dates.js'

export function CalendarPage({ navigate }) {
  const { state, run, refresh } = useWorkbench()
  const [view, setView] = React.useState('list')
  const [anchor, setAnchor] = React.useState(() => todayKey())
  const [selectedDate, setSelectedDate] = React.useState(() => todayKey())
  const [rangeEvents, setRangeEvents] = React.useState([])
  const [editingTask, setEditingTask] = React.useState(null)
  const [editingEvent, setEditingEvent] = React.useState(null)
  const [dayDetail, setDayDetail] = React.useState(null)
  const [lastDeleted, setLastDeleted] = React.useState(null)

  // 请求序号守卫：快速连续翻月/切周时只接受最后一次请求的结果，旧响应不能覆盖当前范围。
  const rangeSeq = React.useRef(0)
  const rangeKeyRef = React.useRef('')
  const anchorRef = React.useRef(anchor)
  const selectedRef = React.useRef(selectedDate)
  React.useEffect(() => { anchorRef.current = anchor }, [anchor])
  React.useEffect(() => { selectedRef.current = selectedDate }, [selectedDate])

  const loadRange = React.useCallback(async () => {
    const seq = ++rangeSeq.current
    if (view === 'list') return
    const from = view === 'day' ? anchor : view === 'week' ? weekStart(anchor) : monthStart(anchor)
    const to = view === 'day' ? anchor : view === 'week' ? addDays(from, 6) : monthEnd(anchor)
    const key = `${view}:${from}:${to}`
    if (rangeKeyRef.current !== key) { rangeKeyRef.current = key; setRangeEvents([]) }
    try {
      const r = await api.eventsRange(from, to)
      if (seq !== rangeSeq.current) return
      setRangeEvents(r.items || [])
    } catch {
      if (seq === rangeSeq.current) setRangeEvents([])
    }
  }, [view, anchor])

  React.useEffect(() => { loadRange() }, [loadRange, state])

  // 月视图：按“当前显示的年月”翻一个自然月，日期钳制到目标月最后一天（31 → 2 月 28/29，不会跳到 3 月）。
  // 使用 refs 同步推进，连续快速点击也不会基于旧 anchor 计算；日/周视图保留 ±1 天 / ±7 天。
  const moveRange = (direction) => {
    if (view === 'month') {
      const next = shiftMonthKey(anchorRef.current, selectedRef.current, direction)
      anchorRef.current = next
      selectedRef.current = next
      setAnchor(next)
      setSelectedDate(next)
      return
    }
    const step = view === 'week' ? 7 * direction : direction
    const next = addDays(anchorRef.current, step)
    anchorRef.current = next
    selectedRef.current = next
    setAnchor(next)
    setSelectedDate(next)
  }
  const goToday = () => {
    const t = todayKey()
    anchorRef.current = t
    selectedRef.current = t
    setAnchor(t)
    setSelectedDate(t)
  }

  const tasks = (state?.tasks || []).filter((t) => !t.archivedAt)

  const byDate = React.useMemo(() => {
    const map = new Map()
    const ensure = (d) => { if (!map.has(d)) map.set(d, { events: [], tasks: [] }); return map.get(d) }
    for (const e of rangeEvents) ensure(e.startDate).events.push(e)
    for (const t of tasks) if (t.due) ensure(t.due).tasks.push(t)
    for (const v of map.values()) {
      v.events.sort((a, b) => (a.allDay ? '00:00' : a.startTime || '00:00').localeCompare(b.allDay ? '00:00' : b.startTime || '00:00'))
    }
    return map
  }, [rangeEvents, tasks])

  const openDay = (d) => { selectedRef.current = d; setSelectedDate(d); setDayDetail(d) }

  const openEvent = (e) => {
    setDayDetail(null)
    setEditingEvent(e)
  }
  const openTask = (t) => {
    setDayDetail(null)
    setEditingTask(t)
  }

  const onEventSaved = () => { setEditingEvent(null); loadRange(); refresh() }
  const onTaskSaved = () => { setEditingTask(null); loadRange(); refresh() }
  const onDeleted = (kind, res, title) => {
    const r = res?.recycle
    setEditingEvent(null); setEditingTask(null); setDayDetail(null)
    if (r?.recycleId) setLastDeleted({ kind, recycleId: r.recycleId, title })
    loadRange(); refresh()
  }
  const undoDelete = async () => {
    if (!lastDeleted) return
    await run(() => api.restoreRecycled(lastDeleted.recycleId), { successMsg: '已撤销删除' })
    setLastDeleted(null); loadRange(); refresh()
  }

  const startNewEvent = (date) => setEditingEvent({ startDate: date })
  const startNewTask = (date) => setEditingTask({ due: date })

  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('div', { className: 'pwb-page-head' },
      React.createElement('div', null,
        React.createElement('h1', { className: 'pwb-h1' }, '日程与待办'),
        React.createElement('p', { className: 'pwb-sub' }, '截止时间与执行时间分开保存；移动日程不会改变任务截止日期。'),
      ),
      React.createElement('div', { className: 'pwb-actions' },
        [['list', '列表'], ['day', '日'], ['week', '周'], ['month', '月']].map(([v, l]) => React.createElement(Button, { key: v, size: 'sm', variant: view === v ? 'primary' : 'ghost', onClick: () => setView(v), 'aria-pressed': view === v }, l)),
        React.createElement(Button, { variant: 'primary', size: 'sm', icon: 'plus', onClick: () => startNewTask(view === 'list' ? todayKey() : (view === 'month' ? selectedDate : anchor)) }, '新增待办'),
        React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => startNewEvent(view === 'list' ? todayKey() : (view === 'month' ? selectedDate : anchor)) }, '新增日程'),
      ),
    ),

    lastDeleted ? React.createElement('div', { className: 'pwb-undo-bar', role: 'status' },
      React.createElement('span', null, `已删除「${String(lastDeleted.title || '').slice(0, 24)}」`),
      React.createElement('div', { className: 'pwb-actions', style: { gap: 6 } },
        React.createElement(Button, { size: 'sm', icon: 'undo', onClick: undoDelete }, '撤销'),
        React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setLastDeleted(null) }, '关闭'),
      ),
    ) : null,

    view !== 'list' && React.createElement('div', { className: 'pwb-toolbar' },
      React.createElement('div', { className: 'pwb-toolbar-group', role: 'group', 'aria-label': '浏览日期' },
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'back', 'aria-label': view === 'month' ? '上个月' : view === 'week' ? '上一周' : '前一天', title: view === 'month' ? '上个月' : view === 'week' ? '上一周' : '前一天', 'data-pwb': 'calendar-prev', onClick: () => moveRange(-1) }),
        React.createElement('span', { style: { fontWeight: 600, minWidth: 150, textAlign: 'center' }, 'aria-live': 'polite', 'data-pwb': 'calendar-title' }, anchorLabel(anchor, view)),
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'arrowRight', 'aria-label': view === 'month' ? '下个月' : view === 'week' ? '下一周' : '后一天', title: view === 'month' ? '下个月' : view === 'week' ? '下一周' : '后一天', 'data-pwb': 'calendar-next', onClick: () => moveRange(1) }),
        React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: goToday, title: '回到当前年月并定位今天', 'data-pwb': 'calendar-today' }, '今天'),
      ),
    ),

    view === 'list' ? React.createElement(ListView, { tasks, events: state?.events || [], onEditTask: setEditingTask, onEditEvent: (e) => setEditingEvent({ ...e, instanceDate: e.recurrence ? e.startDate : undefined }), onNewEvent: () => startNewEvent(todayKey()), onNewTask: () => startNewTask(todayKey()) })
      : view === 'month'
        ? React.createElement(MonthView, { anchor, byDate, selectedDate, today: todayKey(), onOpenDay: openDay, onOpenEvent: openEvent, onOpenTask: openTask })
        : view === 'week'
          ? React.createElement(WeekView, { anchor, byDate, today: todayKey(), selectedDate, onOpenDay: openDay, onOpenEvent: openEvent, onOpenTask: openTask, onAdd: (d) => startNewEvent(d) })
          : React.createElement(DayAgenda, { date: anchor, events: (byDate.get(anchor)?.events || []), tasks: (byDate.get(anchor)?.tasks || []), onOpenEvent: openEvent, onOpenTask: openTask, onAddEvent: () => startNewEvent(anchor), onAddTask: () => startNewTask(anchor) }),

    dayDetail ? React.createElement(Modal, {
      title: `${formatCn(dayDetail)} ${weekdayLabel(dayDetail)}${dayDetail === todayKey() ? ' · 今天' : ''}`,
      onClose: () => setDayDetail(null), width: 560,
      footer: [
        React.createElement(Button, { key: 'c', variant: 'ghost', onClick: () => setDayDetail(null) }, '关闭'),
        React.createElement(Button, { key: 't', icon: 'plus', onClick: () => { setDayDetail(null); startNewTask(dayDetail) } }, '新增待办'),
        React.createElement(Button, { key: 'e', variant: 'primary', icon: 'plus', onClick: () => { setDayDetail(null); startNewEvent(dayDetail) } }, '新增日程'),
      ],
    },
      React.createElement(DayAgenda, { date: dayDetail, events: byDate.get(dayDetail)?.events || [], tasks: byDate.get(dayDetail)?.tasks || [], onOpenEvent: openEvent, onOpenTask: openTask, onAddEvent: () => startNewEvent(dayDetail), onAddTask: () => startNewTask(dayDetail), hideHeading: true }),
    ) : null,

    editingTask ? React.createElement(TaskModal, { task: editingTask, defaultDate: editingTask.id ? undefined : (editingTask.due || anchor), onClose: () => setEditingTask(null), onSaved: onTaskSaved, onDeleted: (res) => onDeleted('tasks', res, editingTask.title) }) : null,
    editingEvent ? React.createElement(EventModal, { event: editingEvent, defaultDate: anchor, onClose: () => setEditingEvent(null), onSaved: onEventSaved, onDeleted: (res) => onDeleted('events', res, editingEvent.title) }) : null,
  )
}

// ---------------------------------------------------------------------------
// 列表视图
// ---------------------------------------------------------------------------

function ListView({ tasks, events, onEditTask, onEditEvent, onNewEvent, onNewTask }) {
  const { run } = useWorkbench()
  const [filter, setFilter] = React.useState('open')
  const today = todayKey()
  const shown = tasks.filter((t) => filter === 'open' ? t.status === 'todo' || t.status === 'doing' : filter === 'done' ? t.status === 'done' : filter === 'overdue' ? (t.due && t.due < today && t.status !== 'done' && t.status !== 'cancelled') : true)
  const sortedEvents = events.slice().sort((a, b) => (a.startDate + (a.startTime || '')).localeCompare(b.startDate + (b.startTime || '')))
  return React.createElement('div', { className: 'pwb-grid cols-2', style: { marginTop: 8 } },
    React.createElement('div', { className: 'pwb-card' },
      React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between', marginBottom: 8 } },
        React.createElement('div', { className: 'pwb-row', style: { gap: 8 } },
          React.createElement('div', { className: 'pwb-h2', style: { margin: 0 } }, '待办'),
          React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'plus', onClick: onNewTask }, '新增'),
        ),
        React.createElement('div', { className: 'pwb-actions', style: { gap: 4 } },
          [['open', '进行中'], ['done', '已完成'], ['overdue', '逾期'], ['all', '全部']].map(([k, l]) => React.createElement(Button, { key: k, size: 'sm', variant: filter === k ? 'primary' : 'ghost', onClick: () => setFilter(k) }, l)),
        ),
      ),
      shown.map((t) => React.createElement('div', { key: t.id, className: 'pwb-item', 'data-done': t.status === 'done' ? '1' : '0', style: { alignItems: 'center' } },
        React.createElement(Checkbox, { checked: t.status === 'done', onChange: () => run(() => t.status === 'done' ? api.reopenTask(t.id) : api.completeTask(t.id)) }),
        React.createElement('div', { className: 'pwb-item-main' },
          React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', onClick: () => onEditTask(t) }, t.title),
          React.createElement('div', { className: 'pwb-row', style: { gap: 6, marginTop: 2 } },
            t.due ? React.createElement(Tag, { tone: 'blue' }, `截止 ${t.due}`) : null,
            t.status === 'cancelled' ? React.createElement(Tag, { tone: 'gray' }, '已取消') : null,
            t.priority > 1 ? React.createElement(Tag, { tone: 'apricot' }, '重要') : null,
            t.estimateMin ? React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `预计 ${t.estimateMin}m`) : null,
          ),
        ),
      )),
      shown.length === 0 ? React.createElement(Empty, { hint: filter === 'open' ? '没有进行中的待办。' : '没有匹配的待办。' }) : null,
    ),
    React.createElement('div', { className: 'pwb-card' },
      React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between', marginBottom: 8 } },
        React.createElement('div', { className: 'pwb-h2', style: { margin: 0 } }, '日程'),
        React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onNewEvent }, '新增'),
      ),
      sortedEvents.length === 0 ? React.createElement(Empty, { hint: '没有日程。' }) :
        sortedEvents.map((e) => React.createElement('div', { key: e.id, className: 'pwb-item', style: { alignItems: 'center' } },
          React.createElement('div', { className: 'pwb-item-main' },
            React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', onClick: () => onEditEvent(e) }, e.title || '未命名日程'),
            React.createElement('div', { className: 'pwb-row', style: { gap: 6, marginTop: 2 } },
              React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `${e.startDate} ${e.allDay ? '全天' : (e.startTime || '')}`),
              e.recurrence?.freq ? React.createElement(Tag, { tone: 'purple' }, '重复') : null,
            ),
          ),
        )),
    ),
  )
}

// ---------------------------------------------------------------------------
// 月视图
// ---------------------------------------------------------------------------

function MonthView({ anchor, byDate, selectedDate, today, onOpenDay, onOpenEvent, onOpenTask }) {
  const cells = monthGrid(anchor)
  const [expanded, setExpanded] = React.useState(() => new Set())
  React.useEffect(() => { setExpanded(new Set()) }, [anchor])
  const toggleExpand = (e, d) => {
    e.stopPropagation()
    setExpanded((prev) => { const next = new Set(prev); if (next.has(d)) next.delete(d); else next.add(d); return next })
  }
  return React.createElement('div', { className: 'pwb-month', role: 'grid', 'aria-label': anchorLabel(anchor, 'month') },
    // 月历固定周一为一周的第一列：一、二、三、四、五、六、日
    MONTH_WEEKDAYS.map((w) => React.createElement('div', { key: w, className: 'pwb-month-wd', role: 'columnheader' }, w)),
    cells.map((d, i) => {
      if (!d) return React.createElement('div', { key: 'x' + i, 'aria-hidden': 'true' })
      const day = byDate.get(d) || { events: [], tasks: [] }
      const items = [
        ...day.events.map((e) => ({ kind: 'event', id: e.instanceId || e.id, title: e.title || '未命名日程', time: e.allDay ? '全天' : (e.startTime || ''), done: false, ref: e })),
        ...day.tasks.map((t) => ({ kind: 'task', id: t.id, title: t.title || '未命名待办', time: t.status === 'done' ? '已完成' : '', done: t.status === 'done', ref: t })),
      ]
      const isOpen = expanded.has(d)
      const shown = isOpen ? items : items.slice(0, 2)
      const rest = items.length - shown.length
      return React.createElement('div', {
        key: d, className: 'pwb-day-cell', role: 'button', tabIndex: 0,
        'data-today': d === today ? '1' : '0',
        'data-selected': d === selectedDate ? '1' : '0',
        'data-empty': items.length === 0 ? '1' : '0',
        'aria-label': `${formatCn(d)} ${weekdayLabel(d)}，${items.length} 项记录`,
        onClick: () => onOpenDay(d),
        onKeyDown: (e) => { if (e.target !== e.currentTarget) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenDay(d) } },
      },
        React.createElement('div', { className: 'pwb-day-head' },
          React.createElement('span', { className: 'pwb-day-num' }, +d.slice(8)),
          d === today ? React.createElement('span', { className: 'pwb-day-today-tag' }, '今天') : null,
        ),
        shown.map((it) => React.createElement(DayLine, { key: it.kind + ':' + it.id, it, onOpen: () => it.kind === 'event' ? onOpenEvent(it.ref) : onOpenTask(it.ref) })),
        rest > 0 ? React.createElement('button', {
          type: 'button', className: 'pwb-day-more', 'data-pwb': 'day-more', 'aria-label': `${d} 还有 ${rest} 项，展开查看`, title: `展开其余 ${rest} 项`,
          onClick: (e) => toggleExpand(e, d),
        }, `还有 ${rest} 项`) : null,
        isOpen && items.length > 2 ? React.createElement('button', {
          type: 'button', className: 'pwb-day-more', 'data-pwb': 'day-collapse', 'aria-label': `${d} 收起更多事项`, title: '收起',
          onClick: (e) => toggleExpand(e, d),
        }, '收起') : null,
        items.length === 0 ? React.createElement('div', { className: 'pwb-day-empty', 'data-pwb': 'day-empty-hint', 'aria-hidden': 'true' }, '＋ 新增') : null,
      )
    }),
  )
}

// 月/周视图共用的一行事项：类型标记 + 标题（单行省略）+ 时间/状态（次要）。
// 日程是圆点、待办是方框，不依赖颜色区分；点击打开完整编辑弹窗；超长标题可看 title 提示与弹窗全文。
function DayLine({ it, onOpen }) {
  const title = `${it.title}${it.time ? ' · ' + it.time : ''}`
  return React.createElement('button', {
    type: 'button', className: 'pwb-day-line', 'data-kind': it.kind, 'data-done': it.done ? '1' : '0', title,
    onClick: (e) => { e.stopPropagation(); onOpen() },
  },
    React.createElement('span', { className: 'pwb-day-line-main' },
      React.createElement('span', { className: 'pwb-day-mark', 'aria-hidden': 'true' }),
      React.createElement('span', { className: 'pwb-day-line-text' }, it.title),
    ),
    it.time ? React.createElement('span', { className: 'pwb-day-line-time' }, it.time) : null,
  )
}

// ---------------------------------------------------------------------------
// 周视图
// ---------------------------------------------------------------------------

function WeekView({ anchor, byDate, today, selectedDate, onOpenDay, onOpenEvent, onOpenTask, onAdd }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart(anchor), i))
  return React.createElement('div', { className: 'pwb-week', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 8, marginTop: 8 } },
    days.map((d) => {
      const day = byDate.get(d) || { events: [], tasks: [] }
      const items = [
        ...day.events.map((e) => ({ kind: 'event', id: e.instanceId || e.id, title: e.title || '未命名日程', time: e.allDay ? '全天' : (e.startTime || ''), ref: e })),
        ...day.tasks.map((t) => ({ kind: 'task', id: t.id, title: t.title || '未命名待办', time: t.status === 'done' ? '已完成' : '', done: t.status === 'done', ref: t })),
      ]
      return React.createElement('div', { key: d, className: 'pwb-card', 'data-today': d === today ? '1' : '0', style: { padding: 10, minHeight: 140, borderColor: d === today ? 'var(--pwb-primary)' : undefined } },
        React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between', gap: 4, marginBottom: 6 } },
          React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', style: { fontSize: 13, fontWeight: 600 }, onClick: () => onOpenDay(d) }, `${d.slice(5)} ${weekdayLabel(d)}${d === today ? ' · 今天' : ''}`),
          React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'plus', 'aria-label': `${d} 新增日程`, onClick: () => onAdd(d) }),
        ),
        items.map((it) => React.createElement(DayLine, { key: it.kind + ':' + it.id, it, onOpen: () => it.kind === 'event' ? onOpenEvent(it.ref) : onOpenTask(it.ref) })),
        items.length === 0 ? React.createElement('div', { className: 'pwb-day-empty' }, '暂无安排') : null,
      )
    }),
  )
}

// ---------------------------------------------------------------------------
// 日视图 / 日期详情
// ---------------------------------------------------------------------------

function DayAgenda({ date, events, tasks, onOpenEvent, onOpenTask, onAddEvent, onAddTask, hideHeading }) {
  return React.createElement('div', { className: 'pwb-day-agenda', style: { marginTop: hideHeading ? 0 : 8 } },
    !hideHeading && React.createElement('div', { className: 'pwb-card' },
      React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between', gap: 8, marginBottom: 8 } },
        React.createElement('div', { className: 'pwb-row', style: { gap: 8 } },
          React.createElement('div', { className: 'pwb-h2', style: { margin: 0 } }, `${formatCn(date)} ${weekdayLabel(date)}`),
          date === todayKey() ? React.createElement(Tag, { tone: 'green' }, '今天') : null,
        ),
        React.createElement('div', { className: 'pwb-actions', style: { gap: 6 } },
          React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onAddEvent }, '新增日程'),
          React.createElement(Button, { size: 'sm', icon: 'plus', onClick: onAddTask }, '新增待办'),
        ),
      ),
      React.createElement(DayAgendaBody, { events, tasks, onOpenEvent, onOpenTask }),
    ),
    hideHeading && React.createElement(DayAgendaBody, { events, tasks, onOpenEvent, onOpenTask }),
  )
}

function DayAgendaBody({ events, tasks, onOpenEvent, onOpenTask }) {
  const { run } = useWorkbench()
  return React.createElement(React.Fragment, null,
    React.createElement('div', { className: 'pwb-day-detail-section' },
      React.createElement('div', { className: 'pwb-h3' }, `日程（${events.length}）`),
      events.length === 0
        ? React.createElement('div', { className: 'pwb-hint' }, '这一天没有日程。')
        : events.map((e) => React.createElement('button', { key: e.instanceId || e.id, type: 'button', className: 'pwb-day-detail-row', onClick: () => onOpenEvent(e) },
            React.createElement('span', { style: { fontSize: 13, color: 'var(--pwb-muted)', width: 46, flexShrink: 0 } }, e.allDay ? '全天' : (e.startTime || '')),
            React.createElement('span', { style: { flex: 1, minWidth: 0, fontSize: 14 } }, e.title || '未命名日程'),
            e.recurrence?.freq ? React.createElement(Tag, { tone: 'purple' }, '重复') : null,
            React.createElement(Icon, { name: 'chevron', size: 13 }),
          )),
    ),
    React.createElement('div', { className: 'pwb-day-detail-section' },
      React.createElement('div', { className: 'pwb-h3' }, `待办（${tasks.length}）`),
      tasks.length === 0
        ? React.createElement('div', { className: 'pwb-hint' }, '这一天没有到期待办。')
        : tasks.map((t) => React.createElement('div', { key: t.id, className: 'pwb-day-detail-row' },
            React.createElement(Checkbox, { checked: t.status === 'done', onChange: () => run(() => t.status === 'done' ? api.reopenTask(t.id) : api.completeTask(t.id)) }),
            React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', style: { flex: 1, textDecoration: t.status === 'done' ? 'line-through' : 'none' }, onClick: () => onOpenTask(t) }, t.title),
            React.createElement(Icon, { name: 'chevron', size: 13 }),
          )),
    ),
  )
}
