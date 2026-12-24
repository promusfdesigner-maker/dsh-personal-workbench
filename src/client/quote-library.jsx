// 每日一言资料库（每日一言 / 我的感悟）与设置区块
import React from 'react'
import { useWorkbench } from './store.jsx'
import { Icon, Button, Checkbox, Tag, Modal, Input, Textarea, Select, Field, Empty } from './components.jsx'
import { api } from './api.js'
import {
  TOPIC_LABEL, TOPIC_KEYS, quoteSignature, signatureDisplay, quoteTypeLabel, quoteIdOf,
  copyTextOfQuote, writeClipboard, fmtDateTime, fmtDay, fmtTime,
  QuoteDrawer, ReflectionEditorModal, ConvertModal,
  focusInspiration, goSettingsDaily, goQuotesLibrary,
} from './quotes.jsx'

const h = React.createElement

function CheckLine({ checked, onChange, children, ...rest }) {
  return h('label', {
    className: 'pwb-q-checkrow',
    onClick: (e) => { if (e.target.closest && e.target.closest('.pwb-check')) return; onChange(!checked) },
    ...rest,
  }, h(Checkbox, { checked: !!checked, onChange: () => onChange(!checked) }), h('span', { className: 'pwb-q-checktext' }, children))
}

function errorText(e) { return (e && e.message) || '操作失败' }

// ---------------------------------------------------------------------------
// 每日一言资料库
// ---------------------------------------------------------------------------

const QUOTE_SUBS = [['today', '今日'], ['favorite', '收藏'], ['custom', '我的语录'], ['history', '历史'], ['all', '全部']]

export function QuotesLibrary({ navigate }) {
  const { state, pushToast, refresh } = useWorkbench()
  const [sub, setSub] = React.useState('today')
  const [q, setQ] = React.useState('')
  const [author, setAuthor] = React.useState('')
  const [topic, setTopic] = React.useState('')
  const [date, setDate] = React.useState('')
  const [favFilter, setFavFilter] = React.useState('')
  const [hasRef, setHasRef] = React.useState('')
  const [converted, setConverted] = React.useState('')
  const [engine, setEngine] = React.useState('')
  const [sort, setSort] = React.useState('')
  const [data, setData] = React.useState(null)
  const [today, setToday] = React.useState(null)
  const [meta, setMeta] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [err, setErr] = React.useState('')
  const [reloadKey, setReloadKey] = React.useState(0)
  const [drawer, setDrawer] = React.useState(null)
  const [form, setForm] = React.useState(null)
  const [importOpen, setImportOpen] = React.useState(false)
  const [delQuote, setDelQuote] = React.useState(null)
  const [convert, setConvert] = React.useState(null)

  const bump = React.useCallback(() => setReloadKey((k) => k + 1), [])

  React.useEffect(() => {
    let add = false
    try { add = localStorage.getItem('pwb.quotesAdd') === '1'; if (add) localStorage.removeItem('pwb.quotesAdd') } catch { /* ignore */ }
    if (add) { setForm({}); setSub('custom') }
  }, [])

  React.useEffect(() => {
    let cancelled = false
    api.quotesLibrary({}).then((r) => { if (!cancelled) setMeta(r) }).catch(() => {})
    return () => { cancelled = true }
  }, [reloadKey])

  React.useEffect(() => {
    let cancelled = false
    const delay = (sub === 'today' || sub === 'history') ? 0 : (q ? 260 : 0)
    const t = setTimeout(async () => {
      setLoading(true); setErr('')
      try {
        if (sub === 'today') {
          const r = await api.quotesToday()
          if (!cancelled) { setToday(r); setData(null) }
        } else if (sub === 'history') {
          const r = await api.quotesHistory({ q: q.trim() || undefined, date: date || undefined, engine: engine || undefined })
          if (!cancelled) setData(r)
        } else {
          const query = {}
          if (sub === 'favorite') query.scope = 'favorite'
          if (sub === 'custom') query.custom = '1'
          if (q.trim()) query.q = q.trim()
          if (author.trim()) query.author = author.trim()
          if (topic) query.topic = topic
          if (date) query.date = date
          if (favFilter === '1' && sub !== 'favorite') query.favorite = '1'
          if (hasRef) query.hasReflection = hasRef
          if (converted) query.converted = converted
          if (sort) query.sort = sort
          const r = await api.quotesLibrary(query)
          if (sub !== 'favorite' && favFilter === '0') r.items = (r.items || []).filter((x) => !x.favorite)
          if (!cancelled) setData(r)
        }
      } catch (e) {
        if (!cancelled) setErr(errorText(e))
      }
      if (!cancelled) setLoading(false)
    }, delay)
    return () => { cancelled = true; clearTimeout(t) }
  }, [sub, q, author, topic, date, favFilter, hasRef, converted, engine, sort, reloadKey])

  const overview = meta && meta.overview
  const stats = meta && meta.stats
  const noCandidates = overview && overview.hasCandidates === false

  const switchSub = (k) => {
    setSub(k); setErr('')
    if (k === 'history') { setFavFilter(''); setHasRef(''); setConverted(''); setAuthor(''); setTopic(''); setSort('') }
    else { setEngine(''); if (k !== 'all') { setFavFilter('') } setHasRef(''); setConverted(''); setAuthor(''); setTopic(''); setDate(''); setSort('') }
    setQ('')
  }

  const clearFilters = () => {
    setQ(''); setAuthor(''); setTopic(''); setDate(''); setFavFilter(''); setHasRef(''); setConverted(''); setEngine(''); setSort('')
  }

  const toggleFavItem = async (x) => {
    try {
      const r = await api.quoteFavorite(x.id, !x.favorite)
      pushToast(r.favorite ? '已收藏' : '已取消收藏', 'success')
      await refresh(true)
      bump()
    } catch (e) { pushToast(errorText(e), 'error') }
  }

  const copyItem = async (x) => {
    const ok = await writeClipboard(copyTextOfQuote(x, 'full'))
    pushToast(ok ? '已复制（正文 + 作者 + 作品）' : '复制失败，请打开详情手动复制', ok ? 'success' : 'error')
  }

  const openDetail = (qid, snap, extra) => setDrawer({ quoteId: qid, quote: snap || null, ...(extra || {}) })

  const doExport = async () => {
    try {
      const r = await api.quotesExport()
      const blob = new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `personal-workbench-quotes-${fmtDay(new Date().toISOString())}.json`
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => { try { URL.revokeObjectURL(url) } catch { /* ignore */ } }, 1500)
      pushToast('已导出语录 JSON（不含私人感悟）', 'success')
    } catch (e) { pushToast(errorText(e), 'error') }
  }

  const doDeleteQuote = async () => {
    const x = delQuote
    setDelQuote(null)
    if (!x) return
    try {
      const r = await api.quoteDelete(x.id)
      pushToast(r.message || '已删除', 'success')
      await refresh(true); bump()
    } catch (e) { pushToast(errorText(e), 'error') }
  }

  const doNext = async () => {
    try {
      const r = await api.quotesNext({})
      setToday(r)
      pushToast('已换一句', 'success')
      bump()
    } catch (e) { pushToast(errorText(e), 'error') }
  }

  const listFilters = h('div', { className: 'pwb-q-filters' },
    h('input', { value: q, onChange: (e) => setQ(e.target.value), placeholder: '关键词：正文 / 作者 / 作品…', 'aria-label': '关键词搜索', style: { width: 200 } }),
    sub === 'history'
      ? h(React.Fragment, null,
          h('input', { type: 'date', value: date, onChange: (e) => setDate(e.target.value), 'aria-label': '展示日期' }),
          h(Select, { value: engine, onChange: (e) => setEngine(e.target.value), 'aria-label': '引擎', options: [{ value: '', label: '全部来源' }, { value: 'local', label: '本地语录' }, { value: 'ai', label: 'AI 寄语' }] }),
        )
      : h(React.Fragment, null,
          h('input', { value: author, onChange: (e) => setAuthor(e.target.value), placeholder: '作者', 'aria-label': '作者筛选', style: { width: 110 } }),
          h(Select, { value: topic, onChange: (e) => setTopic(e.target.value), 'aria-label': '主题筛选', options: [{ value: '', label: '全部主题' }, ...TOPIC_KEYS.map((k) => ({ value: k, label: TOPIC_LABEL[k] }))] }),
          h('input', { type: 'date', value: date, onChange: (e) => setDate(e.target.value), 'aria-label': '展示日期' }),
          sub === 'all' ? h(Select, { value: favFilter, onChange: (e) => setFavFilter(e.target.value), 'aria-label': '收藏筛选', options: [{ value: '', label: '收藏：全部' }, { value: '1', label: '已收藏' }, { value: '0', label: '未收藏' }] }) : null,
          h(Select, { value: hasRef, onChange: (e) => setHasRef(e.target.value), 'aria-label': '感悟筛选', options: [{ value: '', label: '感悟：全部' }, { value: '1', label: '有感悟' }, { value: '0', label: '无感悟' }] }),
          h(Select, { value: converted, onChange: (e) => setConverted(e.target.value), 'aria-label': '转入灵感筛选', options: [{ value: '', label: '灵感：全部' }, { value: '1', label: '已转灵感' }, { value: '0', label: '未转灵感' }] }),
          h(Select, { value: sort, onChange: (e) => setSort(e.target.value), 'aria-label': '排序', options: [{ value: '', label: '默认排序' }, { value: 'recent', label: '最近添加' }, { value: 'author', label: '按作者' }, { value: 'favorite', label: '按收藏时间' }] }),
        ),
    h(Button, { size: 'sm', variant: 'ghost', onClick: clearFilters }, '清空筛选'),
  )

  const todayQuote = today && today.quote
  const todayId = quoteIdOf(todayQuote)

  return h('div', { className: 'pwb-q-library', 'data-pwb': 'quotes-library' },
    h('div', { className: 'pwb-q-subtabs', role: 'tablist', 'aria-label': '每日一言视图' },
      QUOTE_SUBS.map(([k, l]) => h(Button, {
        key: k, size: 'sm', variant: sub === k ? 'primary' : 'ghost', role: 'tab', 'aria-selected': sub === k ? 'true' : 'false',
        'data-pwb': 'quotes-sub-' + k, onClick: () => switchSub(k),
      }, l)),
      h('div', { style: { flex: 1 } }),
      h(Button, { size: 'sm', icon: 'plus', 'data-pwb': 'quotes-add', onClick: () => setForm({}) }, '新增语录'),
      h(Button, { size: 'sm', icon: 'upload', 'data-pwb': 'quotes-import', onClick: () => setImportOpen(true) }, '导入'),
      h(Button, { size: 'sm', icon: 'download', 'data-pwb': 'quotes-export', onClick: doExport }, '导出'),
    ),
    stats ? h('div', { className: 'pwb-q-statsline' },
      h('span', null, `共 ${stats.builtin} 条内置 · ${stats.custom} 条个人 · ${stats.favorites} 条收藏 · ${stats.history} 条展示记录`),
      overview ? h('span', { className: 'pwb-q-tiny' }, `当前每日轮换候选 ${stats.eligible} 条`) : null,
    ) : null,
    noCandidates ? h('div', { className: 'pwb-q-banner pwb-q-nocand', 'data-pwb': 'quotes-nocandidates' },
      h('span', null, '当前偏好下没有可参与每日轮换的语录。不会自动放宽筛选。'),
      h(Button, { size: 'sm', icon: 'settings', 'data-pwb': 'quotes-adjust', onClick: () => goSettingsDaily(navigate) }, '调整偏好'),
      h(Button, { size: 'sm', icon: 'plus', 'data-pwb': 'quotes-add-empty', onClick: () => setForm({}) }, '添加语录'),
    ) : null,

    sub === 'today' ? h(TodayQuotePanel, {
      today, loading, onOpen: openDetail, onWrite: (id) => setDrawer({ quoteId: id, quote: todayQuote, startWriting: true }),
      onConvert: () => setConvert({ quoteId: todayId, quote: todayQuote, reflectionIds: [] }),
      onNext: doNext, navigate, onRefresh: bump, pushToast,
    }) : h(React.Fragment, null,
      h('div', { className: 'pwb-q-filterbar' }, listFilters),
      err ? h('div', { className: 'pwb-form-error' }, err) : null,
      loading && !data ? h('div', { className: 'pwb-q-loading' }, '加载中…') : null,
      data && sub === 'history' ? h(HistoryList, { data, onOpen: openDetail, onWrite: (it) => setDrawer({ quoteId: it.quoteId, quote: it.quote, startWriting: true }), onToggleFav: toggleFavItem, onCopy: copyItem, pushToast }) : null,
      data && sub !== 'history' ? h(LibraryList, {
        data, sub, onOpen: openDetail, onWrite: (x) => setDrawer({ quoteId: x.id, quote: x, startWriting: true }),
        onFav: toggleFavItem, onCopy: copyItem, onEdit: (x) => setForm({ quote: x }), onDelete: (x) => setDelQuote(x),
        onAdd: () => setForm({}), onAdjust: () => goSettingsDaily(navigate),
      }) : null,
    ),

    drawer ? h(QuoteDrawer, {
      key: (drawer.quoteId || 'snap') + ':' + (drawer.startWriting ? 'w' : 'v'),
      quoteId: drawer.quoteId, quoteSnapshot: drawer.quote, startWriting: !!drawer.startWriting, showPrior: !!drawer.showPrior,
      navigate, onClose: () => setDrawer(null), onQuoteChanged: bump,
    }) : null,
    form ? h(QuoteFormModal, { quote: form.quote || null, onClose: () => setForm(null), onDone: () => { setForm(null); bump(); refresh(true) } }) : null,
    importOpen ? h(ImportQuotesModal, { onClose: () => setImportOpen(false), onDone: () => { setImportOpen(false); bump(); refresh(true) } }) : null,
    delQuote ? h(Modal, {
      title: '删除这条个人语录？', onClose: () => setDelQuote(null), width: 460,
      footer: [
        h(Button, { key: 'c', variant: 'ghost', onClick: () => setDelQuote(null) }, '取消'),
        h(Button, { key: 'd', variant: 'danger', icon: 'trash', 'data-pwb': 'quote-delete-confirm', onClick: doDeleteQuote }, '确认删除'),
      ],
    }, h('div', null,
      h('div', { className: 'pwb-q-priortext' }, delQuote.text),
      h('div', { className: 'pwb-q-tiny', style: { marginTop: 8 } }, '个人语录会移入回收站；已写的感悟、收藏与已转入的灵感副本仍会保留。'),
    )) : null,
    convert ? h(ConvertModal, {
      quoteId: convert.quoteId, quote: convert.quote, reflectionIds: convert.reflectionIds || [],
      onClose: () => setConvert(null), onConverted: () => { bump(); refresh(true) }, navigate,
    }) : null,
  )
}

