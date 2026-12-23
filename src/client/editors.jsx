// 个人工作台 · 共享编辑器（首页 / 日历 / 目标 / 稿件 / 收集箱共用）
// 所有“编辑源记录”的弹窗集中在这里，保证各处行为一致。
import React from 'react'
import { useWorkbench } from './store.jsx'
import { Icon, Button, Checkbox, Tag, Modal, Input, Textarea, Select, Field, Progress, Empty } from './components.jsx'
import { api } from './api.js'
import { todayKey, addDays } from './dates.js'

// ---------------------------------------------------------------------------
// 待办
// ---------------------------------------------------------------------------

export function TaskModal({ task = {}, defaultDate, onClose, onSaved, onDeleted }) {
  const { run, state } = useWorkbench()
  const isNew = !task.id
  const [f, setF] = React.useState(() => ({
    title: task.title || '', notes: task.notes || '', due: task.due || defaultDate || '',
    priority: task.priority ?? 0, estimateMin: task.estimateMin ?? '',
    tags: (task.tags || []).join(','), status: task.status || 'todo',
    goalIds: task.goalIds || [],
  }))
  const goals = (state?.goals || []).filter((g) => g.status !== 'archived')
  const [busy, setBusy] = React.useState(false)
  const [err, setErr] = React.useState('')

  const save = async () => {
    if (!f.title.trim()) { setErr('请填写标题'); return }
    setErr(''); setBusy(true)
    const body = {
      title: f.title.trim(), notes: f.notes, due: f.due || null, priority: +f.priority,
      estimateMin: f.estimateMin === '' ? null : +f.estimateMin, status: f.status,
      tags: f.tags ? f.tags.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [],
      goalIds: f.goalIds || [],
    }
    const r = await run(() => isNew ? api.create('tasks', body) : api.update('tasks', task.id, body))
    setBusy(false)
    if (r.ok) onSaved?.()
  }

  const remove = async () => {
    if (!confirm('删除这条待办？删除后可在「设置 → 回收站」恢复。')) return
    const r = await run(() => api.remove('tasks', task.id), { successMsg: '已删除，可在回收站恢复' })
    if (r.ok) { if (onDeleted) onDeleted(r.res); else onSaved?.() }
  }

  return React.createElement(Modal, {
    title: isNew ? '新建待办' : '编辑待办', onClose, width: 560,
    footer: [
      !isNew ? React.createElement(Button, { key: 'd', variant: 'ghost', icon: 'trash', onClick: remove, style: { marginRight: 'auto', color: 'var(--pwb-danger)' } }, '删除') : null,
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: 'primary', icon: 'check', onClick: save, disabled: busy }, busy ? '保存中…' : '保存'),
    ],
  },
    err ? React.createElement('div', { className: 'pwb-form-error' }, err) : null,
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: f.title, onChange: (e) => setF({ ...f, title: e.target.value }), placeholder: '要做的事…', style: { width: '100%' } })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '截止日期' }, React.createElement(Input, { type: 'date', value: f.due, onChange: (e) => setF({ ...f, due: e.target.value }) })),
      React.createElement(Field, { label: '预计耗时（分钟）' }, React.createElement(Input, { type: 'number', min: 0, value: f.estimateMin, onChange: (e) => setF({ ...f, estimateMin: e.target.value }) })),
    ),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '优先级' }, React.createElement(Select, { value: String(f.priority), onChange: (e) => setF({ ...f, priority: +e.target.value }), options: [['0', '无'], ['1', '低'], ['2', '中'], ['3', '高']].map(([value, label]) => ({ value, label })) })),
      React.createElement(Field, { label: '状态' }, React.createElement(Select, { value: f.status, onChange: (e) => setF({ ...f, status: e.target.value }), options: [['todo', '未开始'], ['doing', '进行中'], ['done', '已完成'], ['cancelled', '已取消']].map(([value, label]) => ({ value, label })) })),
    ),
    React.createElement(Field, { label: '标签（逗号分隔）' }, React.createElement(Input, { value: f.tags, onChange: (e) => setF({ ...f, tags: e.target.value }) })),
    goals.length > 0 && React.createElement(Field, { label: '关联目标（用于计算目标进度）' },
      React.createElement('div', { className: 'pwb-row', style: { gap: 10 } },
        goals.map((g) => {
          const on = (f.goalIds || []).includes(g.id)
          const toggle = (v) => setF((x) => ({ ...x, goalIds: v ? [...new Set([...(x.goalIds || []), g.id])] : (x.goalIds || []).filter((id) => id !== g.id) }))
          return React.createElement('label', { key: g.id, className: 'pwb-row', style: { gap: 6, cursor: 'pointer', fontSize: 14 }, onClick: () => toggle(!on) },
            React.createElement(Checkbox, { checked: on, onChange: (v) => toggle(v) }),
            React.createElement('span', null, g.title),
          )
        }),
      ),
    ),
    React.createElement(Field, { label: '说明' }, React.createElement(Textarea, { value: f.notes, onChange: (e) => setF({ ...f, notes: e.target.value }), rows: 3 })),
  )
}

