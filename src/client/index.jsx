import React from 'react'
import { createPortal } from 'react-dom'
import { WorkbenchRoot, WorkbenchSidebarIcon } from './App.jsx'

export const inject = ['slots', 'layout']

// 入口：DSH 左侧导航的「个人工作台」面板项（与「自媒体工作台」并列，互不复用）。
// 点击后宿主把 main 面板切到 personal-workbench；本插件监听面板状态，用
// createPortal 把全屏工作台挂到 document.body（脱离 shell.overlay 的 z-index 20
// 层叠上下文，位于宿主弹窗之上）。「返回 DSH」则恢复到进入前的面板。
export function apply(ctx) {
  const layout = ctx.get('layout')

  let active = false
  let prevPanel = null
  const listeners = new Set()
  const getSnapshot = () => active
  const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }
  const emit = () => { for (const fn of listeners) fn() }
  const readInfo = () => { try { return layout?.panelInfo?.getSnapshot?.() } catch { return null } }

  const sync = () => {
    const info = readInfo()
    if (!info) return
    const now = info.activePanelId === 'personal-workbench'
    if (!now) prevPanel = info.activePanelId ?? null
    if (now !== active) { active = now; emit() }
  }
  let offPanel = null
  try { offPanel = layout?.panelInfo?.subscribe?.(sync) } catch { /* ignore */ }
  sync()

  const exit = () => {
    try { layout.selectPanel(prevPanel ?? null) } catch { /* ignore */ }
  }

  ctx.effect(() => () => {
    try { offPanel?.() } catch { /* ignore */ }
    // 插件被禁用 / 卸载时，如果正停在工作台面板，则把主面板还给会话
    try {
      if (readInfo()?.activePanelId === 'personal-workbench') layout.selectPanel(null)
    } catch { /* ignore */ }
  }, 'personal-workbench: panel state')

  // 主面板占位（宿主要求 selectPanel 的 key 已注册；实际界面由 overlay 呈现）
  ctx.slots.inject('main', () => ctx.slots.register(
    { name: 'main', key: 'personal-workbench' },
    function WorkbenchMainPanel() { return null },
  ))

  // 左侧导航入口：与宿主其它入口一致的图标、字号与选中状态
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
    { name: 'sidebar.panellist', id: 'personal-workbench', order: 6, label: () => '个人工作台' },
    WorkbenchSidebarIcon,
  ))

  // 全屏工作台：由面板状态驱动
  ctx.slots.inject('shell.overlay', () => ctx.slots.register(
    { name: 'shell.overlay', id: 'personal-workbench', order: 60 },
    function PortalRoot() {
      const isActive = React.useSyncExternalStore(subscribe, getSnapshot)
      if (!isActive) return null
      return createPortal(React.createElement(WorkbenchRoot, { onExit: exit }), document.body)
    },
  ))
}
