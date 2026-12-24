import React from 'react'
import { useWorkbench } from '../store.jsx'
import { Icon, Button, Tag, Modal, Input, Textarea, Select, Field, Empty, Progress } from '../components.jsx'
import { api } from '../api.js'
import { QuotesLibrary, ReflectionsLibrary } from '../quote-library.jsx'

export function Phase3Page({ mode, params, navigate }) {
  if (mode === 'library') return React.createElement(LibraryView, { initialTab: params?.tab, navigate })
  if (mode === 'lab') return React.createElement(LabView)
  if (mode === 'decisions') return React.createElement(DecisionsView)
  return React.createElement(IncubatorView)
}

// ---------------------------------------------------------------------------
// 个人资料库 + 写作风格
// ---------------------------------------------------------------------------

function LibraryView({ initialTab, navigate }) {
  const [tab, setTab] = React.useState(() => initialTab || localStorage.getItem('pwb.libraryTab') || 'library')
  React.useEffect(() => { if (initialTab) { setTab(initialTab); localStorage.setItem('pwb.libraryTab', initialTab) } }, [initialTab])
  const switchTab = (k) => { setTab(k); localStorage.setItem('pwb.libraryTab', k) }
  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('h1', { className: 'pwb-h1' }, '个人资料库与写作风格'),
    React.createElement('p', { className: 'pwb-sub' }, '本地资料、每日一言、个人感悟与写作风格档案；私人日记默认不发给外部模型，引用区分本人记录、外部材料与 AI 推断。'),
    React.createElement('div', { className: 'pwb-row', style: { gap: 6, marginBottom: 12 } },
      React.createElement(Button, { size: 'sm', variant: tab === 'library' ? 'primary' : 'ghost', onClick: () => switchTab('library'), 'aria-pressed': tab === 'library' }, '资料库'),
      React.createElement(Button, { size: 'sm', variant: tab === 'styles' ? 'primary' : 'ghost', onClick: () => switchTab('styles'), 'aria-pressed': tab === 'styles' }, '风格档案'),
      React.createElement(Button, { size: 'sm', variant: tab === 'quotes' ? 'primary' : 'ghost', onClick: () => switchTab('quotes'), 'aria-pressed': tab === 'quotes', 'data-pwb': 'library-tab-quotes' }, '每日一言'),
      React.createElement(Button, { size: 'sm', variant: tab === 'reflections' ? 'primary' : 'ghost', onClick: () => switchTab('reflections'), 'aria-pressed': tab === 'reflections', 'data-pwb': 'library-tab-reflections' }, '我的感悟'),
    ),
    tab === 'library' ? React.createElement(LibraryList)
      : tab === 'styles' ? React.createElement(StyleList)
        : tab === 'quotes' ? React.createElement(QuotesLibrary, { navigate })
          : React.createElement(ReflectionsLibrary, { navigate }),
  )
}

function LibraryList() {
  const { state, run } = useWorkbench()
  const [editing, setEditing] = React.useState(null)
  const [importing, setImporting] = React.useState(false)
  const items = state?.libraryItems || []
  return React.createElement('div', null,
    React.createElement('div', { className: 'pwb-row', style: { gap: 8, marginBottom: 12 } },
      React.createElement(Button, { size: 'sm', icon: 'upload', onClick: () => setImporting(true) }, '导入 Markdown'),
      React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ title: '', content: '' }) }, '新建资料'),
    ),
    items.length === 0 ? React.createElement(Empty, { hint: '导入本地 Markdown、文章或读书笔记。' }) :
      React.createElement('div', { className: 'pwb-grid cols-2' },
        items.map((l) => React.createElement('div', { key: l.id, className: 'pwb-card' },
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
            React.createElement('div', { style: { fontWeight: 600, fontSize: 15 } }, l.title || '（无标题）'),
            React.createElement(Tag, { tone: l.authScope === 'private' ? 'apricot' : 'green' }, l.authScope === 'private' ? '私人' : '可引用'),
          ),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', margin: '6px 0', whiteSpace: 'pre-wrap' } }, (l.content || '').slice(0, 160)),
          React.createElement('div', { className: 'pwb-row', style: { gap: 4 } },
            l.source !== 'local' ? React.createElement(Tag, { tone: 'blue' }, l.source) : null,
            React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setEditing(l) }, '编辑'),
          ),
        )),
      ),
    editing ? React.createElement(LibraryModal, { item: editing, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('libraryItems', id, body)); else await run(() => api.create('libraryItems', body)); setEditing(null) } }) : null,
    importing ? React.createElement(ImportModal, { onClose: () => setImporting(false), onImport: async (title, content, source) => { await run(() => api.create('libraryItems', { title, content, source }), { successMsg: '已导入' }); setImporting(false) } }) : null,
  )
}