// ---------------------------------------------------------------------------
// 日程
// ---------------------------------------------------------------------------

const WEEKDAY_NAMES = [['一', 1], ['二', 2], ['三', 3], ['四', 4], ['五', 5], ['六', 6], ['日', 0]]
const REMINDER_OPTIONS = [['0', '不提醒'], ['5', '提前 5 分钟'], ['10', '提前 10 分钟'], ['15', '提前 15 分钟'], ['30', '提前 30 分钟'], ['60', '提前 1 小时']]

function addMinutes(hm, mins) {
  const [h, m] = String(hm || '09:00').split(':').map(Number)
  const total = (h * 60 + m + mins + 1440) % 1440
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

export function EventModal({ event = {}, defaultDate, onClose, onSaved, onDeleted }) {
  const { run } = useWorkbench()
  const isNew = !event.id
  const occurrenceDate = event.instanceDate || event.startDate || defaultDate || todayKey()
  const isRecurring = !isNew && !!(event.recurrence && event.recurrence.freq)
  const init = React.useMemo(() => {
    const startDate = occurrenceDate
    const allDay = !!event.allDay
    const startTime = event.startTime || '09:00'
    const endTime = event.endTime || addMinutes(startTime, 60)
    const endDate = event.endDate || startDate
    const rec = isRecurring ? JSON.parse(JSON.stringify(event.recurrence)) : null
    return { startDate, endDate, startTime, endTime, allDay, rec }
  }, [event.id])

  const [f, setF] = React.useState(() => ({
    title: event.title || '', notes: event.notes || '', allDay: init.allDay,
    startDate: init.startDate, endDate: init.endDate, startTime: init.startTime, endTime: init.endTime,
    reminder: event.reminder?.minutesBefore ?? 0,
    freq: init.rec?.freq || 'none', interval: init.rec?.interval || 1,
    weekdays: init.rec?.byweekday || [],
    monthDay: init.rec?.bymonthday || Number(String(init.startDate).slice(8, 10)),
    endType: init.rec?.end?.type || 'never', endUntil: init.rec?.end?.until || '', endCount: init.rec?.end?.count || 3,
    mode: 'series',
  }))
  const [busy, setBusy] = React.useState(false)
  const [err, setErr] = React.useState('')
  const set = (patch) => setF((x) => ({ ...x, ...patch }))

  React.useEffect(() => {
    if (!isRecurring) return
    if (f.mode === 'this') set({ startDate: occurrenceDate, endDate: event.endDate || occurrenceDate })
    // mode=series 时保留当前开始日期，由用户决定是否修改；未改动时不会覆盖系列基准日
  }, [f.mode])

  const buildRecurrence = () => {
    if (f.freq === 'none') return null
    const end = f.endType === 'until' ? { type: 'until', until: f.endUntil || addDays(f.startDate, 30) }
      : f.endType === 'count' ? { type: 'count', count: Math.max(1, +f.endCount || 1) } : { type: 'never' }
    const rec = { freq: f.freq, interval: Math.max(1, +f.interval || 1), end }
    if (f.freq === 'weekly') rec.byweekday = (f.weekdays && f.weekdays.length) ? f.weekdays : [new Date(f.startDate + 'T00:00:00').getDay()]
    if (f.freq === 'monthly') rec.bymonthday = Math.min(31, Math.max(1, +f.monthDay || 1))
    return rec
  }

  const save = async () => {
    if (!f.title.trim()) { setErr('请填写标题'); return }
    setErr(''); setBusy(true)
    let endDate = f.endDate || f.startDate
    if (!f.allDay && endDate === f.startDate && f.endTime <= f.startTime) endDate = addDays(f.startDate, 1)
    const body = {
      title: f.title.trim(), notes: f.notes, allDay: f.allDay,
      startDate: f.startDate, endDate: f.allDay ? f.startDate : endDate,
      startTime: f.allDay ? null : f.startTime, endTime: f.allDay ? null : f.endTime,
      reminder: f.reminder && +f.reminder > 0 ? { minutesBefore: +f.reminder } : null,
      recurrence: buildRecurrence(),
    }
    let r
    if (isNew) r = await run(() => api.create('events', body), { successMsg: '已保存' })
    else if (isRecurring && f.mode === 'this') r = await run(() => api.eventOccurrence(event.id, { instanceDate: occurrenceDate, mode: 'this', patch: body }), { successMsg: '已保存仅本次' })
    else {
      // 编辑整个系列：未改动日期时，不把当前发生日的日期写回系列基准日
      const patch = { ...body }
      if (isRecurring) {
        if (f.startDate === occurrenceDate) delete patch.startDate
        if (f.endDate === (event.endDate || occurrenceDate)) delete patch.endDate
        if (f.allDay !== init.allDay) { patch.startTime = body.startTime; patch.endTime = body.endTime }
      }
      r = await run(() => api.update('events', event.id, patch), { successMsg: '已保存' })
    }
    setBusy(false)
    if (r.ok) onSaved?.()
  }

  const remove = async () => {
    const msg = isRecurring ? '删除这个重复日程的整个系列？删除后可在「设置 → 回收站」恢复。' : '删除这条日程？删除后可在「设置 → 回收站」恢复。'
    if (!confirm(msg)) return
    const r = await run(() => api.remove('events', event.id), { successMsg: '已删除，可在回收站恢复' })
    if (r.ok) { if (onDeleted) onDeleted(r.res); else onSaved?.() }
  }

  const timeRow = !f.allDay ? React.createElement('div', { className: 'pwb-field-row' },
    React.createElement(Field, { label: '开始时间' }, React.createElement(Input, { type: 'time', value: f.startTime, onChange: (e) => set({ startTime: e.target.value }) })),
    React.createElement(Field, { label: '结束时间' }, React.createElement(Input, { type: 'time', value: f.endTime, onChange: (e) => set({ endTime: e.target.value }) })),
    React.createElement(Field, { label: '结束日期' }, React.createElement(Input, { type: 'date', value: f.endDate, onChange: (e) => set({ endDate: e.target.value }) })),
  ) : null

  return React.createElement(Modal, {
    title: isNew ? '新建日程' : '编辑日程', onClose, width: 600,
    footer: [
      !isNew ? React.createElement(Button, { key: 'd', variant: 'ghost', icon: 'trash', onClick: remove, style: { marginRight: 'auto', color: 'var(--pwb-danger)' } }, isRecurring ? '删除整个系列' : '删除') : null,
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: 'primary', icon: 'check', onClick: save, disabled: busy }, busy ? '保存中…' : '保存'),
    ],
  },
    err ? React.createElement('div', { className: 'pwb-form-error' }, err) : null,
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: f.title, onChange: (e) => set({ title: e.target.value }), placeholder: '日程内容…', style: { width: '100%' } })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '日期' }, React.createElement(Input, { type: 'date', value: f.startDate, onChange: (e) => set({ startDate: e.target.value, endDate: f.endDate === f.startDate ? e.target.value : f.endDate }) })),
      React.createElement(Field, { label: '全天' }, React.createElement('div', { style: { paddingTop: 6 } }, React.createElement(Checkbox, { checked: f.allDay, onChange: (v) => set({ allDay: v }) }))),
    ),
    timeRow,
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '重复' }, React.createElement(Select, {
        value: f.freq,
        onChange: (e) => {
          const freq = e.target.value
          const patch = { freq }
          if (freq === 'weekly' && (!f.weekdays || !f.weekdays.length)) patch.weekdays = [new Date(f.startDate + 'T00:00:00').getDay()]
          if (freq === 'monthly') patch.monthDay = Number(f.startDate.slice(8, 10))
          set(patch)
        },
        options: [['none', '不重复'], ['daily', '每天'], ['weekly', '每周'], ['monthly', '每月']].map(([value, label]) => ({ value, label })),
      })),
      React.createElement(Field, { label: '提醒' }, React.createElement(Select, { value: String(f.reminder), onChange: (e) => set({ reminder: +e.target.value }), options: REMINDER_OPTIONS.map(([value, label]) => ({ value, label })) })),
    ),
    f.freq !== 'none' && React.createElement('div', { className: 'pwb-recur-box' },
      React.createElement('div', { className: 'pwb-field-row' },
        React.createElement(Field, { label: '间隔' }, React.createElement(Input, { type: 'number', min: 1, value: f.interval, onChange: (e) => set({ interval: +e.target.value }) })),
        f.freq === 'monthly' ? React.createElement(Field, { label: '每月几日' }, React.createElement(Input, { type: 'number', min: 1, max: 31, value: f.monthDay, onChange: (e) => set({ monthDay: +e.target.value }) })) : null,
        React.createElement(Field, { label: '结束' }, React.createElement(Select, { value: f.endType, onChange: (e) => set({ endType: e.target.value }), options: [['never', '永不结束'], ['until', '直到某天'], ['count', '重复次数']].map(([value, label]) => ({ value, label })) })),
        f.endType === 'until' ? React.createElement(Field, { label: '结束日期' }, React.createElement(Input, { type: 'date', value: f.endUntil, onChange: (e) => set({ endUntil: e.target.value }) })) : null,
        f.endType === 'count' ? React.createElement(Field, { label: '次数' }, React.createElement(Input, { type: 'number', min: 1, value: f.endCount, onChange: (e) => set({ endCount: +e.target.value }) })) : null,
      ),
      f.freq === 'weekly' && React.createElement(Field, { label: '每周几' },
        React.createElement('div', { className: 'pwb-row', style: { gap: 4 } },
          WEEKDAY_NAMES.map(([n, wd]) => {
            const on = (f.weekdays || []).includes(wd)
            return React.createElement(Button, { key: wd, size: 'sm', variant: on ? 'primary' : 'ghost', onClick: () => set({ weekdays: on ? f.weekdays.filter((x) => x !== wd) : [...(f.weekdays || []), wd] }) }, n)
          }),
        )),
    ),
    isRecurring && React.createElement(Field, { label: '改动范围' },
      React.createElement(Select, { value: f.mode, onChange: (e) => set({ mode: e.target.value }), options: [{ value: 'this', label: '仅本次' }, { value: 'series', label: '整个系列' }] })),
    React.createElement(Field, { label: '备注' }, React.createElement(Textarea, { value: f.notes, onChange: (e) => set({ notes: e.target.value }), rows: 2 })),
  )
}