function TodayQuotePanel({ today, loading, onOpen, onWrite, onConvert, onNext, navigate, onRefresh, pushToast }) {
  const { refresh } = useWorkbench()
  if (loading && !today) return h('div', { className: 'pwb-q-loading' }, '加载中…')
  if (!today) return null
  if (today.enabled === false) {
    return h('div', { className: 'pwb-q-empty' },
      h('div', { className: 'pwb-q-emptybig' }, '每日一言当前已关闭'),
      h('div', { className: 'pwb-q-tiny' }, '可在设置中重新开启；关闭期间记录全部保留。'),
      h('div', { className: 'pwb-row', style: { justifyContent: 'center', gap: 8, marginTop: 10 } },
        h(Button, { variant: 'primary', icon: 'settings', onClick: () => goSettingsDaily(navigate) }, '去设置开启'),
      ),
    )
  }
  const quote = today.quote
  if (!quote) {
    return h('div', { className: 'pwb-q-empty' },
      h('div', { className: 'pwb-q-emptybig' }, '当前偏好下没有可展示的语录'),
      h('div', { className: 'pwb-q-tiny' }, '不会自动放宽筛选；调整偏好或添加个人语录后再来。'),
      h('div', { className: 'pwb-row', style: { justifyContent: 'center', gap: 8, marginTop: 10 } },
        h(Button, { variant: 'primary', icon: 'settings', onClick: () => goSettingsDaily(navigate) }, '调整偏好'),
        h(Button, { icon: 'plus', onClick: () => goQuotesLibrary(navigate, 'add') }, '添加语录'),
      ),
    )
  }
  const id = quoteIdOf(quote)
  const sig = quoteSignature(quote)
  const aiText = today.engine === 'ai' && today.aiLetter && today.aiLetter.text ? today.aiLetter.text : ''
  const toggleFav = async () => {
    try { const r = await api.quoteFavorite(id, !(today.quoteDetail && today.quoteDetail.favorite)); pushToast(r.favorite ? '已收藏' : '已取消收藏', 'success'); await refresh(true); onRefresh() } catch (e) { pushToast(errorText(e), 'error') }
  }
  const copy = async () => { const ok = await writeClipboard(copyTextOfQuote(quote, 'full')); pushToast(ok ? '已复制（正文 + 作者 + 作品）' : '复制失败，请打开详情手动复制', ok ? 'success' : 'error') }
  return h('div', { className: 'pwb-q-todaypanel' },
    h('div', { className: 'pwb-q-todaycard', 'data-pwb': 'today-quote-card' },
      h('div', { className: 'pwb-q-row', style: { gap: 6 } },
        h(Tag, { tone: 'green' }, '今日语录'),
        h('span', { className: 'pwb-q-tiny' }, today.date + (today.manual ? ' · 手动切换' : '')),
        h('span', { className: 'pwb-q-tiny', style: { marginLeft: 'auto' } }, today.round ? `本轮 ${today.round.cursor}/${today.round.total}` : ''),
      ),
      h('button', { type: 'button', className: 'pwb-q-todayquote', onClick: () => onOpen(id, quote), 'data-pwb': 'today-quote-text' }, '“' + quote.text + '”'),
      sig ? h('div', { className: 'pwb-q-detail-sig' }, '—— ' + sig) : null,
      h('div', { className: 'pwb-q-tags' },
        h(Tag, { tone: quote.type === 'custom' ? 'blue' : 'green' }, quoteTypeLabel(quote)),
        (quote.topics || []).map((t) => h(Tag, { key: t, tone: 'purple' }, TOPIC_LABEL[t] || t)),
      ),
      aiText ? h('div', { className: 'pwb-q-todayai' },
        h('div', { className: 'pwb-q-st-label' }, h(Icon, { name: 'spark', size: 12 }), ' AI 寄语'),
        h('div', { className: 'pwb-q-priortext' }, aiText),
      ) : null,
      h('div', { className: 'pwb-q-row', style: { gap: 6, marginTop: 10 } },
        h(Button, { variant: 'primary', icon: 'pen', onClick: () => onWrite(id) }, '写感悟'),
        h(Button, { icon: 'spark', onClick: onConvert }, '转为灵感'),
        h(Button, { icon: 'heart', onClick: toggleFav }, today.quoteDetail && today.quoteDetail.favorite ? '已收藏' : '收藏'),
        h(Button, { icon: 'copy', onClick: copy }, '复制'),
        h('div', { style: { flex: 1 } }),
        h(Button, { size: 'sm', icon: 'refresh', onClick: onNext }, '换一句'),
      ),
    ),
    h('div', { className: 'pwb-q-tiny', style: { marginTop: 8 } }, '手动换句只从本地库切换，不触发模型；历史中可找回看过的语句。'),
  )
}

