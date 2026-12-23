import React from 'react'
import { useWorkbench } from '../store.jsx'
import { Icon, Button, Tag, Modal, Input, Textarea, Select, Field, Empty } from '../components.jsx'
import { api } from '../api.js'

const fmtKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const addDays = (k, n) => { const d = new Date(k + 'T00:00:00'); d.setDate(d.getDate() + n); return fmtKey(d) }
const todayKey = () => fmtKey(new Date())

export function Phase2Page({ mode }) {
  if (mode === 'logs') return React.createElement(LogsView)
  if (mode === 'insights') return React.createElement(InsightsView)
  if (mode === 'contentCalendar') return React.createElement(ContentCalendarView)
  return React.createElement(CommandsView)
}

// ---------------------------------------------------------------------------
// 工作日志 + 专注
// ---------------------------------------------------------------------------

function LogsView() {
  const { state, run } = useWorkbench()
  const [date, setDate] = React.useState(todayKey())
  const log = (state?.logs || []).find((l) => l.date === date)
  const [form, setForm] = React.useState({ summary: '', feelings: '', problems: '', insights: '', reflection: '', tomorrow: '' })
  const [focus, setFocus] = React.useState(null)
  const [elapsed, setElapsed] = React.useState(0)

  React.useEffect(() => { setForm({ summary: log?.summary || '', feelings: log?.feelings || '', problems: log?.problems || '', insights: log?.insights || '', reflection: log?.reflection || '', tomorrow: log?.tomorrow || '' }) }, [date, log?.id])

  const activeFocus = (state?.focusSessions || []).find((s) => s.status === 'running' || s.status === 'paused') || null
  React.useEffect(() => {
    setFocus(activeFocus)
    if (activeFocus) {
      const tick = () => setElapsed(focusSeconds(activeFocus))
      tick(); const t = setInterval(tick, 1000); return () => clearInterval(t)
    }
  }, [state?.focusSessions, activeFocus?.id, activeFocus?.status])

  const save = () => run(() => api.saveLog(date, form), { successMsg: '日志已保存' })
  const genReview = async () => {
    const res = await run(() => api.aiReview(date, date))
    if (res.ok) setForm((f) => ({ ...f, summary: res.res.text }))
  }

  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('div', { className: 'pwb-page-head' },
      React.createElement('div', null,
        React.createElement('h1', { className: 'pwb-h1' }, '工作日志'),
        React.createElement('p', { className: 'pwb-sub' }, '每日汇总任务、时间、创作、灵感与目标进展；重新生成不会覆盖你的手写内容。'),
      ),
    ),
    React.createElement(FocusCard, { focus: activeFocus, elapsed, setFocus, run }),
    React.createElement('div', { className: 'pwb-toolbar', style: { marginTop: 12 } },
      React.createElement('div', { className: 'pwb-toolbar-group' },
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'back', 'aria-label': '前一天', onClick: () => setDate(addDays(date, -1)) }),
        React.createElement(Input, { type: 'date', value: date, onChange: (e) => setDate(e.target.value), 'aria-label': '日志日期' }),
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'chevron', 'aria-label': '后一天', onClick: () => setDate(addDays(date, 1)) }),
        React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setDate(todayKey()) }, '今天'),
      ),
      React.createElement('div', { className: 'pwb-toolbar-group' },
        React.createElement(Button, { size: 'sm', icon: 'spark', onClick: genReview }, '生成复盘'),
        React.createElement(Button, { size: 'sm', variant: 'primary', icon: 'check', onClick: save }, '保存'),
      ),
    ),
    React.createElement('div', { className: 'pwb-grid', style: { gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' } },
      [['summary', '今日汇总（客观）', 4], ['feelings', '感受', 2], ['problems', '问题', 2], ['insights', '新认识', 2], ['reflection', '个人反思', 2], ['tomorrow', '明日重点', 2]].map(([k, label, rows]) => React.createElement(Field, { key: k, label }, React.createElement(Textarea, { rows, value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) }))),
    ),
  )
}

function focusSeconds(s) {
  let sec = 0
  for (const seg of s.segments || []) {
    if (seg.start && seg.end) sec += (new Date(seg.end) - new Date(seg.start)) / 1000
    else if (seg.start && !seg.end) sec += (Date.now() - new Date(seg.start)) / 1000
  }
  return Math.round(sec)
}