// ---------------------------------------------------------------------------
// 目标
// ---------------------------------------------------------------------------

const HORIZONS = [['vision', '长期愿景'], ['year', '年度目标'], ['quarter', '季度目标'], ['project', '项目/里程碑'], ['milestone', '里程碑']]
const PROGRESS_TYPES = [['task', '任务型'], ['numeric', '数值型'], ['milestone', '里程碑型'], ['habit', '习惯型'], ['manual', '手动型']]
const GOAL_STATUS = [['active', '进行中'], ['paused', '已暂停'], ['done', '已完成'], ['archived', '已归档']]

function descendantIds(goals, id) {
  const out = new Set([id])
  let changed = true
  while (changed) {
    changed = false
    for (const g of goals) {
      if (g.parentId && out.has(g.parentId) && !out.has(g.id)) { out.add(g.id); changed = true }
    }
  }
  return out
}

export function GoalModal({ goal = {}, onClose, onSaved }) {
  const { state, run } = useWorkbench()
  const live = goal.id ? ((state?.goals || []).find((x) => x.id === goal.id) || goal) : goal
  const [g, setG] = React.useState(() => ({
    title: goal.title || '', description: goal.description || '', horizon: goal.horizon || '', due: goal.due || '',
    status: goal.status || 'active', progressType: goal.progressType || 'task',
    target: goal.numeric?.target ?? 0, unit: goal.numeric?.unit || '次', current: goal.numeric?.current ?? 0,
    habitTarget: goal.habit?.targetPerPeriod ?? 3, habitPeriod: goal.habit?.period ?? 'day',
    manualPercent: goal.manual?.percent ?? 0, nextStep: goal.nextStep || '',
    milestones: (goal.milestones || []).map((m) => ({ id: m.id, title: m.title, weight: m.weight ?? 1, done: !!m.done })),
  }))
  const [busy, setBusy] = React.useState(false)
  const [err, setErr] = React.useState('')
  const set = (patch) => setG((x) => ({ ...x, ...patch }))

  const save = async () => {
    if (!g.title.trim()) { setErr('请填写标题'); return }
    setErr(''); setBusy(true)
    const body = {
      title: g.title.trim(), description: g.description, horizon: g.horizon || null, due: g.due || null,
      status: g.status, progressType: g.progressType, nextStep: g.nextStep,
      numeric: { current: +g.current || 0, target: +g.target || 0, unit: g.unit },
      habit: { targetPerPeriod: +g.habitTarget || 0, period: g.habitPeriod },
      manual: { percent: +g.manualPercent || 0 },
      milestones: g.milestones.filter((m) => m.title.trim()).map((m) => ({ id: m.id, title: m.title.trim(), weight: +m.weight || 1, done: !!m.done })),
    }
    const r = await run(() => goal.id ? api.update('goals', goal.id, body) : api.create('goals', body))
    setBusy(false)
    if (r.ok) onSaved?.()
  }

  const progress = live.progress || null
  const ids = live.id ? descendantIds(state?.goals || [], live.id) : new Set()
  const tasks = live.id ? (state?.tasks || []).filter((t) => !t.archivedAt && (t.goalIds || []).some((x) => ids.has(x))) : []

  const milestoneToggle = async (idx, m, done) => {
    set({ milestones: g.milestones.map((x, i) => i === idx ? { ...x, done } : x) })
    if (m.id) await run(() => api.milestone(live.id, { milestoneId: m.id, done }))
  }

  return React.createElement(Modal, {
    title: goal.id ? '编辑目标' : '新建目标', onClose, width: 640,
    footer: [
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: 'primary', icon: 'check', onClick: save, disabled: busy }, busy ? '保存中…' : '保存'),
    ],
  },
    err ? React.createElement('div', { className: 'pwb-form-error' }, err) : null,
    live.id && React.createElement('div', { className: 'pwb-goal-progress' },
      React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
        React.createElement('span', { style: { fontSize: 13, color: 'var(--pwb-muted)' } }, '当前进度'),
        React.createElement(Tag, { tone: 'green' }, ({ numeric: '数值型', task: '任务型', milestone: '里程碑型', habit: '习惯型', manual: '手动型' })[live.progressType] || ''),
      ),
      React.createElement(Progress, { percent: progress?.percent, label: progress?.label || '待设置' }),
      live.progressType === 'numeric' && React.createElement('div', { className: 'pwb-row', style: { marginTop: 6 } },
        React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => run(() => api.goalValue(live.id, { current: (live.numeric?.current || 0) + 1 })) }, '当前值 +1'),
        React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `目标 ${live.numeric?.target ?? 0} ${live.numeric?.unit || ''}`),
      ),
      live.progressType === 'habit' && React.createElement('div', { className: 'pwb-row', style: { marginTop: 6 } },
        React.createElement(Button, { size: 'sm', icon: 'check', onClick: () => run(() => api.checkin(live.id, {}), { successMsg: '已打卡' }) }, '打卡 +1'),
        React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `每${({ day: '天', week: '周', month: '月' })[live.habit?.period] || '天'} ${live.habit?.targetPerPeriod ?? 0} 次`),
      ),
      live.progressType === 'task' && React.createElement('div', { style: { marginTop: 8 } },
        tasks.length === 0
          ? React.createElement('div', { className: 'pwb-hint' }, '还没有关联任务。可在「日程与待办」创建任务并关联该目标。')
          : tasks.map((t) => React.createElement('div', { key: t.id, className: 'pwb-row', style: { justifyContent: 'space-between', padding: '4px 0' } },
              React.createElement('div', { className: 'pwb-row', style: { gap: 8 } },
                React.createElement(Checkbox, { checked: t.status === 'done', onChange: (v) => run(() => v ? api.completeTask(t.id) : api.reopenTask(t.id)) }),
                React.createElement('span', { style: { fontSize: 14, textDecoration: t.status === 'done' ? 'line-through' : 'none' } }, t.title),
              ),
            )),
      ),
      live.progressType === 'milestone' && (live.milestones || []).length > 0 && React.createElement('div', { style: { marginTop: 8 } },
        live.milestones.map((m) => React.createElement('div', { key: m.id, className: 'pwb-row', style: { justifyContent: 'space-between', padding: '3px 0' } },
          React.createElement('div', { className: 'pwb-row', style: { gap: 8 } },
            React.createElement(Checkbox, { checked: !!m.done, onChange: (v) => run(() => api.milestone(live.id, { milestoneId: m.id, done: v })) }),
            React.createElement('span', { style: { fontSize: 14 } }, m.title),
          ),
          React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `权重 ${m.weight}`),
        )),
      ),
    ),
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: g.title, onChange: (e) => set({ title: e.target.value }), style: { width: '100%' } })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '层级' }, React.createElement(Select, { value: g.horizon, onChange: (e) => set({ horizon: e.target.value }), options: [['', '不指定'], ...HORIZONS.map(([value, label]) => ({ value, label }))] })),
      React.createElement(Field, { label: '期限' }, React.createElement(Input, { type: 'date', value: g.due, onChange: (e) => set({ due: e.target.value }) })),
      React.createElement(Field, { label: '状态' }, React.createElement(Select, { value: g.status, onChange: (e) => set({ status: e.target.value }), options: GOAL_STATUS.map(([value, label]) => ({ value, label })) })),
    ),
    React.createElement(Field, { label: '进度类型' }, React.createElement(Select, { value: g.progressType, onChange: (e) => set({ progressType: e.target.value }), options: PROGRESS_TYPES.map(([value, label]) => ({ value, label })) })),
    g.progressType === 'numeric' && React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '当前值' }, React.createElement(Input, { type: 'number', value: g.current, onChange: (e) => set({ current: +e.target.value }) })),
      React.createElement(Field, { label: '目标值' }, React.createElement(Input, { type: 'number', value: g.target, onChange: (e) => set({ target: +e.target.value }) })),
      React.createElement(Field, { label: '单位' }, React.createElement(Input, { value: g.unit, onChange: (e) => set({ unit: e.target.value }) })),
    ),
    g.progressType === 'habit' && React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '每周期次数' }, React.createElement(Input, { type: 'number', value: g.habitTarget, onChange: (e) => set({ habitTarget: +e.target.value }) })),
      React.createElement(Field, { label: '周期' }, React.createElement(Select, { value: g.habitPeriod, onChange: (e) => set({ habitPeriod: e.target.value }), options: [['day', '每天'], ['week', '每周'], ['month', '每月']].map(([value, label]) => ({ value, label })) })),
    ),
    g.progressType === 'manual' && React.createElement(Field, { label: '手动进度 %' }, React.createElement(Input, { type: 'number', min: 0, max: 100, value: g.manualPercent, onChange: (e) => set({ manualPercent: +e.target.value }) })),
    g.progressType === 'milestone' && React.createElement(Field, { label: '里程碑' },
      React.createElement('div', { className: 'pwb-col' },
        g.milestones.map((m, i) => React.createElement('div', { key: m.id || i, className: 'pwb-row', style: { gap: 6 } },
          React.createElement(Checkbox, { checked: !!m.done, onChange: (v) => milestoneToggle(i, m, v) }),
          React.createElement(Input, { value: m.title, placeholder: '里程碑标题', onChange: (e) => set({ milestones: g.milestones.map((x, j) => j === i ? { ...x, title: e.target.value } : x) }), style: { flex: 1 } }),
          React.createElement(Input, { type: 'number', min: 0.1, value: m.weight, title: '权重', onChange: (e) => set({ milestones: g.milestones.map((x, j) => j === i ? { ...x, weight: +e.target.value } : x) }), style: { width: 70 } }),
          React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'close', 'aria-label': '移除里程碑', onClick: () => set({ milestones: g.milestones.filter((_, j) => j !== i) }) }),
        )),
        React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => set({ milestones: [...g.milestones, { id: '', title: '', weight: 1, done: false }] }), style: { alignSelf: 'flex-start' } }, '添加里程碑'),
      ),
    ),
    React.createElement(Field, { label: '描述' }, React.createElement(Textarea, { value: g.description, onChange: (e) => set({ description: e.target.value }), rows: 2 })),
    React.createElement(Field, { label: '下一步' }, React.createElement(Input, { value: g.nextStep, onChange: (e) => set({ nextStep: e.target.value }) })),
  )
}

