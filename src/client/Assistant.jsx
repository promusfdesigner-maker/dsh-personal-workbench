import React from 'react'
import { useWorkbench } from './store.jsx'
import { Icon, Button, Tag, Checkbox, Input, Textarea } from './components.jsx'
import { SourceTrace } from './quotes.jsx'

export function Assistant({ hidden }) {
  const { aiStatus, proposal, setProposal, api, run, refresh, pushToast } = useWorkbench()
  return React.createElement('div', { className: 'pwb-ai', 'data-hidden': hidden ? '1' : '0' },
    React.createElement('div', { style: { padding: 12, borderBottom: '1px solid var(--pwb-border)', display: 'flex', alignItems: 'center', gap: 8 } },
      React.createElement(Icon, { name: 'spark', size: 16 }),
      React.createElement('span', { style: { fontWeight: 600, fontSize: 14 } }, 'DSH 助手'),
      React.createElement('div', { style: { flex: 1 } }),
      React.createElement(Tag, { tone: aiStatus.available ? 'green' : 'gray' }, aiStatus.available ? (aiStatus.model ? '模型可用' : '模型可用') : '离线'),
    ),
    proposal ? React.createElement(ProposalPanel, { proposal, setProposal, api, run, refresh, pushToast })
      : React.createElement(ChatPanel, { api }),
  )
}

function ProposalPanel({ proposal, setProposal, api, run, refresh, pushToast }) {
  const [selected, setSelected] = React.useState(() => (proposal.items || []).map(() => true))
  const [items, setItems] = React.useState(() => (proposal.items || []).map((it) => ({ ...it })))
  const [busy, setBusy] = React.useState(false)
  const [result, setResult] = React.useState(null)

  const toggle = (i) => setSelected((s) => s.map((v, j) => (j === i ? !v : v)))
  const edit = (i, patch) => setItems((arr) => arr.map((it, j) => (j === i ? { ...it, ...patch } : it)))

  const apply = async () => {
    setBusy(true)
    const picked = items.filter((_, i) => selected[i])
    const r = await run(() => api.aiApply(proposal.runId, picked))
    setBusy(false)
    if (r.ok && r.res && !r.res.conflict) {
      setResult(r.res.result || { created: [] })
    } else if (r.res?.conflict) {
      pushToast('原文已改动，已阻止覆盖；请对比最新内容后重试。', 'error')
    }
  }

  const undo = async () => {
    await run(() => api.aiUndo(proposal.runId))
    setResult(null)
    setProposal(null)
    refresh()
  }

  return React.createElement('div', { className: 'pwb-col', style: { flex: 1, overflowY: 'auto', padding: 12, gap: 10 } },
    React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)' } },
      React.createElement('div', null, '引擎：' + (proposal.engine === 'model' ? '模型' : '离线规则')),
      React.createElement('div', { style: { fontSize: 12 } }, '逐项勾选，确认后才会写入；写入后可撤销。'),
    ),
    React.createElement(SourceTrace, { sourceContext: proposal.sourceContext }),
    React.createElement('div', { className: 'pwb-q-tiny', 'data-pwb': 'proposal-ai-label' }, '以下为 AI/离线规则生成的提案（不是事实或诊断）；确认写入后才会保存，并保留来源关联。'),
    items.map((it, i) => React.createElement('div', { key: i, className: 'pwb-card', style: { padding: 10, display: 'flex', gap: 8, alignItems: 'flex-start' } },
      React.createElement(Checkbox, { checked: selected[i], onChange: () => toggle(i) }),
      React.createElement('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', gap: 4 } },
        React.createElement(Tag, { tone: it.type === 'event' ? 'blue' : it.type === 'inspiration' ? 'purple' : it.type === 'material' ? 'apricot' : it.type === 'milestone' ? 'apricot' : 'green' }, typeLabel(it.type)),
        it.title !== undefined || it.kind === 'milestone'
          ? React.createElement(Input, { value: it.title ?? it.name ?? '', onChange: (e) => edit(i, { title: e.target.value }), style: { width: '100%' } })
          : React.createElement(Textarea, { value: it.content ?? '', onChange: (e) => edit(i, { content: e.target.value }), rows: 2 }),
        (it.type === 'event' && (it.startDate || it.needsConfirm))
          ? React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)' } },
              `${it.startDate || '日期待定'} ${it.allDay ? '全天' : (it.startTime || '')}${it.needsConfirm ? ' · 时间待确认' : ''}`)
          : null,
      ),
    )),
    result
      ? React.createElement('div', { className: 'pwb-card', style: { padding: 10, background: 'color-mix(in srgb,var(--pwb-primary) 10%,transparent)' } },
          React.createElement('div', { style: { fontSize: 13 } }, '已应用' + (result.created?.length ? `，共 ${result.created.length} 项` : '')),
          React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'back', onClick: undo, style: { marginTop: 6 } }, '撤销'),
          React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => { setResult(null); setProposal(null) }, style: { marginLeft: 8 } }, '关闭'),
        )
      : React.createElement('div', { className: 'pwb-row' },
          React.createElement(Button, { variant: 'ghost', onClick: () => setProposal(null) }, '取消'),
          React.createElement(Button, { variant: 'primary', icon: 'check', onClick: apply, disabled: busy || !selected.some(Boolean) }, '确认应用'),
        ),
  )
}

function typeLabel(t) {
  return { task: '待办', event: '日程', inspiration: '灵感', material: '素材', topic: '选题', milestone: '里程碑' }[t] || t
}

function ChatPanel({ api }) {
  const { state, aiPanelOpen, setAiPanelOpen } = useWorkbench()
  const [msgs, setMsgs] = React.useState([])
  const [input, setInput] = React.useState('')
  const [busy, setBusy] = React.useState(false)

  const send = async () => {
    const text = input.trim()
    if (!text || busy) return
    setInput('')
    setMsgs((m) => [...m, { role: 'user', text }])
    setBusy(true)
    try {
      const res = await api.aiChat(text)
      setMsgs((m) => [...m, { role: 'ai', text: res.reply }])
    } catch (err) {
      setMsgs((m) => [...m, { role: 'ai', text: err.message }])
    } finally { setBusy(false) }
  }

  return React.createElement('div', { className: 'pwb-chat' },
    React.createElement('div', { className: 'pwb-chat-msgs pwb-scroll-thin' },
      msgs.length === 0
        ? React.createElement('div', { style: { color: 'var(--pwb-muted)', fontSize: 13, padding: 12 } }, '在这里向 DSH 助手提问；涉及写入的操作会先展示候选，由你确认后再执行。')
        : msgs.map((m, i) => React.createElement('div', { key: i, className: 'pwb-msg ' + m.role }, m.text)),
      busy ? React.createElement('div', { className: 'pwb-msg ai' }, '…') : null,
    ),
    React.createElement('div', { className: 'pwb-chat-input' },
      React.createElement('textarea', { value: input, onChange: (e) => setInput(e.target.value), placeholder: '输入问题…', onKeyDown: (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } } }),
      React.createElement(Button, { variant: 'primary', icon: 'send', onClick: send, disabled: busy || !input.trim() }),
    ),
  )
}