function FocusCard({ focus, elapsed, setFocus, run }) {
  const [title, setTitle] = React.useState('')
  const start = () => run(() => api.focusStart({ title: title || '专注' }))
  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const ss = String(elapsed % 60).padStart(2, '0')
  return React.createElement('div', { className: 'pwb-card', style: { background: 'color-mix(in srgb,var(--pwb-primary) 8%,var(--pwb-surface))' } },
    React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
      React.createElement('div', { className: 'pwb-h2', style: { margin: 0, display: 'flex', gap: 6, alignItems: 'center' } }, React.createElement(Icon, { name: 'clock', size: 16 }), '专注模式'),
      focus ? React.createElement(Tag, { tone: focus.status === 'running' ? 'green' : 'gray' }, focus.status === 'running' ? '进行中' : '已暂停') : null,
    ),
    focus
      ? React.createElement('div', { style: { textAlign: 'center', padding: '18px 0' } },
          React.createElement('div', { style: { fontSize: 44, fontVariantNumeric: 'tabular-nums', fontWeight: 650 } }, `${mm}:${ss}`),
          React.createElement('div', { style: { color: 'var(--pwb-muted)', fontSize: 14, marginBottom: 12 } }, focus.title || '专注'),
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'center', gap: 8 } },
            focus.status === 'running' ? React.createElement(Button, { icon: 'pause', onClick: () => run(() => api.focusPause(focus.id)) }, '暂停') : React.createElement(Button, { icon: 'play', onClick: () => run(() => api.focusResume(focus.id)) }, '继续'),
            React.createElement(Button, { variant: 'primary', icon: 'stop', onClick: () => run(() => api.focusEnd(focus.id, {}), { successMsg: '已结束，实际耗时已计入' }) }, '结束'),
          ),
        )
      : React.createElement('div', { className: 'pwb-row', style: { marginTop: 8, gap: 8 } },
          React.createElement(Input, { value: title, onChange: (e) => setTitle(e.target.value), placeholder: '专注什么？', style: { flex: 1 } }),
          React.createElement(Button, { variant: 'primary', icon: 'play', onClick: start }, '开始专注'),
        ),
  )
}

// ---------------------------------------------------------------------------
// 数据洞察
// ---------------------------------------------------------------------------

function InsightsView() {
  const { run, api: a } = useWorkbench()
  const [range, setRange] = React.useState(null)
  const [longTerm, setLongTerm] = React.useState(null)
  const [platform, setPlatform] = React.useState(null)
  const [from, setFrom] = React.useState(addDays(todayKey(), -6))
  const [to, setTo] = React.useState(todayKey())

  React.useEffect(() => {
    a.insightsRange(from, to).then(setRange).catch(() => {})
    a.insights(90).then(setLongTerm).catch(() => {})
    a.platformStats().then((r) => setPlatform(r.items)).catch(() => {})
  }, [from, to])

  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('h1', { className: 'pwb-h1' }, '数据洞察'),
    React.createElement('p', { className: 'pwb-sub' }, '客观记录与 AI 推断、行动建议分开；缺失数据标记为未知。'),
    React.createElement('div', { className: 'pwb-row', style: { gap: 8, marginBottom: 12 } },
      React.createElement(Input, { type: 'date', value: from, onChange: (e) => setFrom(e.target.value) }),
      React.createElement('span', null, '至'),
      React.createElement(Input, { type: 'date', value: to, onChange: (e) => setTo(e.target.value) }),
    ),
    React.createElement('div', { className: 'pwb-grid cols-3' },
      React.createElement(StatCard, { label: '任务完成率', value: range ? (range.taskRate != null ? `${range.taskRate}%` : '—') : '—', sub: range ? `${range.taskDone}/${range.taskTotal}` : '' }),
      React.createElement(StatCard, { label: '实际投入', value: range ? `${range.actualMin}m` : '—', sub: '来自专注计时' }),
      React.createElement(StatCard, { label: '习惯达成率', value: range?.habitRate != null ? `${range.habitRate}%` : '—', sub: range ? `${range.habitGoals} 个习惯目标` : '' }),
      React.createElement(StatCard, { label: '产出稿件', value: range ? String(range.articles) : '—', sub: '本周期' }),
      React.createElement(StatCard, { label: '新增灵感', value: range ? String(range.inspirations) : '—', sub: '本周期' }),
      React.createElement(StatCard, { label: '长期任务完成率（90 天）', value: longTerm ? (longTerm.taskRate != null ? `${longTerm.taskRate}%` : '—') : '—', sub: longTerm && longTerm.insufficient ? '数据不足' : '' }),
    ),
    platform && platform.length ? React.createElement('div', { className: 'pwb-card', style: { marginTop: 12 } },
      React.createElement('div', { className: 'pwb-h2' }, '平台数据（空值=未采集，0=真实为零）'),
      React.createElement('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: 13 } },
        React.createElement('thead', null, React.createElement('tr', null, ['稿件', '平台', '阅读', '点赞', '收藏', '评论', '分享', '涨粉'].map((h) => React.createElement('th', { key: h, style: { textAlign: 'left', padding: 6, borderBottom: '1px solid var(--pwb-border)', color: 'var(--pwb-muted)' } }, h)))),
        React.createElement('tbody', null, platform.map((p) => React.createElement('tr', { key: p.id }, [p.title, p.platform, val(p.views), val(p.likes), val(p.favorites), val(p.comments), val(p.shares), val(p.followers)].map((v, i) => React.createElement('td', { key: i, style: { padding: 6, borderBottom: '1px solid var(--pwb-border)' } }, v))))),
      ),
    ) : null,
  )
}