// ---------------------------------------------------------------------------
// 稿件：新建 / 选择
// ---------------------------------------------------------------------------

export function ArticleCreateModal({ onClose, onCreated }) {
  const { run } = useWorkbench()
  const [title, setTitle] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const create = async () => {
    if (!title.trim()) return
    setBusy(true)
    const r = await run(() => api.create('articles', { title: title.trim() }), { successMsg: '稿件已创建' })
    setBusy(false)
    if (r.ok && r.res?.id) onCreated?.(r.res)
  }
  return React.createElement(Modal, {
    title: '新建稿件', onClose, width: 460,
    footer: [
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: 'primary', icon: 'plus', onClick: create, disabled: busy || !title.trim() }, '创建并开始写作'),
    ],
  },
    React.createElement(Field, { label: '稿件标题' },
      React.createElement(Input, { autoFocus: true, value: title, onChange: (e) => setTitle(e.target.value), placeholder: '给稿件起个标题…', style: { width: '100%' }, onKeyDown: (e) => { if (e.key === 'Enter') create() } }),
    ),
  )
}

export function ArticlePickerModal({ onClose, onPick, onNew }) {
  const { state } = useWorkbench()
  const articles = (state?.articles || []).slice().sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
  return React.createElement(Modal, {
    title: '打开已有稿件', onClose, width: 520,
    footer: [React.createElement(Button, { key: 'n', variant: 'primary', icon: 'plus', onClick: onNew }, '新建稿件')],
  },
    articles.length === 0
      ? React.createElement(Empty, { hint: '还没有稿件。新建一篇开始写作。' })
      : articles.map((a) => React.createElement('button', {
          key: a.id, type: 'button', className: 'pwb-pick-row',
          onClick: () => onPick?.(a),
        },
          React.createElement('span', { style: { flex: 1, textAlign: 'left' } }, a.title || '未命名'),
          React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, '最近编辑 ' + (a.updatedAt || '').slice(0, 10)),
        )),
  )
}

