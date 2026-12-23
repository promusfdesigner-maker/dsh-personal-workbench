import React from 'react'
import { useWorkbench } from '../store.jsx'
import { Icon, Button, Checkbox, Tag, Modal, Input, Textarea, Empty } from '../components.jsx'
import { api } from '../api.js'
import { CaptureModal } from '../editors.jsx'

export function InboxPage() {
  const { state, run, refresh } = useWorkbench()
  const [filter, setFilter] = React.useState('unprocessed')
  const [text, setText] = React.useState('')
  const [active, setActive] = React.useState(null) // { capture, run, items, engine }
  const [selected, setSelected] = React.useState([])
  const [items, setItems] = React.useState([])
  const [editing, setEditing] = React.useState(null)

  const captures = (state?.captures || []).filter((c) => filter === 'all' ? true : c.status === filter)

  const quickAdd = async () => {
    const t = text.trim()
    if (!t) return
    setText('')
    await run(() => api.create('captures', { text: t }), { successMsg: '已记录' })
  }

  const startSplit = async (cap) => {
    const res = await run(() => api.aiSplit(cap.id))
    if (res.ok) {
      setActive({ capture: cap, run: res.res.run, engine: res.res.engine })
      setItems((res.res.items || []).map((it) => ({ ...it })))
      setSelected((res.res.items || []).map(() => true))
    }
  }

  const apply = async () => {
    const picked = items.filter((_, i) => selected[i])
    const res = await run(() => api.aiApply(active.run.id, picked), { successMsg: '已整理' })
    if (res.ok) { setActive(null); refresh() }
  }

  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('div', { className: 'pwb-page-head' },
      React.createElement('div', null,
        React.createElement('h1', { className: 'pwb-h1' }, '收集箱'),
        React.createElement('p', { className: 'pwb-sub' }, '先记录，再异步整理。可拆成待办、日程、灵感或素材；点击记录文字可编辑。'),
      ),
    ),

    React.createElement('div', { className: 'pwb-card', style: { marginBottom: 16 } },
      React.createElement('div', { className: 'pwb-row', style: { gap: 8 } },
        React.createElement(Textarea, { value: text, onChange: (e) => setText(e.target.value), placeholder: '记录文字、链接或想法…（例如：明天下午三点去银行，研究 AI 出海工具，失业焦虑可以写篇文章）', rows: 2, style: { flex: 1 } }),
        React.createElement(Button, { variant: 'primary', icon: 'plus', onClick: quickAdd, disabled: !text.trim() }, '记录'),
      ),
    ),

    React.createElement('div', { className: 'pwb-row', style: { marginBottom: 12, gap: 6 } },
      [['unprocessed', '未整理'], ['processed', '已处理'], ['archived', '已归档'], ['all', '全部']].map(([k, l]) =>
        React.createElement(Button, { key: k, size: 'sm', variant: filter === k ? 'primary' : 'ghost', onClick: () => setFilter(k) }, l)),
    ),

    captures.length === 0
      ? React.createElement(Empty, { title: '这里很干净', hint: '用上面的输入框记录一条灵感或待办。' })
      : captures.map((c) => React.createElement('div', { key: c.id, className: 'pwb-item' },
          React.createElement('div', { style: { flex: 1, minWidth: 0 } },
            React.createElement('button', { type: 'button', className: 'pwb-item-title-btn', style: { whiteSpace: 'pre-wrap' }, title: '点击编辑记录', onClick: () => setEditing(c) }, c.text),
            React.createElement('div', { className: 'pwb-row', style: { gap: 6, marginTop: 4 } },
              c.link ? React.createElement(Tag, { tone: 'blue' }, '链接') : null,
              React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, (c.createdAt || '').slice(0, 10)),
              c.derivedIds?.length ? React.createElement(Tag, { tone: 'green' }, `已派生 ${c.derivedIds.length} 项`) : null,
            ),
          ),
          c.status === 'unprocessed'
            ? React.createElement(Button, { size: 'sm', variant: 'primary', icon: 'spark', onClick: () => startSplit(c) }, '整理')
            : c.status === 'processed'
              ? React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'back', onClick: () => run(() => api.undoCapture(c.id), { successMsg: '已撤销' }) }, '撤销')
              : null,
        )),

    active ? React.createElement(Modal, {
      title: '拆分预览', onClose: () => setActive(null), width: 620,
      footer: [
        React.createElement(Button, { key: 'c', variant: 'ghost', onClick: () => setActive(null) }, '取消'),
        React.createElement(Button, { key: 'o', variant: 'primary', icon: 'check', onClick: apply, disabled: !selected.some(Boolean) }, '确认创建'),
      ],
    },
      React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', marginBottom: 8 } }, '引擎：' + (active.engine === 'model' ? '模型' : '离线规则') + ' · 可逐项修改或取消，确认后才会写入。'),
      items.map((it, i) => React.createElement('div', { key: i, className: 'pwb-item', style: { alignItems: 'center' } },
        React.createElement(Checkbox, { checked: selected[i], onChange: () => setSelected((s) => s.map((v, j) => (j === i ? !v : v))) }),
        React.createElement('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', gap: 4 } },
          React.createElement(Tag, { tone: it.type === 'event' ? 'blue' : it.type === 'inspiration' ? 'purple' : 'green' }, { task: '待办', event: '日程', inspiration: '灵感', material: '素材' }[it.type] || it.type),
          it.type === 'inspiration' || it.type === 'material'
            ? React.createElement(Textarea, { rows: 2, value: it.content || '', onChange: (e) => setItems((arr) => arr.map((x, j) => (j === i ? { ...x, content: e.target.value } : x))) })
            : React.createElement(Input, { value: it.title || '', onChange: (e) => setItems((arr) => arr.map((x, j) => (j === i ? { ...x, title: e.target.value } : x))) }),
          it.type === 'event' ? React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `${it.startDate || '日期待定'} ${it.allDay ? '全天' : it.startTime || ''}${it.needsConfirm ? ' · 待确认' : ''}`) : null,
        ),
      )),
    ) : null,
    editing ? React.createElement(CaptureModal, { capture: editing, onClose: () => setEditing(null), onSaved: () => setEditing(null) }) : null,
  )
}
