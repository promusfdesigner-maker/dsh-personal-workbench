import React from 'react'
import { useWorkbench } from '../store.jsx'
import { Icon, Button, Checkbox, Tag, Modal, Input, Textarea, Select, Field, Empty } from '../components.jsx'
import { api } from '../api.js'
import { InspirationDetail, SourceTrace } from '../quotes.jsx'

const TOPIC_COLS = [['planned', '待策划'], ['collecting', '素材收集'], ['writing', '写作中'], ['to_publish', '待发布'], ['published', '已发布']]

export function CreationPage({ params, navigate }) {
  const { refresh, pushToast } = useWorkbench()
  const [tab, setTab] = React.useState(() => params?.tab || localStorage.getItem('pwb.creationTab') || 'inspirations')
  // 选题看板 → 写文章：创建关联该选题的稿件，保留 原句/感悟/灵感 → 选题 → 大纲 的追溯链。
  const startArticleFromTopic = React.useCallback(async (topic, title) => {
    try {
      const res = await api.create('articles', { title: title || topic.title || '未命名稿件', topicId: topic.id })
      if (!res || !res.id) throw new Error('创建稿件失败')
      await refresh(true)
      localStorage.setItem('pwb.articleId', res.id)
      localStorage.setItem('pwb.creationTab', 'articles')
      setTab('articles')
      pushToast('已从选题新建稿件，并保留来源关联', 'success')
    } catch (err) { pushToast(err.message || '创建稿件失败', 'error') }
  }, [refresh, pushToast])
  React.useEffect(() => {
    if (params?.tab) { setTab(params.tab); localStorage.setItem('pwb.creationTab', params.tab) }
  }, [params?.tab, params?.articleId])
  const switchTab = (k) => { setTab(k); localStorage.setItem('pwb.creationTab', k) }
  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('div', { className: 'pwb-page-head' },
      React.createElement('div', null,
        React.createElement('h1', { className: 'pwb-h1' }, '创作中心'),
        React.createElement('p', { className: 'pwb-sub' }, '灵感 → 选题 → 策划与素材 → 大纲 → 写作 → 待发布 → 已发布 → 复盘。'),
      ),
    ),
    React.createElement('div', { className: 'pwb-row', style: { gap: 6, marginBottom: 12 } },
      [['inspirations', '灵感池'], ['topics', '选题看板'], ['articles', '写作']].map(([k, l]) => React.createElement(Button, { key: k, size: 'sm', variant: tab === k ? 'primary' : 'ghost', onClick: () => switchTab(k), 'aria-pressed': tab === k }, l)),
    ),
    tab === 'inspirations' ? React.createElement(InspirationsView, { navigate })
      : tab === 'topics' ? React.createElement(TopicsView, { onWrite: startArticleFromTopic })
        : React.createElement(ArticlesView, { initialArticleId: params?.articleId }),
  )
}

// ---------------------------------------------------------------------------
// 灵感池
// ---------------------------------------------------------------------------