function LibraryModal({ item, onSave, onClose }) {
  const [l, setL] = React.useState(() => ({ title: item.title || '', content: item.content || '', authScope: item.authScope || 'private', tags: (item.tags || []).join(',') }))
  return React.createElement(Modal, { title: item.id ? '编辑资料' : '新建资料', onClose, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ ...l, tags: l.tags ? l.tags.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, item.id) }, '保存')] },
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: l.title, onChange: (e) => setL({ ...l, title: e.target.value }), style: { width: '100%' } })),
    React.createElement(Field, { label: '授权范围' }, React.createElement(Select, { value: l.authScope, onChange: (e) => setL({ ...l, authScope: e.target.value }), options: [['private', '私人（默认不发给外部模型）'], ['public', '可引用']].map(([v, label]) => ({ value: v, label })) })),
    React.createElement(Field, { label: '内容' }, React.createElement(Textarea, { rows: 8, value: l.content, onChange: (e) => setL({ ...l, content: e.target.value }) })),
  )
}

function ImportModal({ onImport, onClose }) {
  const [title, setTitle] = React.useState(''); const [content, setContent] = React.useState(''); const [source, setSource] = React.useState('local')
  return React.createElement(Modal, { title: '导入 Markdown / 笔记', onClose, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onImport(title || content.slice(0, 30) || '未命名', content, source) }, '导入')] },
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: title, onChange: (e) => setTitle(e.target.value), style: { width: '100%' } })),
    React.createElement(Field, { label: '来源' }, React.createElement(Select, { value: source, onChange: (e) => setSource(e.target.value), options: [['local', '本地'], ['manual', '手动粘贴'], ['browser', '浏览器收藏']].map(([v, l]) => ({ value: v, label: l })) })),
    React.createElement(Field, { label: 'Markdown 内容' }, React.createElement(Textarea, { rows: 10, value: content, onChange: (e) => setContent(e.target.value), placeholder: '粘贴 Markdown 正文…' })),
  )
}

function StyleList() {
  const { state, run } = useWorkbench()
  const [editing, setEditing] = React.useState(null)
  const styles = state?.styles || []
  return React.createElement('div', null,
    React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ name: '', description: '', samples: [] }), style: { marginBottom: 12 } }, '新建风格档案'),
    styles.length === 0 ? React.createElement(Empty, { hint: '从你指定的样本提取词汇、句式、结构与节奏。' }) :
      React.createElement('div', { className: 'pwb-grid cols-2' },
        styles.map((s) => React.createElement('div', { key: s.id, className: 'pwb-card' },
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
            React.createElement('div', { style: { fontWeight: 600, fontSize: 15 } }, s.name),
            React.createElement(Tag, { tone: s.status === 'confirmed' ? 'green' : 'gray' }, s.status === 'confirmed' ? '已确认' : '草稿'),
          ),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', margin: '6px 0' } }, s.description),
          React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setEditing(s) }, '编辑'),
        )),
      ),
    editing ? React.createElement(StyleModal, { style: editing, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('styles', id, body)); else await run(() => api.create('styles', body)); setEditing(null) } }) : null,
  )
}

function StyleModal({ style, onSave, onClose }) {
  const [s, setS] = React.useState(() => ({ name: style.name || '', description: style.description || '', samples: (style.samples || []).join('\n'), vocabulary: (style.profile?.vocabulary || []).join(','), sentence: style.profile?.sentence || '', voice: style.profile?.voice || '', banned: (style.profile?.banned || []).join(',') }))
  return React.createElement(Modal, { title: style.id ? '编辑风格' : '新建风格', onClose, width: 620, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ name: s.name, description: s.description, samples: s.samples.split('\n').filter(Boolean), profile: { vocabulary: s.vocabulary ? s.vocabulary.split(/[,，]/).map((x) => x.trim()).filter(Boolean) : [], sentence: s.sentence, voice: s.voice, banned: s.banned ? s.banned.split(/[,，]/).map((x) => x.trim()).filter(Boolean) : [] } }, style.id) }, '保存')] },
    React.createElement(Field, { label: '名称' }, React.createElement(Input, { autoFocus: true, value: s.name, onChange: (e) => setS({ ...s, name: e.target.value }), style: { width: '100%' } })),
    React.createElement(Field, { label: '描述' }, React.createElement(Input, { value: s.description, onChange: (e) => setS({ ...s, description: e.target.value }) })),
    React.createElement(Field, { label: '样本（每行一段）' }, React.createElement(Textarea, { rows: 4, value: s.samples, onChange: (e) => setS({ ...s, samples: e.target.value }) })),
    React.createElement(Field, { label: '常用词汇（逗号分隔）' }, React.createElement(Input, { value: s.vocabulary, onChange: (e) => setS({ ...s, vocabulary: e.target.value }) })),
    React.createElement(Field, { label: '句式' }, React.createElement(Input, { value: s.sentence, onChange: (e) => setS({ ...s, sentence: e.target.value }) })),
    React.createElement(Field, { label: '禁用表达（逗号分隔）' }, React.createElement(Input, { value: s.banned, onChange: (e) => setS({ ...s, banned: e.target.value }) })),
  )
}