function val(v) { return v == null ? '—' : String(v) }
function StatCard({ label, value, sub }) {
  return React.createElement('div', { className: 'pwb-card', style: { textAlign: 'center' } },
    React.createElement('div', { style: { fontSize: 28, fontWeight: 650, color: 'var(--pwb-primary-strong)' } }, value),
    React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)' } }, label),
    sub ? React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, sub) : null,
  )
}

// ---------------------------------------------------------------------------
// 内容日历 + 一稿多用
// ---------------------------------------------------------------------------

function ContentCalendarView() {
  const { state, run } = useWorkbench()
  const [editing, setEditing] = React.useState(null)
  const posts = state?.platformPosts || []
  const articles = state?.articles || []
  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('h1', { className: 'pwb-h1' }, '内容日历'),
    React.createElement('p', { className: 'pwb-sub' }, '从原稿派生多平台版本，各版本独立编辑与登记发布；原稿改变不会覆盖派生稿。'),
    React.createElement('div', { className: 'pwb-row', style: { gap: 8, marginBottom: 12 } },
      React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ title: '', platform: '公众号', format: '长文', content: '' }) }, '新派生稿'),
    ),
    posts.length === 0 ? React.createElement(Empty, { hint: '先写好一篇稿件，再派生平台版本。' }) :
      React.createElement('div', { className: 'pwb-grid cols-2' },
        posts.map((p) => React.createElement('div', { key: p.id, className: 'pwb-card' },
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
            React.createElement('div', { style: { fontWeight: 600, fontSize: 15 } }, p.title || '（无标题）'),
            React.createElement(Tag, { tone: p.status === 'published' ? 'green' : 'blue' }, p.platform),
          ),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', margin: '4px 0' } }, `计划 ${p.plannedPublishAt || '未排期'} · ${p.status === 'published' ? '已发布' : '草稿'}`),
          React.createElement('div', { className: 'pwb-row', style: { gap: 4 } },
            React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setEditing(p) }, '编辑'),
            React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'send', onClick: () => { const url = prompt('发布链接（可留空）'); run(() => api.publishPost(p.id, { url })) } }, '登记发布'),
          ),
        )),
      ),
    editing ? React.createElement(PostModal, { post: editing, articles, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('platformPosts', id, body)); else await run(() => api.create('platformPosts', body)); setEditing(null) }, onMetrics: (id, m) => run(() => api.recordMetrics(id, m), { successMsg: '已记录指标' }) }) : null,
  )
}

function PostModal({ post, articles, onSave, onClose, onMetrics }) {
  const [p, setP] = React.useState(() => ({ title: post.title || '', platform: post.platform || '公众号', format: post.format || '长文', content: post.content || '', plannedPublishAt: post.plannedPublishAt || '', sourceArticleId: post.sourceArticleId || '' }))
  const [m, setM] = React.useState(() => ({ views: post.metrics?.views ?? '', likes: post.metrics?.likes ?? '', favorites: post.metrics?.favorites ?? '', comments: post.metrics?.comments ?? '', shares: post.metrics?.shares ?? '', followers: post.metrics?.followers ?? '' }))
  const importArticle = (id) => { const a = articles.find((x) => x.id === id); if (a) setP({ ...p, title: a.title, content: a.content, sourceArticleId: id }) }
  return React.createElement(Modal, { title: post.id ? '派生稿' : '新派生稿', onClose, width: 640, footer: [
    post.id ? React.createElement(Button, { key: 'm', size: 'sm', icon: 'chart', onClick: () => onMetrics(post.id, Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v === '' ? null : +v]))) }, '记录指标') : null,
    React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
    React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ ...p, plannedPublishAt: p.plannedPublishAt || null, sourceArticleId: p.sourceArticleId || null }, post.id) }, '保存'),
  ] },
    React.createElement(Field, { label: '从稿件派生' }, React.createElement(Select, { value: p.sourceArticleId || '', onChange: (e) => importArticle(e.target.value), options: [['', '不派生'], ...articles.map((a) => ({ value: a.id, label: a.title || '未命名' }))] })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: p.title, onChange: (e) => setP({ ...p, title: e.target.value }) })),
      React.createElement(Field, { label: '平台' }, React.createElement(Input, { value: p.platform, onChange: (e) => setP({ ...p, platform: e.target.value }) })),
      React.createElement(Field, { label: '计划发布' }, React.createElement(Input, { type: 'date', value: p.plannedPublishAt, onChange: (e) => setP({ ...p, plannedPublishAt: e.target.value }) })),
    ),
    React.createElement(Field, { label: '内容' }, React.createElement(Textarea, { rows: 6, value: p.content, onChange: (e) => setP({ ...p, content: e.target.value }) })),
    post.id && React.createElement('div', { className: 'pwb-grid cols-3', style: { marginTop: 4 } },
      [['views', '阅读'], ['likes', '点赞'], ['favorites', '收藏'], ['comments', '评论'], ['shares', '分享'], ['followers', '涨粉']].map(([k, l]) => React.createElement(Field, { key: k, label: `${l}（空=未采集）` }, React.createElement(Input, { type: 'number', value: m[k], onChange: (e) => setM({ ...m, [k]: e.target.value }) }))),
    ),
  )
}