function InspirationsView({ navigate }) {
  const { state, run, setProposal, setAiPanelOpen, refresh } = useWorkbench()
  const [selected, setSelected] = React.useState([])
  const [filter, setFilter] = React.useState('')
  const [editing, setEditing] = React.useState(null)
  const [detailId, setDetailId] = React.useState(null)

  const inspirations = (state?.inspirations || []).filter((i) => i.status !== 'archived')
  const shown = inspirations.filter((i) => !filter || (i.tags || []).includes(filter) || (i.source || '').includes(filter))
  const detailInsp = detailId ? inspirations.find((i) => i.id === detailId) || null : null

  // 「查看灵感」：从每日一言/感悟转入成功后，打开对应灵感并滚动到卡片
  React.useEffect(() => {
    let id = null
    try { id = localStorage.getItem('pwb.inspirationFocus'); if (id) localStorage.removeItem('pwb.inspirationFocus') } catch { /* ignore */ }
    if (!id) return
    const target = (state?.inspirations || []).find((i) => i.id === id)
    if (!target) return
    setDetailId(id)
    setTimeout(() => {
      const el = document.getElementById('pwb-insp-' + id)
      if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center' })
    }, 100)
  }, [])

  const genTopics = async () => {
    if (!selected.length) return
    const res = await run(() => api.aiTopics(selected))
    if (res.ok && res.res.items) {
      const sc = res.res.sourceContext || (res.res.run && res.res.run.context && res.res.run.context.sourceContext) || []
      setProposal({ runId: res.res.run.id, operation: 'createTopics', items: res.res.items, engine: res.res.engine, sourceContext: sc })
      setAiPanelOpen(true)
    }
  }

  return React.createElement('div', null,
    React.createElement('div', { className: 'pwb-row', style: { marginBottom: 12, gap: 8 } },
      React.createElement(Input, { value: filter, onChange: (e) => setFilter(e.target.value), placeholder: '按标签或来源筛选…', style: { width: 200 } }),
      React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ title: '', content: '' }) }, '新灵感'),
      React.createElement('div', { style: { flex: 1 } }),
      React.createElement(Button, { variant: 'primary', size: 'sm', icon: 'spark', disabled: !selected.length, onClick: genTopics }, `提炼选题（${selected.length}）`),
    ),
    shown.length === 0 ? React.createElement(Empty, { title: '还没有灵感', hint: '在收集箱记录，或直接新建一条灵感。' }) :
      React.createElement('div', { className: 'pwb-grid cols-2' },
        shown.map((i) => React.createElement('div', { key: i.id, id: 'pwb-insp-' + i.id, className: 'pwb-card', style: { position: 'relative' }, 'data-origin': i.origin || '' },
          React.createElement('div', { style: { position: 'absolute', top: 12, left: 12 } }, React.createElement(Checkbox, { checked: selected.includes(i.id), onChange: () => setSelected((s) => s.includes(i.id) ? s.filter((x) => x !== i.id) : [...s, i.id]) })),
          React.createElement('div', { style: { paddingLeft: 28 } },
            React.createElement('button', { type: 'button', className: 'pwb-q-insp-titlebtn', style: { fontWeight: 600, fontSize: 15, marginBottom: 4 }, onClick: () => setDetailId(i.id), title: '查看灵感详情与来源追溯' }, i.title || '（无标题）'),
            React.createElement('div', { style: { fontSize: 14, color: 'var(--pwb-muted)', marginBottom: 8, whiteSpace: 'pre-wrap' } }, (i.content || '').slice(0, 160)),
            (i.origin === 'daily-quote' || i.sourceQuote) ? React.createElement('div', { className: 'pwb-q-originmini' },
              React.createElement(Tag, { tone: 'green' }, '来自每日一言'),
              i.sourceQuote ? React.createElement('span', { className: 'pwb-q-tiny' }, '“' + String(i.sourceQuote.text || '').slice(0, 36) + ((i.sourceQuote.text || '').length > 36 ? '…' : '') + '”') : null,
            ) : null,
            React.createElement('div', { className: 'pwb-row', style: { gap: 4 } },
              (i.tags || []).slice(0, 4).map((t) => React.createElement(Tag, { key: t, tone: 'purple' }, t)),
              i.source ? React.createElement(Tag, { tone: 'blue' }, i.source) : null,
              React.createElement('span', { style: { marginLeft: 'auto', fontSize: 12, color: 'var(--pwb-muted)' } }, (i.createdAt || '').slice(0, 10)),
            ),
            React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'link', onClick: () => setDetailId(i.id), style: { marginTop: 6 } }, (i.origin === 'daily-quote' || i.sourceQuote) ? '详情 / 来源' : '详情'),
            React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'settings', onClick: () => setEditing(i), style: { marginTop: 6 } }, '编辑'),
          ),
        )),
      ),
    editing ? React.createElement(InspirationModal, { inspiration: editing, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('inspirations', id, body)); else await run(() => api.create('inspirations', body)); setEditing(null) } }) : null,
    detailInsp ? React.createElement(InspirationDetail, {
      inspiration: detailInsp, onClose: () => setDetailId(null), navigate,
      onEdit: (insp) => { setDetailId(null); setEditing(insp) },
    }) : null,
  )
}

