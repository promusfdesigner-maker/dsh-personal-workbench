import React from 'react'
import { WorkbenchProvider, useWorkbench } from './store.jsx'
import { CSS } from './styles.js'
import { Icon, Button } from './components.jsx'
import { Assistant } from './Assistant.jsx'
import { TodayPage } from './pages/today.jsx'
import { InboxPage } from './pages/inbox.jsx'
import { CalendarPage } from './pages/calendar.jsx'
import { GoalsPage } from './pages/goals.jsx'
import { CreationPage } from './pages/creation.jsx'
import { Phase2Page } from './pages/phase2.jsx'
import { Phase3Page } from './pages/phase3.jsx'
import { SettingsPage } from './pages/settings.jsx'

// 导航按使用场景分组（不再出现「第一阶段 / 第二阶段 / 第三阶段」这类开发标签）
const NAV_GROUPS = [
  {
    label: '日常工作',
    items: [
      { id: 'today', label: '今天', icon: 'today' },
      { id: 'inbox', label: '收集箱', icon: 'inbox' },
      { id: 'calendar', label: '日程与待办', icon: 'calendar' },
    ],
  },
  {
    label: '内容创作',
    items: [
      { id: 'creation', label: '创作中心', icon: 'pen' },
      { id: 'contentCalendar', label: '内容日历', icon: 'calendar' },
    ],
  },
  {
    label: '目标与复盘',
    items: [
      { id: 'goals', label: '目标与计划', icon: 'target' },
      { id: 'logs', label: '工作日志', icon: 'book' },
      { id: 'insights', label: '数据洞察', icon: 'chart' },
      { id: 'commands', label: '快捷指令', icon: 'list' },
    ],
  },
  {
    label: '资料与工具',
    items: [
      { id: 'library', label: '个人资料库', icon: 'library' },
      { id: 'lab', label: '项目实验室', icon: 'flask' },
      { id: 'decisions', label: '决策记录', icon: 'decide' },
      { id: 'incubator', label: '想法孵化器', icon: 'bulb' },
    ],
  },
]
const SETTINGS_ITEM = { id: 'settings', label: '设置', icon: 'settings' }

const LS_KEY = 'dsh-personal-workbench.nav'
const LS_COLLAPSE = 'dsh-personal-workbench.navCollapsed'

const KIND_NAV = {
  task: 'calendar', event: 'calendar', goal: 'goals', inspiration: 'creation', topic: 'creation',
  material: 'creation', article: 'creation', capture: 'inbox', log: 'logs', platformPost: 'contentCalendar',
  command: 'commands', lab: 'lab', decision: 'decisions', incubation: 'incubator', library: 'library',
  style: 'library', aiRun: 'today',
}

// 左侧导航中的「个人工作台」入口图标（由 shell.overlay 之外的 sidebar.panellist 渲染）
export function WorkbenchSidebarIcon({ size = 16 }) {
  return React.createElement(Icon, { name: 'dashboard', size })
}

export function WorkbenchRoot({ onExit }) {
  return React.createElement(React.Fragment, null,
    React.createElement('style', null, CSS),
    React.createElement(WorkbenchProvider, null,
      React.createElement(WorkbenchApp, { onExit }),
    ),
  )
}