function LibraryList({ data, sub, onOpen, onWrite, onFav, onCopy, onEdit, onDelete, onAdd, onAdjust }) {
  const items = data.items || []
  if (!items.length) {
    return h('div', { className: 'pwb-q-empty' },
      h('div', { className: 'pwb-q-emptybig' }, sub === 'favorite' ? '还没有收藏的语录' : sub === 'custom' ? '还没有个人语录' : '没有符合条件的语录'),
      h('div', { className: 'pwb-q-tiny' }, '可以换个筛选条件，或添加一条自己的语录（阅读摘抄、座右铭、写给未来自己的话）。'),
      h('div', { className: 'pwb-row', style: { justifyContent: 'center', gap: 8, marginTop: 10 } },
        h(Button, { variant: 'primary', icon: 'plus', onClick: onAdd }, '添加语录'),
        h(Button, { icon: 'settings', onClick: onAdjust }, '调整偏好'),
      ),
    )
  }
  return h('div', { className: 'pwb-q-list' },
    h('div', { className: 'pwb-q-tiny', style: { marginBottom: 6 } }, `共 ${data.total != null ? data.total : items.length} 条`),
    items.map((x) => h(QuoteLibraryCard, { key: x.id, item: x, sub, onOpen, onWrite, onFav, onCopy, onEdit, onDelete })),
  )
}

function QuoteLibraryCard({ item: x, sub, onOpen, onWrite, onFav, onCopy, onEdit, onDelete }) {
  const sig = quoteSignature(x)
  return h('div', { className: 'pwb-q-item', 'data-pwb': 'quote-item', 'data-type': x.type || 'classic' },
    h('div', { className: 'pwb-q-item-main' },
      h('button', { type: 'button', className: 'pwb-q-itemtext', onClick: () => onOpen(x.id, x) }, '“' + x.text + '”'),
      h('div', { className: 'pwb-q-itemmeta' },
        sig ? h('span', { className: 'pwb-q-sig' }, '—— ' + sig) : null,
        h(Tag, { tone: x.type === 'custom' ? 'blue' : 'green' }, x.type === 'custom' ? '个人语录' : '公版典籍'),
        (x.topics || []).slice(0, 4).map((t) => h(Tag, { key: t, tone: 'purple' }, TOPIC_LABEL[t] || t)),
        x.enabled === false ? h(Tag, { tone: 'gray' }, '不参与轮换') : null,
        x.hidden ? h(Tag, { tone: 'gray' }, '已隐藏') : null,
        x.sourceUrl ? h('a', { href: x.sourceUrl, target: '_blank', rel: 'noreferrer noopener', className: 'pwb-q-srclink' }, '来源 ↗') : null,
      ),
      h('div', { className: 'pwb-q-itemmeta' },
        h('span', { className: 'pwb-q-tiny' }, `感悟 ${x.reflectionCount || 0} · 灵感 ${(x.inspirationIds || []).length} · 展示 ${x.shownCount || 0} 次`),
        x.lastShownAt ? h('span', { className: 'pwb-q-tiny' }, '最近展示 ' + fmtDay(x.lastShownAt)) : null,
      ),
    ),
    h('div', { className: 'pwb-q-itemactions' },
      h(Button, { size: 'sm', variant: 'ghost', icon: 'heart', 'aria-label': x.favorite ? '取消收藏' : '收藏', title: x.favorite ? '取消收藏' : '收藏', 'data-pwb': 'quote-fav', onClick: () => onFav(x), style: x.favorite ? { color: 'var(--pwb-danger)' } : undefined }, x.favorite ? '已收藏' : '收藏'),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'pen', 'data-pwb': 'quote-write', onClick: () => onWrite(x) }, '写感悟'),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'copy', 'data-pwb': 'quote-copy', onClick: () => onCopy(x) }, '复制'),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'eye', 'data-pwb': 'quote-detail', onClick: () => onOpen(x.id, x) }, '详情'),
      x.type === 'custom' ? h(Button, { size: 'sm', variant: 'ghost', icon: 'settings', 'data-pwb': 'quote-edit', onClick: () => onEdit(x) }, '编辑') : null,
      x.type === 'custom' ? h(Button, { size: 'sm', variant: 'ghost', icon: 'trash', 'data-pwb': 'quote-delete', onClick: () => onDelete(x) }, '删除') : null,
    ),
  )
}

function HistoryList({ data, onOpen, onWrite, onToggleFav, onCopy, pushToast }) {
  const items = data.items || []
  if (!items.length) {
    return h('div', { className: 'pwb-q-empty' },
      h('div', { className: 'pwb-q-emptybig' }, '还没有展示记录'),
      h('div', { className: 'pwb-q-tiny' }, '每天打开「今天」看到的句子（含 AI 寄语）会记录在这里，包括看过但没收藏的。'),
    )
  }
  return h('div', { className: 'pwb-q-list' },
    h('div', { className: 'pwb-q-tiny', style: { marginBottom: 6 } }, `共 ${data.total != null ? data.total : items.length} 条展示记录（最多显示最近 300 条）`),
    items.map((it, idx) => {
      const q = it.quote || {}
      const sig = quoteSignature(q)
      const qid = it.quoteId || quoteIdOf(q)
      return h('div', { key: (it.id || qid || idx) + ':' + idx, className: 'pwb-q-item', 'data-pwb': 'history-item' },
        h('div', { className: 'pwb-q-item-main' },
          h('div', { className: 'pwb-q-itemmeta' },
            h('span', { className: 'pwb-q-tiny' }, (it.date || '') + ' ' + (fmtTime(it.shownAt) || '')),
            h(Tag, { tone: it.engine === 'ai' ? 'purple' : 'gray' }, it.engine === 'ai' ? 'AI 寄语' : '本地语录'),
            it.manual ? h(Tag, { tone: 'apricot' }, '手动换句') : null,
            !it.exists ? h(Tag, { tone: 'gray' }, '原句已删除，仅快照') : null,
          ),
          h('button', { type: 'button', className: 'pwb-q-itemtext', onClick: () => onOpen(qid, q, { showPrior: true }) }, '“' + (q.text || '（无正文）') + '”'),
          sig ? h('div', { className: 'pwb-q-itemmeta' }, h('span', { className: 'pwb-q-sig' }, '—— ' + sig)) : null,
          it.aiText ? h('div', { className: 'pwb-q-todayai' },
            h('div', { className: 'pwb-q-st-label' }, h(Icon, { name: 'spark', size: 12 }), ' AI 寄语'),
            h('div', { className: 'pwb-q-priortext' }, it.aiText),
          ) : null,
        ),
        h('div', { className: 'pwb-q-itemactions' },
          it.exists ? h(Button, { size: 'sm', variant: 'ghost', icon: 'heart', 'data-pwb': 'history-fav', onClick: () => onToggleFav({ id: qid, favorite: it.favorite }), style: it.favorite ? { color: 'var(--pwb-danger)' } : undefined }, it.favorite ? '已收藏' : '收藏') : null,
          h(Button, { size: 'sm', variant: 'ghost', icon: 'eye', 'data-pwb': 'history-detail', onClick: () => onOpen(qid, q, { showPrior: true }) }, '查看'),
          h(Button, { size: 'sm', variant: 'ghost', icon: 'pen', onClick: () => onWrite(it) }, '写感悟'),
          h(Button, { size: 'sm', variant: 'ghost', icon: 'copy', onClick: () => onCopy(q) }, '复制'),
        ),
      )
    }),
  )
}