function InspirationModal({ inspiration, onSave, onClose }) {
  const [i, setI] = React.useState(() => ({ title: inspiration.title || '', content: inspiration.content || '', source: inspiration.source || '', tags: (inspiration.tags || []).join(','), myThoughts: inspiration.myThoughts || '' }))
  return React.createElement(Modal, { title: inspiration.id ? '编辑灵感' : '新灵感', onClose, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ ...i, tags: i.tags ? i.tags.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, inspiration.id) }, '保存')] },
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: i.title, onChange: (e) => setI({ ...i, title: e.target.value }), style: { width: '100%' } })),
    React.createElement(Field, { label: '原文 / 想法' }, React.createElement(Textarea, { rows: 4, value: i.content, onChange: (e) => setI({ ...i, content: e.target.value }) })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '来源' }, React.createElement(Input, { value: i.source, onChange: (e) => setI({ ...i, source: e.target.value }) })),
      React.createElement(Field, { label: '标签' }, React.createElement(Input, { value: i.tags, onChange: (e) => setI({ ...i, tags: e.target.value }) })),
    ),
    React.createElement(Field, { label: '我的想法' }, React.createElement(Textarea, { rows: 2, value: i.myThoughts, onChange: (e) => setI({ ...i, myThoughts: e.target.value }) })),
  )
}

// ---------------------------------------------------------------------------
// 选题看板
// ---------------------------------------------------------------------------

function TopicsView({ onWrite }) {
  const { state, run } = useWorkbench()
  const [editing, setEditing] = React.useState(null)
  const topics = state?.topics || []
  const drag = (e, id) => e.dataTransfer.setData('text/plain', id)
  const drop = async (e, status) => { e.preventDefault(); const id = e.dataTransfer.getData('text/plain'); await run(() => api.act('topics', id, 'status', { status })) }
  return React.createElement('div', null,
    React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setEditing({ title: '', status: 'planned' }), style: { marginBottom: 12 } }, '新选题'),
    React.createElement('div', { className: 'pwb-kanban' },
      TOPIC_COLS.map(([status, label]) => React.createElement('div', { key: status, className: 'pwb-kcol', onDragOver: (e) => e.preventDefault(), onDrop: (e) => drop(e, status) },
        React.createElement('h4', null, `${label}（${topics.filter((t) => t.status === status).length}）`),
        topics.filter((t) => t.status === status).map((t) => React.createElement('div', { key: t.id, className: 'pwb-card', style: { padding: 10, marginBottom: 8, cursor: 'grab' }, draggable: true, onDragStart: (e) => drag(e, t.id), onClick: () => setEditing(t) },
          React.createElement('div', { style: { fontWeight: 600, fontSize: 14, marginBottom: 4 } }, t.title || '（无标题）'),
          t.platform ? React.createElement(Tag, { tone: 'blue' }, t.platform) : null,
          t.plannedPublishAt ? React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)', marginTop: 4 } }, `计划 ${t.plannedPublishAt}`) : null,
          t.published?.url ? React.createElement('a', { href: t.published.url, style: { fontSize: 12 } }, '查看发布') : null,
        )),
      )),
    ),
    editing ? React.createElement(TopicModal, { topic: editing, onClose: () => setEditing(null), onSave: async (body, id) => { if (id) await run(() => api.update('topics', id, body)); else await run(() => api.create('topics', body)); setEditing(null) }, onWrite, onPublish: (id, pub) => run(() => api.act('topics', id, 'publish', pub), { successMsg: '已登记发布' }) }) : null,
  )
}