// ---------------------------------------------------------------------------
// 项目实验室
// ---------------------------------------------------------------------------

function LabView() {
  const { state, run } = useWorkbench()
  const [editing, setEditing] = React.useState(null)
  const labs = state?.labs || []
  const plan = async (lab) => {
    const days = ['验证问题与假设', '寻找 5 位目标用户访谈', '搭建最小可用版本/落地页', '获取第一批反馈', '分析反馈并修正', '做一次小规模推广', '复盘并决定继续或放弃']
    if (!confirm('将创建 7 天的验证任务（可复用目标与日程），确认？')) return
    for (let i = 0; i < 7; i++) await run(() => api.create('tasks', { title: `【${lab.title}】第 ${i + 1} 天：${days[i]}`, due: addDaysStr(i + 1) }))
  }
  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('h1', { className: 'pwb-h1' }, '项目实验室'),
    React.createElement('p', { className: 'pwb-sub' }, '记录产品或副业想法、假设与验证；到期对照成功标准记录结果与下一步。'),
    React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ title: '', status: 'idea' }), style: { marginBottom: 12 } }, '新建实验'),
    labs.length === 0 ? React.createElement(Empty, { hint: '记下一个产品或副业想法。' }) :
      React.createElement('div', { className: 'pwb-grid cols-2' },
        labs.map((l) => React.createElement('div', { key: l.id, className: 'pwb-card' },
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
            React.createElement('div', { style: { fontWeight: 600, fontSize: 15 } }, l.title),
            React.createElement(Tag, { tone: l.status === 'ended' ? 'gray' : l.status === 'running' ? 'green' : 'blue' }, statusLabel(l.status)),
          ),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', margin: '6px 0' } }, l.idea),
          React.createElement('div', { className: 'pwb-row', style: { gap: 4 } },
            React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setEditing(l) }, '编辑'),
            React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'spark', onClick: () => plan(l) }, '生成 7 天计划'),
          ),
        )),
      ),
    editing ? React.createElement(LabModal, { lab: editing, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('labs', id, body)); else await run(() => api.create('labs', body)); setEditing(null) } }) : null,
  )
}