// ---------------------------------------------------------------------------
// 新增 / 编辑个人语录
// ---------------------------------------------------------------------------

export function QuoteFormModal({ quote, onClose, onDone }) {
  const { pushToast } = useWorkbench()
  const isEdit = !!(quote && quote.id)
  const [f, setF] = React.useState(() => ({
    text: (quote && quote.text) || '', author: (quote && quote.author) || '', work: (quote && quote.work) || '',
    topics: (quote && quote.topics) || [], sourceUrl: (quote && quote.sourceUrl) || '', enabled: !quote || quote.enabled !== false,
  }))
  const [busy, setBusy] = React.useState(false)
  const [err, setErr] = React.useState('')
  const toggleTopic = (k) => setF((x) => ({ ...x, topics: x.topics.includes(k) ? x.topics.filter((t) => t !== k) : [...x.topics, k] }))
  const submit = async () => {
    if (!f.text.trim()) { setErr('语录正文不能为空'); return }
    setBusy(true); setErr('')
    try {
      const body = { text: f.text.trim(), author: f.author.trim(), work: f.work.trim(), topics: f.topics, sourceUrl: f.sourceUrl.trim() || null, enabled: f.enabled }
      if (isEdit) await api.quoteUpdate(quote.id, body)
      else await api.quoteCreate(body)
      pushToast(isEdit ? '个人语录已更新' : '已添加个人语录', 'success')
      onDone?.()
    } catch (e) { setErr(errorText(e)) }
    setBusy(false)
  }
  return h(Modal, {
    title: isEdit ? '编辑个人语录' : '新增个人语录', onClose, width: 600,
    footer: [
      h(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      h(Button, { key: 'o', variant: 'primary', icon: 'check', 'data-pwb': 'quote-form-submit', onClick: submit, disabled: busy || !f.text.trim() }, busy ? '保存中…' : '保存'),
    ],
  },
    err ? h('div', { className: 'pwb-form-error' }, err) : null,
    h(Field, { label: '正文（必填）' }, h(Textarea, { rows: 3, value: f.text, onChange: (e) => setF({ ...f, text: e.target.value }), placeholder: '例如：阅读摘抄、座右铭、写给未来自己的话…', autoFocus: true, 'data-pwb': 'quote-form-text' })),
    h('div', { className: 'pwb-field-row' },
      h(Field, { label: '作者（选填）' }, h(Input, { value: f.author, onChange: (e) => setF({ ...f, author: e.target.value }), placeholder: '作者' })),
      h(Field, { label: '作品 / 出处（选填）' }, h(Input, { value: f.work, onChange: (e) => setF({ ...f, work: e.target.value }), placeholder: '作品、书名或来源' })),
    ),
    h(Field, { label: '来源链接（选填）' }, h(Input, { value: f.sourceUrl, onChange: (e) => setF({ ...f, sourceUrl: e.target.value }), placeholder: 'https://…' })),
    h('div', { className: 'pwb-field' },
      h('label', null, '主题（选填，可多选）'),
      h('div', { className: 'pwb-q-topicpick' }, TOPIC_KEYS.map((k) => h('button', {
        key: k, type: 'button', className: 'pwb-q-topicchip', 'data-on': f.topics.includes(k) ? '1' : '0', 'aria-pressed': f.topics.includes(k) ? 'true' : 'false',
        onClick: () => toggleTopic(k),
      }, TOPIC_LABEL[k]))),
    ),
    h('label', { className: 'pwb-q-checkrow', style: { marginTop: 4 } },
      h(Checkbox, { checked: f.enabled, onChange: (v) => setF({ ...f, enabled: v }) }),
      h('span', { className: 'pwb-q-checktext' }, '参与每日轮换（关闭后只在语录库里可见，不会被抽到）'),
    ),
    h('div', { className: 'pwb-q-tiny', style: { marginTop: 8 } }, '个人语录仅保存在本地工作台；不会上传，也不会进入导出中的私人感悟（导出只含语录与收藏）。'),
  )
}

// ---------------------------------------------------------------------------
// 导入语录：先预览（新增/重复/冲突/无效），确认后才写入
// ---------------------------------------------------------------------------

export function ImportQuotesModal({ onClose, onDone }) {
  const { pushToast } = useWorkbench()
  const [text, setText] = React.useState('')
  const [preview, setPreview] = React.useState(null)
  const [busy, setBusy] = React.useState(false)
  const [err, setErr] = React.useState('')
  const [result, setResult] = React.useState(null)
  const [fileName, setFileName] = React.useState('')
  const [payload, setPayload] = React.useState(null)

  const parseText = () => {
    try {
      const data = JSON.parse(text)
      setPayload(data)
      return data
    } catch { setErr('JSON 解析失败，请检查粘贴内容或文件内容。'); return null }
  }

  const doPreview = async () => {
    setErr(''); setResult(null)
    const data = payload || parseText()
    if (!data) return
    setBusy(true)
    try {
      const p = await api.quotesImportPreview(data)
      setPreview(p)
      setErr('')
    } catch (e) { setErr(errorText(e)); setPreview(null) }
    setBusy(false)
  }

  const doConfirm = async () => {
    if (!preview || !payload) return
    setBusy(true); setErr('')
    try {
      const r = await api.quotesImportConfirm(payload)
      setResult(r)
      pushToast(`已导入 ${r.imported || 0} 条语录`, 'success')
      onDone?.()
    } catch (e) { setErr(errorText(e)) }
    setBusy(false)
  }

  const onFile = async (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    setFileName(file.name)
    try {
      const t = await file.text()
      setText(t); setPayload(null); setPreview(null); setErr('')
    } catch { setErr('读取文件失败') }
  }

  const summary = preview && (preview.summary || { total: preview.total, add: (preview.add || []).length, duplicate: (preview.duplicate || []).length, conflict: (preview.conflict || []).length, invalid: (preview.invalid || []).length, favoriteBuiltin: (preview.favoriteBuiltin || []).length })

  const rowText = (r) => (r.text || (r.input && typeof r.input === 'object' ? r.input.text : '') || (typeof r.input === 'string' ? r.input : '') || '（无正文）')
  const detailGroup = (label, tone, arr) => arr && arr.length ? h('div', { className: 'pwb-q-importgroup' },
    h('div', { className: 'pwb-q-st-label' }, `${label}（${arr.length}）`),
    arr.slice(0, 30).map((r, i) => h('div', { key: i, className: 'pwb-q-importrow' },
      h(Tag, { tone }, label),
      h('span', { className: 'pwb-q-importtext' }, String(rowText(r)).slice(0, 80)),
      r.reason ? h('span', { className: 'pwb-q-tiny' }, r.reason) : null,
    )),
    arr.length > 30 ? h('div', { className: 'pwb-q-tiny' }, `仅显示前 30 条（共 ${arr.length} 条）`) : null,
  ) : null

  return h(Modal, {
    title: '导入语录', onClose, width: 720,
    footer: result
      ? [h(Button, { key: 'close', variant: 'primary', onClick: onClose }, '完成')]
      : [
          h(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
          h(Button, { key: 'p', icon: 'eye', 'data-pwb': 'quotes-import-preview', onClick: doPreview, disabled: busy || !text.trim() }, busy ? '分析中…' : '预览导入'),
          h(Button, { key: 'o', variant: 'primary', icon: 'check', 'data-pwb': 'quotes-import-confirm', onClick: doConfirm, disabled: busy || !preview }, '确认导入'),
        ],
  },
    err ? h('div', { className: 'pwb-form-error' }, err) : null,
    result ? h('div', { className: 'pwb-q-importresult' },
      h('div', { className: 'pwb-q-sectionhead' }, h('div', { className: 'pwb-q-h' }, '导入完成')),
      h('div', null, `新增 ${result.imported || 0} 条；恢复收藏 ${result.favoriteBuiltinRestored || 0} 条；跳过重复 ${(result.skipped && result.skipped.duplicate) || 0}、冲突 ${(result.skipped && result.skipped.conflict) || 0}、无效 ${(result.skipped && result.skipped.invalid) || 0}。`),
      h('div', { className: 'pwb-q-tiny', style: { marginTop: 6 } }, '导入只写入语录库与收藏，不会包含或覆盖私人感悟。'),
    ) : h(React.Fragment, null,
      h('div', { className: 'pwb-q-tiny', style: { marginBottom: 6 } }, '粘贴导出的语录库 JSON，或选择 .json 文件。先预览「新增 / 重复 / 冲突 / 无效」，确认后才会写入；导入不会包含私人感悟。'),
      h('div', { className: 'pwb-q-row', style: { gap: 8, marginBottom: 8 } },
        h('input', { type: 'file', accept: '.json,application/json', onChange: onFile, 'aria-label': '选择语录 JSON 文件' }),
        fileName ? h('span', { className: 'pwb-q-tiny' }, '已选择：' + fileName) : null,
      ),
      h(Textarea, { rows: 7, value: text, onChange: (e) => { setText(e.target.value); setPayload(null); setPreview(null) }, placeholder: '在此粘贴 JSON…', 'aria-label': '语录导入 JSON', 'data-pwb': 'quotes-import-text' }),
      preview ? h('div', { className: 'pwb-q-importpreview', 'data-pwb': 'quotes-import-previewbox' },
        h('div', { className: 'pwb-q-importsummary' },
          h('span', { className: 'pwb-q-statpill' }, '共 ', h('strong', null, summary.total)),
          h('span', { className: 'pwb-q-statpill pwb-q-statadd' }, '新增 ', h('strong', null, summary.add)),
          h('span', { className: 'pwb-q-statpill' }, '重复 ', h('strong', null, summary.duplicate)),
          h('span', { className: 'pwb-q-statpill pwb-q-statwarn' }, '冲突 ', h('strong', null, summary.conflict)),
          h('span', { className: 'pwb-q-statpill pwb-q-staterr' }, '无效 ', h('strong', null, summary.invalid)),
          h('span', { className: 'pwb-q-statpill' }, '恢复收藏 ', h('strong', null, summary.favoriteBuiltin)),
        ),
        h('div', { className: 'pwb-q-importdetail' },
          detailGroup('新增', 'green', (preview.add || []).map((r) => ({ ...r, text: r.text }))),
          detailGroup('重复', 'gray', preview.duplicate),
          detailGroup('冲突', 'apricot', preview.conflict),
          detailGroup('无效', 'purple', preview.invalid),
          detailGroup('恢复内置收藏', 'blue', preview.favoriteBuiltin),
        ),
        summary.add === 0 && summary.favoriteBuiltin === 0 ? h('div', { className: 'pwb-q-tiny' }, '没有可新增的内容；确认后不会写入任何条目。') : null,
      ) : null,
    ),
  )
}

// ---------------------------------------------------------------------------
// 我的感悟
// ---------------------------------------------------------------------------

export function ReflectionsLibrary({ navigate }) {
  const { pushToast, refresh } = useWorkbench()
  const [q, setQ] = React.useState('')
  const [date, setDate] = React.useState('')
  const [converted, setConverted] = React.useState('')
  const [sort, setSort] = React.useState('updated')
  const [selected, setSelected] = React.useState([])
  const [data, setData] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [err, setErr] = React.useState('')
  const [reloadKey, setReloadKey] = React.useState(0)
  const [drawer, setDrawer] = React.useState(null)
  const [editor, setEditor] = React.useState(null)
  const [convert, setConvert] = React.useState(null)
  const [confirmDel, setConfirmDel] = React.useState(null)
  const [notice, setNotice] = React.useState(null)

  const bump = React.useCallback(() => setReloadKey((k) => k + 1), [])

  React.useEffect(() => {
    let cancelled = false
    const t = setTimeout(async () => {
      setLoading(true); setErr('')
      try {
        const r = await api.reflections({ q: q.trim() || undefined, date: date || undefined, converted: converted || undefined, sort })
        if (!cancelled) { setData(r); setSelected((s) => s.filter((id) => (r.items || []).some((x) => x.id === id))) }
      } catch (e) { if (!cancelled) setErr(errorText(e)) }
      if (!cancelled) setLoading(false)
    }, q ? 260 : 0)
    return () => { cancelled = true; clearTimeout(t) }
  }, [q, date, converted, sort, reloadKey])

  const items = (data && data.items) || []

  const toggle = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id])

  const openQuote = (x) => setDrawer({ quoteId: x.quoteId, quote: x.quote || null, showPrior: true })

  const startEdit = (x) => setEditor({ editing: x, quoteId: x.quoteId, quote: x.quote || null })

  const convertSelected = () => {
    const picked = items.filter((x) => selected.includes(x.id))
    if (!picked.length) return
    const quoteIds = [...new Set(picked.map((x) => x.quoteId))]
    if (quoteIds.length > 1) { pushToast('一次只能转入同一句语录下的感悟，请只选择同一句的感悟。', 'error'); return }
    const first = picked[0]
    setConvert({ quoteId: first.quoteId, quote: first.quote || null, reflectionIds: picked.map((x) => x.id) })
  }

  const convertOne = (x) => setConvert({ quoteId: x.quoteId, quote: x.quote || null, reflectionIds: [x.id] })

  const doDelete = async () => {
    const x = confirmDel
    setConfirmDel(null)
    if (!x) return
    try {
      const res = await api.reflectionDelete(x.id)
      pushToast('已删除感悟', 'success')
      if (res && Array.isArray(res.linked) && res.linked.length) {
        setNotice({ linked: res.linked })
        pushToast('相关灵感副本保留', 'info')
      }
      setSelected((s) => s.filter((id) => id !== x.id))
      await refresh(true); bump()
    } catch (e) { pushToast(errorText(e), 'error') }
  }

  const onSaved = () => { bump(); refresh(true) }

  return h('div', { className: 'pwb-q-library', 'data-pwb': 'reflections-library' },
    h('div', { className: 'pwb-q-filterbar' },
      h('input', { value: q, onChange: (e) => setQ(e.target.value), placeholder: '搜索感悟、原句、作者…', 'aria-label': '搜索感悟', style: { width: 210 }, 'data-pwb': 'reflections-search' }),
      h('input', { type: 'date', value: date, onChange: (e) => setDate(e.target.value), 'aria-label': '感悟日期', 'data-pwb': 'reflections-date' }),
      h(Select, { value: converted, onChange: (e) => setConverted(e.target.value), 'aria-label': '是否已转灵感', 'data-pwb': 'reflections-converted', options: [{ value: '', label: '灵感：全部' }, { value: '1', label: '已转灵感' }, { value: '0', label: '未转灵感' }] }),
      h(Select, { value: sort, onChange: (e) => setSort(e.target.value), 'aria-label': '感悟排序', options: [{ value: 'updated', label: '按最后修改' }, { value: 'created', label: '按记录时间' }] }),
      h(Button, { size: 'sm', variant: 'ghost', onClick: () => { setQ(''); setDate(''); setConverted(''); setSort('updated') } }, '清空筛选'),
      h('div', { style: { flex: 1 } }),
      selected.length ? h(Button, { size: 'sm', variant: 'ghost', onClick: () => setSelected([]) }, '取消选择') : null,
      h(Button, { size: 'sm', variant: 'primary', icon: 'spark', 'data-pwb': 'reflections-convert', disabled: !selected.length, onClick: convertSelected }, `转为灵感（已选 ${selected.length}）`),
    ),
    h('div', { className: 'pwb-q-tiny', style: { marginBottom: 8 } }, '未收藏的语录也会显示；点击原句可查看详情，「回看此前的感悟」按时间展示同句的所有记录。多选转入时请选择同一句下的感悟。'),
    notice ? h('div', { className: 'pwb-q-banner pwb-q-notice', 'data-pwb': 'reflections-deleted-notice' },
      h('span', null, '感悟已删除；相关灵感副本仍保留：'),
      (notice.linked || []).map((l) => h('button', { key: l.id, type: 'button', className: 'pwb-q-linkbtn', onClick: () => focusInspiration(navigate, l.id) }, l.title || '查看灵感')),
      h('button', { type: 'button', className: 'pwb-q-linkbtn', onClick: () => setNotice(null) }, '知道了'),
    ) : null,
    err ? h('div', { className: 'pwb-form-error' }, err) : null,
    loading && !data ? h('div', { className: 'pwb-q-loading' }, '加载中…') : null,
    data && items.length === 0 ? h('div', { className: 'pwb-q-empty' },
      h('div', { className: 'pwb-q-emptybig' }, q || date || converted ? '没有符合条件的感悟' : '还没有感悟记录'),
      h('div', { className: 'pwb-q-tiny' }, '在「今天」或「每日一言」里点「写感悟」，这里会汇总所有记录——未收藏的语录也会出现。'),
    ) : null,
    items.length ? h('div', { className: 'pwb-q-list' },
      h('div', { className: 'pwb-q-tiny', style: { marginBottom: 6 } }, `共 ${data.total != null ? data.total : items.length} 条感悟`),
      items.map((x) => h('div', { key: x.id, className: 'pwb-q-item pwb-qrefl-item', 'data-pwb': 'reflection-row', 'data-ref-id': x.id },
        h('div', { className: 'pwb-q-reflcheck' }, h(Checkbox, { checked: selected.includes(x.id), onChange: () => toggle(x.id) })),
        h('div', { className: 'pwb-q-item-main' },
          h('div', { className: 'pwb-q-reflquote' },
            h('button', { type: 'button', className: 'pwb-q-linkquotebtn', onClick: () => openQuote(x), 'data-pwb': 'reflection-quote-link' }, '“' + ((x.quote && x.quote.text) || '（原句快照缺失）') + '”'),
            signatureDisplay(x.quote) ? h('span', { className: 'pwb-q-tiny' }, signatureDisplay(x.quote)) : null,
            !x.quoteExists ? h(Tag, { tone: 'gray' }, '原句已删除 · 快照') : null,
            x.quoteFavorite ? h(Tag, { tone: 'apricot' }, '语录已收藏') : null,
          ),
          h('div', { className: 'pwb-q-reftext pwb-q-reflcontent' }, x.content),
          h('div', { className: 'pwb-q-itemmeta' },
            h('span', { className: 'pwb-q-tiny' }, '记录于 ' + fmtDateTime(x.createdAt)),
            h('span', { className: 'pwb-q-tiny' }, '最后修改 ' + fmtDateTime(x.updatedAt)),
            x.quoteReflectionCount > 1 ? h('button', { type: 'button', className: 'pwb-q-linkbtn', 'data-pwb': 'reflection-prior', onClick: () => openQuote(x) }, '回看此前的感悟（同句 ' + x.quoteReflectionCount + ' 条）') : null,
          ),
          x.inspirations && x.inspirations.length ? h('div', { className: 'pwb-q-reflinks' },
            h('span', { className: 'pwb-q-tiny' }, '已转入灵感：'),
            x.inspirations.map((i) => h('button', { key: i.id, type: 'button', className: 'pwb-q-linkbtn', onClick: () => focusInspiration(navigate, i.id) }, i.title || '查看灵感')),
          ) : null,
        ),
        h('div', { className: 'pwb-q-itemactions' },
          h(Button, { size: 'sm', variant: 'ghost', icon: 'pen', 'data-pwb': 'reflection-edit', onClick: () => startEdit(x) }, '编辑'),
          h(Button, { size: 'sm', variant: 'ghost', icon: 'spark', 'data-pwb': 'reflection-convert', onClick: () => convertOne(x) }, '转为灵感'),
          h(Button, { size: 'sm', variant: 'ghost', icon: 'trash', 'data-pwb': 'reflection-delete', onClick: () => setConfirmDel(x) }, '删除'),
        ),
      )),
    ) : null,

    drawer ? h(QuoteDrawer, {
      key: (drawer.quoteId || 'snap') + ':' + (drawer.showPrior ? 'p' : 'v'),
      quoteId: drawer.quoteId, quoteSnapshot: drawer.quote, showPrior: !!drawer.showPrior,
      navigate, onClose: () => setDrawer(null), onQuoteChanged: () => { bump(); refresh(true) },
    }) : null,
    editor ? h(ReflectionEditorModal, {
      quoteId: editor.quoteId, quote: editor.quote, editing: editor.editing,
      onClose: () => setEditor(null), onSaved: onSaved, navigate,
    }) : null,
    convert ? h(ConvertModal, {
      quoteId: convert.quoteId, quote: convert.quote, reflectionIds: convert.reflectionIds || [],
      onClose: () => setConvert(null),
      onConverted: () => { setSelected([]); bump(); refresh(true) },
      navigate,
    }) : null,
    confirmDel ? h(Modal, {
      title: '删除这条感悟？', onClose: () => setConfirmDel(null), width: 460,
      footer: [
        h(Button, { key: 'c', variant: 'ghost', onClick: () => setConfirmDel(null) }, '取消'),
        h(Button, { key: 'd', variant: 'danger', icon: 'trash', 'data-pwb': 'reflection-delete-confirm', onClick: doDelete }, '确认删除'),
      ],
    }, h('div', null,
      h('div', { className: 'pwb-q-tiny' }, '记录于 ' + fmtDateTime(confirmDel.createdAt)),
      h('div', { className: 'pwb-q-priortext', style: { marginTop: 6 } }, confirmDel.content),
      confirmDel.inspirations && confirmDel.inspirations.length
        ? h('div', { className: 'pwb-q-banner', style: { marginTop: 10 } }, '这条感悟已转入灵感池（' + confirmDel.inspirations.map((i) => i.title || '灵感').join('、') + '）。删除感悟后，相关灵感副本仍会保留，不会一起删除。')
        : null,
    )) : null,
  )
}