// ---------------------------------------------------------------------------
// 收集箱记录编辑
// ---------------------------------------------------------------------------

export function CaptureModal({ capture, onClose, onSaved }) {
  const { run } = useWorkbench()
  const [f, setF] = React.useState(() => ({ text: capture.text || '', source: capture.source || 'manual', status: capture.status || 'unprocessed' }))
  const [busy, setBusy] = React.useState(false)
  const save = async () => {
    if (!f.text.trim()) return
    setBusy(true)
    const r = await run(() => api.update('captures', capture.id, { text: f.text.trim(), source: f.source, status: f.status }))
    setBusy(false)
    if (r.ok) onSaved?.()
  }
  return React.createElement(Modal, {
    title: '编辑记录', onClose, width: 520,
    footer: [
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: 'primary', icon: 'check', onClick: save, disabled: busy }, '保存'),
    ],
  },
    React.createElement(Field, { label: '内容' }, React.createElement(Textarea, { autoFocus: true, value: f.text, onChange: (e) => setF({ ...f, text: e.target.value }), rows: 4 })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '来源' }, React.createElement(Input, { value: f.source, onChange: (e) => setF({ ...f, source: e.target.value }) })),
      React.createElement(Field, { label: '状态' }, React.createElement(Select, { value: f.status, onChange: (e) => setF({ ...f, status: e.target.value }), options: [['unprocessed', '未整理'], ['processed', '已处理'], ['archived', '已归档']].map(([value, label]) => ({ value, label })) })),
    ),
  )
}

// ---------------------------------------------------------------------------
// 日期重排
// ---------------------------------------------------------------------------

export function RescheduleModal({ task, onClose, onSaved }) {
  const { run } = useWorkbench()
  const [due, setDue] = React.useState(task.due || todayKey())
  const [busy, setBusy] = React.useState(false)
  const save = async () => {
    setBusy(true)
    const r = await run(() => api.update('tasks', task.id, { due: due || null }), { successMsg: '已重新排期' })
    setBusy(false)
    if (r.ok) onSaved?.()
  }
  return React.createElement(Modal, {
    title: '重新排期', onClose, width: 400,
    footer: [
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: 'primary', icon: 'check', onClick: save, disabled: busy }, '保存'),
    ],
  },
    React.createElement('div', { style: { fontSize: 14, marginBottom: 10 } }, task.title),
    React.createElement(Field, { label: '新的截止日期' }, React.createElement(Input, { type: 'date', autoFocus: true, value: due, onChange: (e) => setDue(e.target.value) })),
  )
}