function addDaysStr(n) { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
function statusLabel(s) { return { idea: '想法', validating: '验证中', running: '进行中', paused: '暂停', ended: '已结束' }[s] || s }

function LabModal({ lab, onSave, onClose }) {
  const [l, setL] = React.useState(() => ({ title: lab.title || '', idea: lab.idea || '', targetUser: lab.targetUser || '', painPoint: lab.painPoint || '', businessModel: lab.businessModel || '', keyAssumptions: (lab.keyAssumptions || []).join('\n'), successCriteria: lab.successCriteria || '', budget: lab.budget ?? '', actualCost: lab.actualCost ?? '', revenue: lab.revenue ?? '', status: lab.status || 'idea', reason: lab.reason || '' }))
  return React.createElement(Modal, { title: lab.id ? '编辑实验' : '新建实验', onClose, width: 640, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ ...l, keyAssumptions: l.keyAssumptions.split('\n').filter(Boolean), budget: l.budget === '' ? null : +l.budget, actualCost: l.actualCost === '' ? null : +l.actualCost, revenue: l.revenue === '' ? null : +l.revenue }, lab.id) }, '保存')] },
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: l.title, onChange: (e) => setL({ ...l, title: e.target.value }), style: { width: '100%' } })),
    React.createElement(Field, { label: '想法' }, React.createElement(Textarea, { rows: 2, value: l.idea, onChange: (e) => setL({ ...l, idea: e.target.value }) })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '目标用户' }, React.createElement(Input, { value: l.targetUser, onChange: (e) => setL({ ...l, targetUser: e.target.value }) })),
      React.createElement(Field, { label: '商业模式' }, React.createElement(Input, { value: l.businessModel, onChange: (e) => setL({ ...l, businessModel: e.target.value }) })),
    ),
    React.createElement(Field, { label: '关键假设（每行一条）' }, React.createElement(Textarea, { rows: 3, value: l.keyAssumptions, onChange: (e) => setL({ ...l, keyAssumptions: e.target.value }) })),
    React.createElement(Field, { label: '成功标准' }, React.createElement(Input, { value: l.successCriteria, onChange: (e) => setL({ ...l, successCriteria: e.target.value }) })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '预算' }, React.createElement(Input, { type: 'number', value: l.budget, onChange: (e) => setL({ ...l, budget: e.target.value }) })),
      React.createElement(Field, { label: '实际投入' }, React.createElement(Input, { type: 'number', value: l.actualCost, onChange: (e) => setL({ ...l, actualCost: e.target.value }) })),
      React.createElement(Field, { label: '收入' }, React.createElement(Input, { type: 'number', value: l.revenue, onChange: (e) => setL({ ...l, revenue: e.target.value }) })),
      React.createElement(Field, { label: '状态' }, React.createElement(Select, { value: l.status, onChange: (e) => setL({ ...l, status: e.target.value }), options: [['idea', '想法'], ['validating', '验证中'], ['running', '进行中'], ['paused', '暂停'], ['ended', '已结束']].map(([v, label]) => ({ value: v, label })) })),
    ),
  )
}

// ---------------------------------------------------------------------------
// 决策记录
// ---------------------------------------------------------------------------

function DecisionsView() {
  const { state, run } = useWorkbench()
  const [editing, setEditing] = React.useState(null)
  const decisions = state?.decisions || []
  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('h1', { className: 'pwb-h1' }, '决策记录'),
    React.createElement('p', { className: 'pwb-sub' }, '保留当时的判断与后续修订，避免事后改写原始预期。'),
    React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ title: '', options: [] }), style: { marginBottom: 12 } }, '新决策'),
    decisions.length === 0 ? React.createElement(Empty, { hint: '记录一个决策及其背景与备选方案。' }) :
      React.createElement('div', { className: 'pwb-grid cols-2' },
        decisions.map((d) => React.createElement('div', { key: d.id, className: 'pwb-card' },
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
            React.createElement('div', { style: { fontWeight: 600, fontSize: 15 } }, d.title),
            d.reviewDate ? React.createElement(Tag, { tone: d.reviewDate <= today() ? 'apricot' : 'blue' }, d.reviewDate <= today() ? '待回顾' : `回顾 ${d.reviewDate}`) : null,
          ),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', margin: '6px 0' } }, d.choice ? `选择：${d.choice}` : (d.background || '').slice(0, 80)),
          d.result ? React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-primary-strong)' } }, `结果：${d.result}`) : null,
          React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setEditing(d) }, '编辑'),
        )),
      ),
    editing ? React.createElement(DecisionModal, { decision: editing, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('decisions', id, body)); else await run(() => api.create('decisions', body)); setEditing(null) } }) : null,
  )
}

function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

function DecisionModal({ decision, onSave, onClose }) {
  const [d, setD] = React.useState(() => ({ title: decision.title || '', background: decision.background || '', options: (decision.options || []).map((o) => o.title || o).join('\n'), criteria: decision.criteria || '', choice: decision.choice || '', expectation: decision.expectation || '', risks: decision.risks || '', reviewDate: decision.reviewDate || '', result: decision.result || '', nextSteps: decision.nextSteps || '' }))
  return React.createElement(Modal, { title: decision.id ? '编辑决策' : '新决策', onClose, width: 620, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ ...d, options: d.options.split('\n').filter(Boolean).map((t) => ({ title: t })), reviewDate: d.reviewDate || null }, decision.id) }, '保存')] },
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: d.title, onChange: (e) => setD({ ...d, title: e.target.value }), style: { width: '100%' } })),
    React.createElement(Field, { label: '背景' }, React.createElement(Textarea, { rows: 2, value: d.background, onChange: (e) => setD({ ...d, background: e.target.value }) })),
    React.createElement(Field, { label: '备选方案（每行一个）' }, React.createElement(Textarea, { rows: 3, value: d.options, onChange: (e) => setD({ ...d, options: e.target.value }) })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '选择' }, React.createElement(Input, { value: d.choice, onChange: (e) => setD({ ...d, choice: e.target.value }) })),
      React.createElement(Field, { label: '回顾日期' }, React.createElement(Input, { type: 'date', value: d.reviewDate, onChange: (e) => setD({ ...d, reviewDate: e.target.value }) })),
    ),
    React.createElement(Field, { label: '预期' }, React.createElement(Input, { value: d.expectation, onChange: (e) => setD({ ...d, expectation: e.target.value }) })),
    React.createElement(Field, { label: '风险' }, React.createElement(Input, { value: d.risks, onChange: (e) => setD({ ...d, risks: e.target.value }) })),
    React.createElement(Field, { label: '结果复盘' }, React.createElement(Textarea, { rows: 2, value: d.result, onChange: (e) => setD({ ...d, result: e.target.value }) })),
    React.createElement(Field, { label: '下一步' }, React.createElement(Input, { value: d.nextSteps, onChange: (e) => setD({ ...d, nextSteps: e.target.value }) })),
  )
}