// ---------------------------------------------------------------------------
// 设置：每日一言
// ---------------------------------------------------------------------------

function SettingsRow({ label, hint, children, stacked }) {
  return h('div', { className: 'pwb-q-setrow' + (stacked ? ' is-stacked' : '') },
    h('div', { className: 'pwb-q-setlabel' },
      h('div', { className: 'pwb-q-setlabel-main' }, label),
      hint ? h('div', { className: 'pwb-q-tiny' }, hint) : null,
    ),
    h('div', { className: 'pwb-q-setcontrol' }, children),
  )
}

function topicList(state) {
  const arr = state && Array.isArray(state.quoteTopics) && state.quoteTopics.length ? state.quoteTopics : TOPIC_KEYS.map((k) => [k, TOPIC_LABEL[k]])
  return arr.map(([k, l]) => ({ key: k, label: l }))
}

export function DailyQuoteSettings({ navigate }) {
  const { state, run, pushToast } = useWorkbench()
  const d = (state && state.settings && state.settings.dailyQuote) || {}
  const cur = {
    enabled: d.enabled !== false, topics: Array.isArray(d.topics) ? d.topics : [],
    showAuthor: d.showAuthor !== false, showSource: d.showSource !== false,
    includeCustom: d.includeCustom !== false, includeBuiltin: d.includeBuiltin !== false, favoritesOnly: !!d.favoritesOnly,
  }
  const [overview, setOverview] = React.useState(null)
  const topics = topicList(state)
  const reloadOverview = React.useCallback(() => {
    api.quotesLibrary({}).then((r) => setOverview({ ...(r.overview || {}), eligible: r.stats ? r.stats.eligible : 0 })).catch(() => {})
  }, [])
  React.useEffect(() => { reloadOverview() }, [d.enabled, d.topics, d.favoritesOnly, d.includeCustom, d.includeBuiltin, reloadOverview])

  const save = async (patch, msg) => {
    const next = { ...cur, ...patch }
    const r = await run(() => api.saveSettings({ dailyQuote: next }), { successMsg: msg || '每日一言设置已保存' })
    return r
  }

  const allTopics = cur.topics.length === 0
  const toggleTopic = (key) => {
    if (allTopics) { save({ topics: [key] }, `已限定主题：${TOPIC_LABEL[key]}`); return }
    if (cur.topics.includes(key)) {
      const next = cur.topics.filter((k) => k !== key)
      save({ topics: next }, next.length ? '已更新主题' : '已恢复全部主题')
    } else save({ topics: [...cur.topics, key] }, '已添加主题')
  }

  const noCandidates = overview && overview.hasCandidates === false
  return h('div', { className: 'pwb-q-settings', 'data-pwb': 'settings-daily-quote' },
    h(SettingsRow, { label: '在「今天」显示每日一言', hint: '与首页布局里的开关共用同一设置；关闭后首页不占位，记录全部保留。' },
      h('label', { className: 'pwb-q-checkrow' },
        h(Checkbox, { checked: cur.enabled, onChange: (v) => save({ enabled: v }, v ? '已开启每日一言' : '已关闭每日一言（记录保留）') }),
        h('span', { className: 'pwb-q-checktext' }, cur.enabled ? '已开启' : '已关闭'),
      ),
    ),
    h(SettingsRow, { label: '主题多选', hint: '不选任何主题 = 全部主题。点选可缩小范围，点「全部主题」恢复；多个主题之间取并集，同一条只入候选一次。', stacked: true },
      h('div', { className: 'pwb-q-topicpick' },
        h('button', { type: 'button', className: 'pwb-q-topicchip pwb-q-topicall', 'data-on': allTopics ? '1' : '0', 'aria-pressed': allTopics ? 'true' : 'false', 'data-pwb': 'dq-topic-all', onClick: () => save({ topics: [] }, '已恢复全部主题') }, '全部主题'),
        topics.map((t) => {
          const on = allTopics || cur.topics.includes(t.key)
          return h('button', { key: t.key, type: 'button', className: 'pwb-q-topicchip', 'data-on': on ? '1' : '0', 'aria-pressed': on ? 'true' : 'false', 'data-pwb': 'dq-topic-' + t.key, onClick: () => toggleTopic(t.key) }, t.label)
        }),
      ),
    ),
    h(SettingsRow, { label: '显示作者与署名', hint: '关闭后首页不显示「—— 作者」，详情抽屉仍保留完整作者与出处。' },
      h('label', { className: 'pwb-q-checkrow' },
        h(Checkbox, { checked: cur.showAuthor, onChange: (v) => save({ showAuthor: v }, '已保存显示设置') }),
        h('span', { className: 'pwb-q-checktext' }, cur.showAuthor ? '显示' : '隐藏'),
      ),
    ),
    h(SettingsRow, { label: '显示出处（作品 / 篇章）', hint: '关闭后首页署名只保留作者（仍需开启「显示作者」）；详情里始终有完整出处。' },
      h('label', { className: 'pwb-q-checkrow' },
        h(Checkbox, { checked: cur.showSource, onChange: (v) => save({ showSource: v }, '已保存显示设置') }),
        h('span', { className: 'pwb-q-checktext' }, cur.showSource ? '显示' : '隐藏'),
      ),
    ),
    h(SettingsRow, { label: '抽签来源', hint: '可任意组合；交集为空时不会放宽筛选，首页和资料库会提示调整偏好或添加语录。', stacked: true },
      h('div', { className: 'pwb-q-setchecks' },
        h('label', { className: 'pwb-q-checkrow' },
          h(Checkbox, { checked: cur.includeBuiltin, onChange: (v) => save({ includeBuiltin: v }, v ? '已包含内置语录' : '已排除内置语录') }),
          h('span', { className: 'pwb-q-checktext' }, '内置公版语录'),
        ),
        h('label', { className: 'pwb-q-checkrow' },
          h(Checkbox, { checked: cur.includeCustom, onChange: (v) => save({ includeCustom: v }, v ? '已包含个人语录' : '已排除个人语录') }),
          h('span', { className: 'pwb-q-checktext' }, '我的个人语录'),
        ),
        h('label', { className: 'pwb-q-checkrow' },
          h(Checkbox, { checked: cur.favoritesOnly, onChange: (v) => save({ favoritesOnly: v }, v ? '已仅从收藏中抽取' : '已取消仅收藏') }),
          h('span', { className: 'pwb-q-checktext' }, '仅从已收藏的语录中抽取'),
        ),
      ),
    ),
    h('div', { className: 'pwb-q-settingsummary' },
      overview ? h('span', { className: 'pwb-q-tiny', 'data-pwb': 'dq-eligible' }, `当前符合条件的候选：${overview.eligible} 条`) : null,
      noCandidates ? h('span', { className: 'pwb-q-tiny', style: { color: 'var(--pwb-danger)' } }, '（当前无候选，不会自动放宽筛选）') : null,
      h('div', { style: { flex: 1 } }),
      h(Button, { size: 'sm', icon: 'library', 'data-pwb': 'dq-open-library', onClick: () => { try { localStorage.setItem('pwb.libraryTab', 'quotes') } catch { /* ignore */ } navigate?.('library', { tab: 'quotes' }) } }, '语录管理与导入导出'),
      h(Button, { size: 'sm', icon: 'plus', 'data-pwb': 'dq-settings-add', onClick: () => goQuotesLibrary(navigate, 'add') }, '添加语录'),
    ),
  )
}