// ---------------------------------------------------------------------------
// 快捷指令
// ---------------------------------------------------------------------------

function CommandsView() {
  const { state, run, pushToast } = useWorkbench()
  const [editing, setEditing] = React.useState(null)
  const commands = state?.commands || []
  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('h1', { className: 'pwb-h1' }, '快捷指令'),
    React.createElement('p', { className: 'pwb-sub' }, '把常用请求保存为可编辑指令，设置适用对象、变量与输出位置。'),
    React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ name: '', prompt: '', variables: [], applyTo: 'selection', outputTo: 'chat' }), style: { marginBottom: 12 } }, '新指令'),
    commands.length === 0 ? React.createElement(Empty, { hint: '例如：提出反方观点、检查 AI 腔、拆成七天行动计划。' }) :
      React.createElement('div', { className: 'pwb-grid cols-2' },
        commands.map((c) => React.createElement('div', { key: c.id, className: 'pwb-card' },
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
            React.createElement('div', { style: { fontWeight: 600, fontSize: 15 } }, c.name),
            React.createElement(Tag, { tone: c.enabled ? 'green' : 'gray' }, c.enabled ? '启用' : '停用'),
          ),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', margin: '6px 0', whiteSpace: 'pre-wrap' } }, c.prompt),
          React.createElement('div', { className: 'pwb-row', style: { gap: 4 } },
            React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setEditing(c) }, '编辑'),
            React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'play', onClick: () => pushToast('指令已复制：' + c.prompt, 'info') }, '运行'),
          ),
        )),
      ),
    editing ? React.createElement(CommandModal, { command: editing, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('commands', id, body)); else await run(() => api.create('commands', body)); setEditing(null) } }) : null,
  )
}

function CommandModal({ command, onSave, onClose }) {
  const [c, setC] = React.useState(() => ({ name: command.name || '', prompt: command.prompt || '', variables: (command.variables || []).join(','), applyTo: command.applyTo || 'selection', outputTo: command.outputTo || 'chat' }))
  return React.createElement(Modal, { title: command.id ? '编辑指令' : '新指令', onClose, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ ...c, variables: c.variables ? c.variables.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, command.id) }, '保存')] },
    React.createElement(Field, { label: '名称' }, React.createElement(Input, { autoFocus: true, value: c.name, onChange: (e) => setC({ ...c, name: e.target.value }), style: { width: '100%' } })),
    React.createElement(Field, { label: '指令（用 {变量} 作为占位）' }, React.createElement(Textarea, { rows: 3, value: c.prompt, onChange: (e) => setC({ ...c, prompt: e.target.value }) })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '适用对象' }, React.createElement(Select, { value: c.applyTo, onChange: (e) => setC({ ...c, applyTo: e.target.value }), options: [['selection', '选中文字'], ['object', '当前对象'], ['global', '全局']].map(([v, l]) => ({ value: v, label: l })) })),
      React.createElement(Field, { label: '输出位置' }, React.createElement(Select, { value: c.outputTo, onChange: (e) => setC({ ...c, outputTo: e.target.value }), options: [['chat', '助手对话'], ['article', '稿件'], ['log', '日志']].map(([v, l]) => ({ value: v, label: l })) })),
    ),
    React.createElement(Field, { label: '变量（逗号分隔）' }, React.createElement(Input, { value: c.variables, onChange: (e) => setC({ ...c, variables: e.target.value }) })),
  )
}