// ---------------------------------------------------------------------------
// 想法孵化器
// ---------------------------------------------------------------------------

function IncubatorView() {
  const { state, run, pushToast } = useWorkbench()
  const [editing, setEditing] = React.useState(null)
  const incubations = state?.incubations || []
  const convert = async (i, kind) => {
    if (kind === 'topic') await run(() => api.create('topics', { title: i.title, coreIdea: i.content, inspirationIds: i.sourceInspirationId ? [i.sourceInspirationId] : [] }), { successMsg: '已转为选题' })
    else if (kind === 'task') await run(() => api.create('tasks', { title: i.title }), { successMsg: '已转为任务' })
    else if (kind === 'lab') await run(() => api.create('labs', { title: i.title, idea: i.content }), { successMsg: '已转为实验' })
    await run(() => api.update('incubations', i.id, { status: 'converted' }))
  }
  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('h1', { className: 'pwb-h1' }, '想法孵化器'),
    React.createElement('p', { className: 'pwb-sub' }, '暂不执行的灵感转入孵化；新资料出现时推荐相关记录。'),
    React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ title: '', content: '' }), style: { marginBottom: 12 } }, '新孵化想法'),
    incubations.length === 0 ? React.createElement(Empty, { hint: '把一个暂不执行的灵感放到这里。' }) :
      React.createElement('div', { className: 'pwb-grid cols-2' },
        incubations.map((i) => React.createElement('div', { key: i.id, className: 'pwb-card' },
          React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
            React.createElement('div', { style: { fontWeight: 600, fontSize: 15 } }, i.title),
            React.createElement(Tag, { tone: i.status === 'incubating' ? 'purple' : 'gray' }, i.status === 'incubating' ? '孵化中' : '已转化'),
          ),
          React.createElement('div', { style: { fontSize: 13, color: 'var(--pwb-muted)', margin: '6px 0' } }, i.content),
          React.createElement('div', { className: 'pwb-row', style: { gap: 4, flexWrap: 'wrap' } },
            i.status === 'incubating' ? [['topic', '转选题'], ['task', '转任务'], ['lab', '转实验']].map(([k, l]) => React.createElement(Button, { key: k, size: 'sm', variant: 'ghost', onClick: () => convert(i, k) }, l)) : null,
            React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => setEditing(i) }, '编辑'),
          ),
        )),
      ),
    editing ? React.createElement(IncubationModal, { incubation: editing, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('incubations', id, body)); else await run(() => api.create('incubations', body)); setEditing(null) } }) : null,
  )
}

function IncubationModal({ incubation, onSave, onClose }) {
  const [i, setI] = React.useState(() => ({ title: incubation.title || '', content: incubation.content || '', remindAt: incubation.remindAt || '' }))
  return React.createElement(Modal, { title: incubation.id ? '编辑孵化想法' : '新孵化想法', onClose, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ ...i, remindAt: i.remindAt || null }, incubation.id) }, '保存')] },
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: i.title, onChange: (e) => setI({ ...i, title: e.target.value }), style: { width: '100%' } })),
    React.createElement(Field, { label: '内容' }, React.createElement(Textarea, { rows: 4, value: i.content, onChange: (e) => setI({ ...i, content: e.target.value }) })),
    React.createElement(Field, { label: '稍后提醒' }, React.createElement(Input, { type: 'date', value: i.remindAt, onChange: (e) => setI({ ...i, remindAt: e.target.value }) })),
  )
}