// ---------------------------------------------------------------------------
// 设置：AI 寄语
// ---------------------------------------------------------------------------

const AI_SOURCES = [
  { key: 'goals', label: '近期目标', desc: '目标标题、状态、进度与里程碑摘要（最多 8 个目标）' },
  { key: 'tasks', label: '任务进展', desc: '近期到期、已完成或未完成的任务标题与状态（最多 14 项）' },
  { key: 'logs', label: '工作复盘', desc: '时间范围内的「完成事项」与「明日计划」摘要（最多 14 天）' },
]

const AI_STATUS_LABEL = { idle: '今日尚未生成', pending: '正在生成…', done: '今日已生成', failed: '生成失败（首页回退本地句）', revoked: '已撤回', disabled: '已关闭', 'no-source': '未授权来源', manual: '今日已手动换句，不生成' }

export function AiLetterSettings() {
  const { state, run, refresh, pushToast } = useWorkbench()
  const a = (state && state.settings && state.settings.aiLetter) || { enabled: false, sources: {}, rangeDays: 7 }
  const src = a.sources || {}
  const today = (state && state.today) || ''
  const [rangeDraft, setRangeDraft] = React.useState(String(a.rangeDays || 7))
  const [rangeErr, setRangeErr] = React.useState('')
  const [ls, setLs] = React.useState(null)
  const [lsKey, setLsKey] = React.useState(0)

  React.useEffect(() => { setRangeDraft(String(a.rangeDays || 7)) }, [a.rangeDays])

  React.useEffect(() => {
    if (!today) return
    let cancelled = false
    api.aiLetterStatus(today).then((r) => { if (!cancelled) setLs(r) }).catch(() => {})
    return () => { cancelled = true }
  }, [today, a.enabled, a.rangeDays, JSON.stringify(src), lsKey])

  const hasAny = ['goals', 'tasks', 'logs', 'journal'].some((k) => src[k] === true)

  const save = async (next, msg) => {
    const body = {
      enabled: next.enabled === true,
      sources: { goals: next.sources?.goals === true, tasks: next.sources?.tasks === true, logs: next.sources?.logs === true, journal: next.sources?.journal === true },
      rangeDays: Math.max(1, Math.min(30, Math.floor(Number(next.rangeDays) || 7))),
    }
    const r = await run(() => api.saveSettings({ aiLetter: body }), { successMsg: msg })
    setLsKey((k) => k + 1)
    return r
  }

  const toggleEnabled = (v) => {
    const next = { enabled: v, sources: src, rangeDays: a.rangeDays || 7 }
    const noSrc = !['goals', 'tasks', 'logs', 'journal'].some((k) => src[k] === true)
    save(next, v ? (noSrc ? '已开启 AI 寄语；尚未授权来源，不会调用模型' : '已开启 AI 寄语；今日首次展示时会按授权生成') : '已关闭 AI 寄语，并撤回今日已生成/生成中的内容；后续不再生成')
  }
  const toggleSource = (k, v) => {
    const next = { enabled: a.enabled, sources: { ...src, [k]: v }, rangeDays: a.rangeDays || 7 }
    save(next, '已更新授权来源；今日旧寄语已撤回，迟到的响应不会被展示')
  }
  const commitRange = () => {
    const n = Number(rangeDraft)
    if (!Number.isInteger(n) || n < 1 || n > 30) { setRangeErr('时间范围需为 1–30 的整数'); return }
    setRangeErr('')
    if (n === (a.rangeDays || 7)) return
    save({ enabled: a.enabled, sources: src, rangeDays: n }, `已更新时间范围（${n} 天）；今日旧寄语已撤回`)
  }
  const revoke = async () => {
    if (!today) return
    try {
      await api.aiLetterRevoke({ date: today })
      pushToast('已撤回今日 AI 寄语', 'success')
      await refresh(true)
      setLsKey((k) => k + 1)
    } catch (e) { pushToast(errorText(e), 'error') }
  }

  const canRevoke = ls && (ls.status === 'done' || ls.status === 'pending')
  const statusLabel = ls ? (AI_STATUS_LABEL[ls.status] || ls.status) : '读取中…'

  return h('div', { className: 'pwb-q-settings', 'data-pwb': 'settings-ai-letter' },
    h(SettingsRow, { label: '个性化 AI 寄语（默认关闭）', hint: '开启后，当天首次打开「今天」时会把已授权来源的摘要交给已配置的模型，生成一句当天寄语并缓存；同一天刷新不会反复调用。手动「换一句」不会触发模型。' },
      h('label', { className: 'pwb-q-checkrow' },
        h(Checkbox, { checked: a.enabled === true, onChange: toggleEnabled, 'data-pwb': 'ai-letter-enabled' }),
        h('span', { className: 'pwb-q-checktext' }, a.enabled === true ? '已开启' : '已关闭'),
      ),
    ),
    h('div', { className: 'pwb-q-aiexplain' },
      h('div', { className: 'pwb-q-st-label' }, '会发送哪些内容？'),
      h('div', null, '只会发送下面明确勾选的来源摘要；不会发送完整日记正文，也不会发送未勾选的内容。不勾选来源时不会调用模型。'),
      h('div', { className: 'pwb-q-tiny' }, '模型不可用、超时或授权失效时，首页立即回退到本地语录，不阻塞使用；关闭开关或变更授权会撤回今日寄语，并丢弃迟到的响应。'),
    ),
    h(SettingsRow, { label: '授权来源（可多选）', stacked: true },
      h('div', { className: 'pwb-q-setchecks' },
        AI_SOURCES.map((s) => h('label', { key: s.key, className: 'pwb-q-checkrow pwb-q-srcrow' },
          h(Checkbox, { checked: src[s.key] === true, onChange: (v) => toggleSource(s.key, v), 'data-pwb': 'ai-source-' + s.key }),
          h('span', { className: 'pwb-q-checktext' }, h('strong', null, s.label), h('span', { className: 'pwb-q-tiny' }, ' · ' + s.desc)),
        )),
      ),
    ),
    h('div', { className: 'pwb-q-privatebox' },
      h('label', { className: 'pwb-q-checkrow pwb-q-srcrow' },
        h(Checkbox, { checked: src.journal === true, onChange: (v) => toggleSource('journal', v), 'data-pwb': 'ai-source-journal' }),
        h('span', { className: 'pwb-q-checktext' }, h('strong', null, '私人日记（需单独授权，默认不选）'),
          h('span', { className: 'pwb-q-tiny' }, ' · 仅勾选后才会发送工作日志里的感受、卡点、洞察、反思字段。'),
        ),
      ),
      h('div', { className: 'pwb-q-tiny' }, '私人日记属于敏感内容，默认不选；不勾选时不会读取或发送。'),
    ),
    h(SettingsRow, { label: '时间范围', hint: '1–30 天。修改后今日旧寄语会撤回，下次展示按新范围生成。' },
      h('div', { className: 'pwb-q-row', style: { gap: 6 } },
        h('input', { type: 'number', min: 1, max: 30, value: rangeDraft, 'aria-label': '时间范围（1-30 天）', 'data-pwb': 'ai-range', style: { width: 76 }, onChange: (e) => { setRangeDraft(e.target.value); setRangeErr('') }, onBlur: commitRange, onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); commitRange() } } }),
        h('span', { className: 'pwb-q-tiny' }, '天'),
      ),
    ),
    rangeErr ? h('div', { className: 'pwb-form-error' }, rangeErr) : null,
    h('div', { className: 'pwb-q-aistatus' },
      h('div', { className: 'pwb-q-row', style: { gap: 6, flexWrap: 'wrap' } },
        h('span', { className: 'pwb-q-tiny' }, '今日状态：'),
        h(Tag, { tone: ls && ls.status === 'done' ? 'green' : ls && ls.status === 'pending' ? 'blue' : 'gray' }, statusLabel),
        !a.enabled ? h('span', { className: 'pwb-q-tiny' }, 'AI 寄语已关闭，不会调用模型。') : null,
        a.enabled && !hasAny ? h('span', { className: 'pwb-q-tiny', style: { color: 'var(--pwb-danger)' } }, '尚未授权任何来源，不会调用模型。') : null,
      ),
      h('div', { className: 'pwb-q-row', style: { gap: 8, marginTop: 8 } },
        h(Button, { size: 'sm', icon: 'undo', 'data-pwb': 'ai-letter-revoke', disabled: !canRevoke, onClick: revoke }, '撤回今日寄语'),
        h(Button, { size: 'sm', variant: 'ghost', icon: 'refresh', onClick: () => setLsKey((k) => k + 1) }, '刷新状态'),
        h('span', { className: 'pwb-q-tiny' }, canRevoke ? '撤回会清除今日已生成/生成中的寄语，首页立即回退到本地句。' : '今日暂无可撤回的寄语。'),
      ),
    ),
  )
}