function WorkbenchApp({ onExit }) {
  const { state, loading, aiPanelOpen, setAiPanelOpen } = useWorkbench()
  const [nav, setNav] = React.useState(() => localStorage.getItem(LS_KEY) || 'today')
  const [pageParams, setPageParams] = React.useState(null)
  const [width, setWidth] = React.useState(() => window.innerWidth)
  const [navCollapsed, setNavCollapsed] = React.useState(() => localStorage.getItem(LS_COLLAPSE) === '1')
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const searchRef = React.useRef(null)

  const narrow = width < 900
  React.useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const go = React.useCallback((id, params) => {
    setNav(id); localStorage.setItem(LS_KEY, id)
    setPageParams(params || null)
    setDrawerOpen(false)
  }, [])

  const toggleNav = () => {
    if (narrow) setDrawerOpen((v) => !v)
    else setNavCollapsed((v) => { const next = !v; localStorage.setItem(LS_COLLAPSE, next ? '1' : '0'); return next })
  }

  // 主题
  const theme = state?.settings?.theme || 'system'
  const [dark, setDark] = React.useState(false)
  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const compute = () => setDark(theme === 'dark' || (theme === 'system' && mq.matches))
    compute()
    mq.addEventListener('change', compute)
    return () => mq.removeEventListener('change', compute)
  }, [theme])

  // 快速搜索快捷键 Cmd/Ctrl + K：聚焦搜索框；工作台关闭即释放
  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
        searchRef.current?.select?.()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [])

  const onSearchNavigate = React.useCallback((kind, id) => {
    const target = KIND_NAV[kind] || 'today'
    if (kind === 'article') {
      localStorage.setItem('pwb.articleId', id)
      localStorage.setItem('pwb.creationTab', 'articles')
      go('creation', { tab: 'articles', articleId: id })
    } else if (['inspiration', 'material', 'topic'].includes(kind)) {
      const tab = kind === 'topic' ? 'topics' : 'inspirations'
      localStorage.setItem('pwb.creationTab', tab)
      go('creation', { tab })
    } else if (kind === 'style') {
      localStorage.setItem('pwb.libraryTab', 'styles')
      go('library', { tab: 'styles' })
    } else {
      go(target)
    }
  }, [go])

  const page = React.useMemo(() => {
    switch (nav) {
      case 'today': return React.createElement(TodayPage, { navigate: go })
      case 'inbox': return React.createElement(InboxPage, { navigate: go })
      case 'calendar': return React.createElement(CalendarPage, { navigate: go, params: pageParams })
      case 'goals': return React.createElement(GoalsPage)
      case 'creation': return React.createElement(CreationPage, { params: pageParams, navigate: go })
      case 'logs': return React.createElement(Phase2Page, { mode: 'logs' })
      case 'insights': return React.createElement(Phase2Page, { mode: 'insights' })
      case 'contentCalendar': return React.createElement(Phase2Page, { mode: 'contentCalendar' })
      case 'commands': return React.createElement(Phase2Page, { mode: 'commands' })
      case 'library': return React.createElement(Phase3Page, { mode: 'library', params: pageParams, navigate: go })
      case 'lab': return React.createElement(Phase3Page, { mode: 'lab' })
      case 'decisions': return React.createElement(Phase3Page, { mode: 'decisions' })
      case 'incubator': return React.createElement(Phase3Page, { mode: 'incubator' })
      case 'settings': return React.createElement(SettingsPage, { navigate: go })
      default: return React.createElement(TodayPage, { navigate: go })
    }
  }, [nav, state, pageParams, go])

  const navButton = (item) => React.createElement('button', {
    key: item.id, type: 'button', className: 'pwb-nav-item',
    'data-active': nav === item.id ? '1' : '0',
    'aria-current': nav === item.id ? 'page' : undefined,
    title: navCollapsed && !narrow ? item.label : undefined,
    onClick: () => go(item.id),
  }, React.createElement(Icon, { name: item.icon, size: 16 }), React.createElement('span', { className: 'pwb-nav-label' }, item.label))

  const collapsedRail = !narrow && navCollapsed

  return React.createElement('div', { className: 'pwb', 'data-dark': dark ? '1' : '0' },
    React.createElement(Topbar, {
      onExit, onSearchNavigate, searchRef, narrow, collapsedRail, onToggleNav: toggleNav,
      aiPanelOpen, setAiPanelOpen,
    }),
    React.createElement('div', { className: 'pwb-body' },
      narrow && drawerOpen ? React.createElement('div', { className: 'pwb-nav-backdrop', onClick: () => setDrawerOpen(false) }) : null,
      React.createElement('nav', {
        className: 'pwb-nav pwb-scroll-thin' + (narrow ? ' pwb-nav-drawer' : ''),
        'data-collapsed': collapsedRail ? '1' : '0',
        'data-open': narrow ? (drawerOpen ? '1' : '0') : undefined,
        'aria-label': '工作台导航',
      },
        React.createElement('div', { className: 'pwb-nav-scroll pwb-scroll-thin' },
          NAV_GROUPS.map((group) => React.createElement('div', { key: group.label, className: 'pwb-nav-group-wrap' },
            React.createElement('div', { className: 'pwb-nav-group' }, group.label),
            group.items.map(navButton),
          )),
        ),
        React.createElement('div', { className: 'pwb-nav-foot' },
          navButton(SETTINGS_ITEM),
        ),
      ),
      React.createElement('main', { className: 'pwb-main pwb-scroll-thin' },
        loading ? React.createElement('div', { className: 'pwb-empty' }, '加载中…') : page,
      ),
      React.createElement(Assistant, { hidden: !aiPanelOpen }),
    ),
  )
}

