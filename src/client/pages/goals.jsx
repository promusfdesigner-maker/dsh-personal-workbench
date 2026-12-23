import React from 'react'
import { useWorkbench } from '../store.jsx'
import { Icon, Button, Tag, Progress, Empty, Checkbox, Input } from '../components.jsx'
import { api } from '../api.js'
import { GoalModal } from '../editors.jsx'

const HORIZON = { vision: '长期愿景', year: '年度目标', quarter: '季度目标', project: '项目/里程碑', milestone: '里程碑' }
const STATUS = { active: '进行中', paused: '已暂停', done: '已完成', archived: '已归档' }

export function GoalsPage() {
  const { state, run, setProposal, setAiPanelOpen } = useWorkbench()
  const [editing, setEditing] = React.useState(null)

  const goals = state?.goals || []
  const tree = buildTree(goals)

  const breakdown = async (g) => {
    const res = await run(() => api.aiBreakdown(g.id))
    if (res.ok && res.res.items) {
      setProposal({ runId: res.res.run.id, operation: 'goalBreakdown', items: res.res.items, engine: res.res.engine })
      setAiPanelOpen(true)
    }
  }

  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('div', { className: 'pwb-page-head' },
      React.createElement('div', null,
        React.createElement('h1', { className: 'pwb-h1' }, '目标与计划'),
        React.createElement('p', { className: 'pwb-sub' }, '从长期愿景到任务，支持跳过层级。进度实时回算，撤销完成自动回退。'),
      ),
      React.createElement(Button, { variant: 'primary', icon: 'plus', onClick: () => setEditing({ title: '', progressType: 'task' }) }, '新建目标'),
    ),

    goals.length === 0
      ? React.createElement(Empty, { title: '还没有目标', hint: '创建一个目标，再把任务关联上去。' }, React.createElement(Button, { variant: 'primary', icon: 'plus', style: { marginTop: 12 }, onClick: () => setEditing({ title: '', progressType: 'task' }) }, '新建目标'))
      : React.createElement('div', { className: 'pwb-grid', style: { marginTop: 8 } },
          tree.map((node) => React.createElement(GoalCard, {
            key: node.g.id, node, depth: 0, onEdit: setEditing, onBreakdown: breakdown,
            onCheckin: (g) => run(() => api.checkin(g.id, {}), { successMsg: '已打卡' }),
            onMilestone: (g, m, done) => run(() => api.milestone(g.id, { milestoneId: m.id, done })),
            onValue: (g, v) => run(() => api.goalValue(g.id, { current: v })),
          })),
        ),

    editing ? React.createElement(GoalModal, { goal: editing, onClose: () => setEditing(null), onSaved: () => setEditing(null) }) : null,
  )
}

function buildTree(goals) {
  const byParent = new Map()
  const roots = []
  for (const g of goals) {
    if (!g.parentId) roots.push(g)
    else { if (!byParent.has(g.parentId)) byParent.set(g.parentId, []); byParent.get(g.parentId).push(g) }
  }
  const visit = (g, depth) => [{ g, depth }, ...(byParent.get(g.id) || []).flatMap((c) => visit(c, depth + 1))]
  return roots.flatMap((r) => visit(r, 0))
}

function GoalCard({ node, depth, onEdit, onBreakdown, onCheckin, onMilestone, onValue }) {
  const { g } = node
  const pct = g.progress?.percent
  const tone = g.status === 'done' ? 'green' : g.status === 'paused' ? 'gray' : g.status === 'archived' ? 'gray' : 'purple'
  return React.createElement('div', { className: 'pwb-card', style: { marginLeft: depth * 16, marginBottom: 8 } },
    React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
      React.createElement('div', { className: 'pwb-row', style: { gap: 8, minWidth: 0 } },
        React.createElement(Icon, { name: 'target', size: 16 }),
        React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', style: { fontWeight: 600, fontSize: 15, width: 'auto' }, onClick: () => onEdit(g) }, g.title),
        g.horizon ? React.createElement(Tag, { tone }, HORIZON[g.horizon] || g.horizon) : null,
        g.status !== 'active' ? React.createElement(Tag, { tone: 'gray' }, STATUS[g.status] || g.status) : null,
      ),
      React.createElement('div', { className: 'pwb-actions', style: { gap: 4 } },
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'spark', onClick: () => onBreakdown(g) }, '拆解'),
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'settings', 'aria-label': `编辑目标 ${g.title}`, onClick: () => onEdit(g) }),
      ),
    ),
    React.createElement(Progress, { percent: pct, label: g.progress?.label }),
    g.progressType === 'numeric' && React.createElement('div', { className: 'pwb-row', style: { marginTop: 8, gap: 6 } },
      React.createElement(Input, { type: 'number', defaultValue: g.numeric?.current ?? 0, style: { width: 90 }, 'aria-label': '当前值', onBlur: (e) => { if (+e.target.value !== (g.numeric?.current ?? 0)) onValue(g, +e.target.value) } }),
      React.createElement('span', { style: { fontSize: 13, color: 'var(--pwb-muted)' } }, `/ ${g.numeric?.target ?? 0} ${g.numeric?.unit || ''}`),
    ),
    g.progressType === 'habit' && React.createElement('div', { className: 'pwb-row', style: { marginTop: 8 } },
      React.createElement(Button, { size: 'sm', icon: 'check', onClick: () => onCheckin(g) }, '打卡'),
      React.createElement('span', { style: { fontSize: 13, color: 'var(--pwb-muted)' } }, `目标 ${g.habit?.targetPerPeriod ?? 0} 次/周期`),
    ),
    g.progressType === 'milestone' && (g.milestones || []).length > 0 && React.createElement('div', { className: 'pwb-col', style: { marginTop: 8, gap: 4 } },
      g.milestones.map((m) => React.createElement('div', { key: m.id, className: 'pwb-row', style: { justifyContent: 'space-between' } },
        React.createElement('div', { className: 'pwb-row', style: { gap: 8 } },
          React.createElement(Checkbox, { checked: !!m.done, onChange: (v) => onMilestone(g, m, v) }),
          React.createElement('span', { style: { fontSize: 14, textDecoration: m.done ? 'line-through' : 'none', color: m.done ? 'var(--pwb-muted)' : undefined } }, m.title),
        ),
        React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `权重 ${m.weight}`),
      )),
    ),
    g.nextStep ? React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', marginTop: 6 } }, '下一步：' + g.nextStep) : null,
  )
}