// ---------------------------------------------------------------------------
// 设置：时区（跟随系统 / 手动 IANA；手动时先本地草稿，点保存才 PUT）
// ---------------------------------------------------------------------------

const COMMON_TZ = ['Asia/Shanghai', 'Asia/Hong_Kong', 'Asia/Taipei', 'Asia/Tokyo', 'Asia/Singapore', 'Europe/London', 'Europe/Paris', 'America/New_York', 'America/Los_Angeles', 'Australia/Sydney', 'UTC']

export function TimezoneSettings() {
  const { state, run, pushToast } = useWorkbench()
  const s = (state && state.settings) || {}
  const sAuto = s.timezoneAuto === true || !s.timezone
  const [autoDraft, setAutoDraft] = React.useState(sAuto)
  const [draft, setDraft] = React.useState(s.timezone || 'Asia/Shanghai')
  const [err, setErr] = React.useState('')
  const [busy, setBusy] = React.useState(false)

  React.useEffect(() => {
    setAutoDraft(sAuto)
    setDraft(s.timezone || 'Asia/Shanghai')
    setErr('')
  }, [sAuto, s.timezone])

  const localTz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || '系统时区' } catch { return '系统时区' } })()

  const toggleAuto = async (v) => {
    if (v) {
      if (busy) return
      setBusy(true)
      const r = await run(() => api.saveSettings({ timezoneAuto: true }), { successMsg: '已切换为跟随系统时区' })
      setBusy(false)
      if (r.ok) { setAutoDraft(true); setErr(''); setDraft(localTz === '系统时区' ? 'Asia/Shanghai' : localTz) }
    } else {
      setAutoDraft(false); setErr('')
      if (!draft || draft === '') setDraft(s.timezone || 'Asia/Shanghai')
    }
  }

  const saveTz = async () => {
    const tz = String(draft || '').trim()
    if (!tz) { setErr('请输入 IANA 时区，例如 Asia/Shanghai'); return }
    if (busy) return
    setBusy(true); setErr('')
    const r = await run(() => api.saveSettings({ timezoneAuto: false, timezone: tz }))
    setBusy(false)
    if (r.ok) { pushToast('时区已保存', 'success'); setAutoDraft(false) } else setErr(r.error || '时区保存失败')
  }

  const tzOptions = [...new Set([s.timezone, ...COMMON_TZ].filter(Boolean))]

  return h('div', { className: 'pwb-q-settings', 'data-pwb': 'settings-timezone' },
    h(SettingsRow, { label: '跟随系统时区', hint: `当前：${sAuto ? '跟随系统' : (s.timezone || '未设置')}（系统时区 ${localTz}）。时区用于计算「每日一言」的自然日切换、展示历史与记录日期。` },
      h('label', { className: 'pwb-q-checkrow' },
        h(Checkbox, { checked: autoDraft, onChange: toggleAuto, 'data-pwb': 'tz-auto' }),
        h('span', { className: 'pwb-q-checktext' }, autoDraft ? '跟随系统' : '手动指定时区'),
      ),
    ),
    autoDraft
      ? h('div', { className: 'pwb-q-tiny' }, '跟随系统时，日期按本机当前时区计算；若系统时区变化，自然日也会随之变化。')
      : h('div', { className: 'pwb-q-tzmanual' },
          h('div', { className: 'pwb-q-tiny', style: { marginBottom: 6 } }, '关闭「跟随系统」后，先在这里编辑草稿，点「保存时区」才会生效；无效的 IANA 时区会由服务端返回错误提示。'),
          h('div', { className: 'pwb-q-row', style: { gap: 8 } },
            h(Select, {
              value: tzOptions.includes(draft) ? draft : '', 'aria-label': '常用时区', 'data-pwb': 'tz-preset',
              onChange: (e) => { if (e.target.value) setDraft(e.target.value) },
              options: [{ value: '', label: '选择常用时区…' }, ...tzOptions.map((t) => ({ value: t, label: t }))],
            }),
            h('input', { value: draft, onChange: (e) => { setDraft(e.target.value); setErr('') }, placeholder: 'IANA 时区，如 Asia/Shanghai', 'aria-label': 'IANA 时区', 'data-pwb': 'tz-input', style: { width: 220 } }),
            h(Button, { variant: 'primary', icon: 'check', 'data-pwb': 'tz-save', onClick: saveTz, disabled: busy }, busy ? '保存中…' : '保存时区'),
          ),
          h('div', { className: 'pwb-q-tiny', style: { marginTop: 6 } }, '例如 Asia/Shanghai、Asia/Tokyo、Europe/London、America/New_York、UTC。'),
        ),
    err ? h('div', { className: 'pwb-form-error', style: { marginTop: 8 }, 'data-pwb': 'tz-error' }, err) : null,
    h('div', { className: 'pwb-q-tiny', style: { marginTop: 8 } }, '说明：修改时区后，「今天」的日期、每日一言自然日、展示历史与记录日期都会按新时区计算；已保存的感悟与历史不会被改写或删除。'),
  )
}