function Topbar({ onExit, onSearchNavigate, searchRef, narrow, collapsedRail, onToggleNav, aiPanelOpen, setAiPanelOpen }) {
  return React.createElement('div', { className: 'pwb-topbar', 'data-window-drag': '' },
    React.createElement(Button, {
      variant: 'ghost', size: 'sm', icon: 'menu',
      'aria-label': narrow ? '打开导航' : (collapsedRail ? '展开导航' : '折叠导航'),
      title: narrow ? (undefined) : (collapsedRail ? '展开导航' : '折叠导航'),
      onClick: onToggleNav,
    }),
    React.createElement('div', { className: 'pwb-logo' }, React.createElement('span', { className: 'dot' }), '个人工作台'),
    React.createElement(SearchBox, { inputRef: searchRef, onNavigate: onSearchNavigate }),
    React.createElement('div', { className: 'pwb-spacer' }),
    React.createElement(Button, { variant: aiPanelOpen ? 'primary' : 'ghost', size: 'sm', icon: 'spark', onClick: () => setAiPanelOpen(!aiPanelOpen), 'aria-pressed': aiPanelOpen }, '助手'),
    React.createElement(Button, { variant: 'ghost', size: 'sm', icon: 'back', onClick: onExit }, '返回 DSH'),
  )
}

function SearchBox({ inputRef, onNavigate }) {
  const { api } = useWorkbench()
  const [q, setQ] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const [result, setResult] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const wrapRef = React.useRef(null)

  React.useEffect(() => {
    if (q.trim().length < 2) { setResult(null); setLoading(false); return }
    setLoading(true)
    const t = setTimeout(async () => {
      try { setResult(await api.search(q)); } catch { setResult(null); } finally { setLoading(false) }
    }, 200)
    return () => clearTimeout(t)
  }, [q])

  React.useEffect(() => {
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  const pick = (it) => {
    setOpen(false); setQ(''); setResult(null)
    onNavigate(it.kind, it.id)
  }

  return React.createElement('div', { className: 'pwb-search-wrap', ref: wrapRef },
    React.createElement('div', { className: 'pwb-search', 'data-window-drag-exclude': '', onClick: () => { setOpen(true); inputRef.current?.focus() } },
      React.createElement(Icon, { name: 'search', size: 15 }),
      React.createElement('input', {
        ref: inputRef, className: 'pwb-search-input', value: q, placeholder: '搜索全部模块…',
        'aria-label': '搜索全部模块', autoComplete: 'off',
        onFocus: () => setOpen(true),
        onChange: (e) => { setQ(e.target.value); setOpen(true) },
        onKeyDown: (e) => { if (e.key === 'Escape') { setOpen(false); e.currentTarget.blur() } },
      }),
      React.createElement('span', { className: 'pwb-kbd', 'aria-hidden': 'true' }, '⌘K'),
    ),
    open && q.trim().length >= 1 ? React.createElement('div', { className: 'pwb-search-pop', 'data-window-drag-exclude': '' },
      q.trim().length < 2
        ? React.createElement('div', { className: 'pwb-search-hint' }, '输入至少两个字开始搜索')
        : loading && !result
          ? React.createElement('div', { className: 'pwb-search-hint' }, '搜索中…')
          : result && result.groups && result.groups.length
            ? result.groups.map((g) => React.createElement('div', { key: g.kind, className: 'pwb-search-group' },
                React.createElement('div', { className: 'pwb-search-kind' }, `${kindLabel(g.kind)} · ${g.count}`),
                g.items.slice(0, 6).map((it) => React.createElement('button', { key: it.id, type: 'button', className: 'pwb-search-item', onClick: () => pick(it) },
                  React.createElement('div', { className: 'pwb-search-item-title' }, it.title || '（无标题）'),
                  it.excerpt ? React.createElement('div', { className: 'pwb-search-item-sub' }, it.excerpt) : null,
                )),
              ))
            : React.createElement('div', { className: 'pwb-search-hint' }, result ? '没有匹配结果' : '搜索中…'),
    ) : null,
  )
}

function kindLabel(k) {
  return { task: '待办', event: '日程', goal: '目标', inspiration: '灵感', topic: '选题', material: '素材', article: '稿件', capture: '收集箱', log: '日志', platformPost: '派生稿', command: '指令', lab: '实验', decision: '决策', incubation: '孵化', library: '资料', style: '风格', aiRun: 'AI 记录' }[k] || k
}