function TopicModal({ topic, onSave, onClose, onPublish, onWrite }) {
  const [t, setT] = React.useState(() => ({ title: topic.title || '', direction: topic.direction || '', audience: topic.audience || '', painPoint: topic.painPoint || '', coreIdea: topic.coreIdea || '', platform: topic.platform || '', format: topic.format || '', plannedPublishAt: topic.plannedPublishAt || '' }))
  const [pubUrl, setPubUrl] = React.useState(topic.published?.url || '')
  return React.createElement(Modal, { title: topic.id ? '选题详情' : '新选题', onClose, width: 620, footer: [
    topic.id && onWrite ? React.createElement(Button, { key: 'w', size: 'sm', icon: 'pen', onClick: async () => { await onSave({ ...t, plannedPublishAt: t.plannedPublishAt || null }, topic.id); onWrite({ ...topic, ...t }, t.title) } }, '写文章') : null,
    topic.id && topic.status !== 'published' ? React.createElement(Button, { key: 'p', size: 'sm', icon: 'send', onClick: () => { if (confirm('发布前请检查：选题或后续稿件中是否含有个人感悟、日记等私人内容？')) onPublish(topic.id, { platform: t.platform, url: pubUrl }) } }, '登记发布') : null,
    React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '关闭'),
    React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ ...t, plannedPublishAt: t.plannedPublishAt || null }, topic.id) }, '保存'),
  ] },
    React.createElement(Field, { label: '标题' }, React.createElement(Input, { autoFocus: true, value: t.title, onChange: (e) => setT({ ...t, title: e.target.value }), style: { width: '100%' } })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '平台' }, React.createElement(Input, { value: t.platform, onChange: (e) => setT({ ...t, platform: e.target.value }), placeholder: '公众号 / 知乎 / 小红书…' })),
      React.createElement(Field, { label: '形式' }, React.createElement(Input, { value: t.format, onChange: (e) => setT({ ...t, format: e.target.value }), placeholder: '长文 / 笔记 / 口播…' })),
      React.createElement(Field, { label: '计划发布' }, React.createElement(Input, { type: 'date', value: t.plannedPublishAt, onChange: (e) => setT({ ...t, plannedPublishAt: e.target.value }) })),
    ),
    React.createElement(Field, { label: '核心观点' }, React.createElement(Textarea, { rows: 2, value: t.coreIdea, onChange: (e) => setT({ ...t, coreIdea: e.target.value }) })),
    React.createElement(Field, { label: '目标读者 / 痛点' }, React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Input, { value: t.audience, placeholder: '目标读者', onChange: (e) => setT({ ...t, audience: e.target.value }) }),
      React.createElement(Input, { value: t.painPoint, placeholder: '读者痛点', onChange: (e) => setT({ ...t, painPoint: e.target.value }) }),
    )),
  )
}

// ---------------------------------------------------------------------------
// 写作编辑器
// ---------------------------------------------------------------------------

function ArticlesView({ initialArticleId }) {
  const { state, run } = useWorkbench()
  const [articleId, setArticleId] = React.useState(() => initialArticleId || localStorage.getItem('pwb.articleId') || null)
  React.useEffect(() => { if (initialArticleId) setArticleId(initialArticleId) }, [initialArticleId])
  const [newTitle, setNewTitle] = React.useState('')
  const articles = (state?.articles || []).slice().sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
  const article = articles.find((a) => a.id === articleId) || null

  React.useEffect(() => { if (articleId) localStorage.setItem('pwb.articleId', articleId) }, [articleId])

  const createArticle = async () => {
    const t = newTitle.trim() || '未命名稿件'
    const res = await run(() => api.create('articles', { title: t }))
    if (res.ok && res.res?.id) setArticleId(res.res.id)
    setNewTitle('')
  }

  return React.createElement('div', { style: { display: 'flex', gap: 12, height: 'calc(100vh - 150px)' } },
    React.createElement('div', { className: 'pwb-card', style: { width: 220, flexShrink: 0, overflowY: 'auto' } },
      React.createElement('div', { className: 'pwb-row', style: { gap: 6, marginBottom: 8 } },
        React.createElement(Input, { value: newTitle, onChange: (e) => setNewTitle(e.target.value), placeholder: '新稿件标题', style: { flex: 1 } }),
        React.createElement(Button, { size: 'sm', icon: 'plus', onClick: createArticle }),
      ),
      articles.map((a) => React.createElement('div', { key: a.id, className: 'pwb-nav-item', 'data-active': a.id === articleId ? '1' : '0', onClick: () => setArticleId(a.id) },
        React.createElement(Icon, { name: 'pen', size: 14 }), React.createElement('span', null, a.title || '未命名')),
      ),
    ),
    article ? React.createElement(Editor, { article, key: article.id }) : React.createElement(Empty, { title: '选择或新建稿件', hint: '在左侧选择稿件，或输入标题新建。' }),
  )
}

function Editor({ article }) {
  const { state, run, refresh, setProposal, setAiPanelOpen } = useWorkbench()
  const [content, setContent] = React.useState(article.content || '')
  const [title, setTitle] = React.useState(article.title || '')
  const [saved, setSaved] = React.useState(true)
  const [traceOpen, setTraceOpen] = React.useState(false)
  const topic = (state?.topics || []).find((t) => t.id === article.topicId) || null
  const sourceContext = topic
    ? (topic.inspirationIds || []).map((id) => (state?.inspirations || []).find((i) => i.id === id)).filter(Boolean).map((i) => ({ inspirationId: i.id, title: i.title, sourceQuote: i.sourceQuote || null, sourceReflections: i.sourceReflections || [], myThoughts: i.myThoughts || '' }))
    : []
  const [versionOpen, setVersionOpen] = React.useState(false)
  const [rewrite, setRewrite] = React.useState(null)
  const textareaRef = React.useRef(null)
  const saveTimer = React.useRef(null)

  React.useEffect(() => { setContent(article.content || ''); setTitle(article.title || '') }, [article.id])

  // 自动保存（去抖）
  const autosave = (nextTitle, nextContent) => {
    setSaved(false)
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(async () => {
      await run(() => api.update('articles', article.id, { title: nextTitle, content: nextContent }))
      setSaved(true)
    }, 800)
  }

  const onTitle = (v) => { setTitle(v); autosave(v, content) }
  const onContent = (v) => { setContent(v); autosave(title, v) }

  const genOutline = async () => {
    const res = await run(() => api.aiOutline(article.id, article.topicId))
    if (res.ok && res.res.items) { const sc = (res.res.run && res.res.run.context && res.res.run.context.sourceContext) || res.res.sourceContext || []; setProposal({ runId: res.res.run.id, operation: 'createOutline', items: res.res.items, engine: res.res.engine, sourceContext: sc }); setAiPanelOpen(true) }
  }
  const genDraft = async () => {
    const res = await run(() => api.aiDraft(article.id))
    if (res.ok && res.res.run) { const sc = (res.res.run && res.res.run.context && res.res.run.context.sourceContext) || []; setProposal({ runId: res.res.run.id, operation: 'generateDraft', items: [{ content: res.res.content }], engine: res.res.engine, sourceContext: sc }); setAiPanelOpen(true) }
  }

  const startRewrite = (instruction) => {
    const ta = textareaRef.current
    const sel = ta ? ta.value.slice(ta.selectionStart, ta.selectionEnd) : ''
    if (!sel) { alert('请先在正文中选中要改写的文字'); return }
    api.aiRewrite(article.id, sel, instruction, content).then((r) => setRewrite({ selection: sel, instruction, result: r.result, engine: r.engine, articleId: article.id }))
  }

  const acceptRewrite = async () => {
    const before = content
    const after = before.replace(rewrite.selection, rewrite.result)
    await run(() => api.update('articles', article.id, { content: after }))
    setContent(after)
    setRewrite(null)
    refresh()
  }

  const doExport = async (fmt) => {
    if (!confirm('导出前请检查：正文中是否包含个人感悟、日记等私人内容？确认后继续导出。')) return
    const r = await api.exportArticle(article.id)
    const blob = new Blob([fmt === 'md' ? r.markdown : r.html], { type: 'text/' + (fmt === 'md' ? 'markdown' : 'html') })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${title || '稿件'}.${fmt === 'md' ? 'md' : 'html'}`; a.click()
  }

  const words = (content.match(/[\u4e00-\u9fa5]/g) || []).length + (content.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length
  const outline = article.outline || []

  return React.createElement('div', { className: 'pwb-card', style: { flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 } },
    React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between', borderBottom: '1px solid var(--pwb-border)', paddingBottom: 8, marginBottom: 8 } },
      React.createElement(Input, { value: title, onChange: (e) => onTitle(e.target.value), style: { border: 'none', fontWeight: 600, fontSize: 17, flex: 1, boxShadow: 'none' } }),
      React.createElement('div', { className: 'pwb-row', style: { gap: 4 } },
        React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, saved ? '已保存' : '保存中…'),
        article.topicId ? React.createElement(Button, { size: 'sm', variant: traceOpen ? 'primary' : 'ghost', icon: 'link', onClick: () => setTraceOpen((v) => !v), 'data-pwb': 'article-trace-toggle' }, '来源追溯') : null,
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'spark', onClick: genOutline }, '大纲'),
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'spark', onClick: genDraft }, '初稿'),
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'clock', onClick: () => setVersionOpen(true) }, '版本'),
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'download', onClick: () => doExport('md') }, '导出'),
      ),
    ),
    traceOpen && article.topicId ? React.createElement('div', { className: 'pwb-q-tracewrap', 'data-pwb': 'article-source-trace', style: { padding: '8px 10px', borderBottom: '1px solid var(--pwb-border)' } },
      React.createElement(SourceTrace, { sourceContext }),
      sourceContext.length ? null : React.createElement('div', { className: 'pwb-q-tiny' }, '这个选题还没有关联来源灵感。'),
    ) : null,
    React.createElement('div', { className: 'pwb-editor', style: { flex: 1, minHeight: 0 } },
      outline.length ? React.createElement('div', { className: 'pwb-editor-outline' },
        React.createElement('div', { className: 'pwb-h3' }, '大纲'),
        outline.map((o, i) => React.createElement('div', { key: i, style: { paddingLeft: (o.level - 1) * 12, fontSize: 13, padding: '3px 0', color: 'var(--pwb-muted)' } }, o.text)),
      ) : null,
      React.createElement('textarea', { ref: textareaRef, value: content, onChange: (e) => onContent(e.target.value), placeholder: '开始写作…（Markdown）' }),
    ),
    React.createElement('div', { className: 'pwb-row', style: { gap: 8, borderTop: '1px solid var(--pwb-border)', paddingTop: 8 } },
      React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `${words} 字 · 约 ${Math.max(1, Math.round(words / 400))} 分钟阅读`),
      React.createElement('span', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, '导出/发布前请检查正文中的私人内容'),
      React.createElement('div', { style: { flex: 1 } }),
      ['润色', '扩写', '精简', '重写', '举例'].map((op) => React.createElement(Button, { key: op, size: 'sm', variant: 'ghost', onClick: () => startRewrite(op) }, op)),
    ),
    versionOpen ? React.createElement(VersionModal, { article, onClose: () => setVersionOpen(false), onRestore: async (vid) => { await run(() => api.restoreVersion(article.id, vid), { successMsg: '已恢复' }); setContent(article.content); setVersionOpen(false); refresh() }, onSave: async (name) => { await run(() => api.version(article.id, { name, content })); setVersionOpen(false) } }) : null,
    rewrite ? React.createElement(RewriteModal, { rewrite, onClose: () => setRewrite(null), onAccept: acceptRewrite, onRetry: () => startRewrite(rewrite.instruction) }) : null,
  )
}

function VersionModal({ article, onClose, onRestore, onSave }) {
  const [name, setName] = React.useState('')
  return React.createElement(Modal, { title: '版本历史', onClose, footer: [
    React.createElement(Input, { key: 'n', value: name, placeholder: '新版本名', onChange: (e) => setName(e.target.value), style: { flex: 1 } }),
    React.createElement(Button, { key: 's', variant: 'primary', size: 'sm', onClick: () => onSave(name || `版本 ${article.versions.length + 1}`) }, '保存当前为版本'),
  ] },
    (article.versions || []).slice().reverse().map((v) => React.createElement('div', { key: v.id, className: 'pwb-item', style: { alignItems: 'center' } },
      React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { className: 'title' }, v.name), React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, (v.createdAt || '').slice(0, 16))),
      React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'back', onClick: () => onRestore(v.id) }, '恢复'),
    )),
  )
}

function RewriteModal({ rewrite, onClose, onAccept, onRetry }) {
  return React.createElement(Modal, { title: '改写对比', onClose, width: 620, footer: [
    React.createElement(Button, { key: 'r', variant: 'ghost', icon: 'spark', onClick: onRetry }, '重新生成'),
    React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '拒绝'),
    React.createElement(Button, { key: 'a', variant: 'primary', icon: 'check', onClick: onAccept }, '接受'),
  ] },
    React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)', marginBottom: 8 } }, `指令：${rewrite.instruction} · 引擎：${rewrite.engine === 'model' ? '模型' : '离线'}`),
    React.createElement(Field, { label: '原文' }, React.createElement('div', { style: { background: 'var(--pwb-hover)', borderRadius: 8, padding: 10, fontSize: 14, whiteSpace: 'pre-wrap' } }, rewrite.selection)),
    React.createElement(Field, { label: '改写后' }, React.createElement('div', { style: { background: 'color-mix(in srgb,var(--pwb-primary) 8%,transparent)', borderRadius: 8, padding: 10, fontSize: 14, whiteSpace: 'pre-wrap' } }, rewrite.result)),
  )
}
