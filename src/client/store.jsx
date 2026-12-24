import React from 'react'
import { api } from './api.js'

const Ctx = React.createContext(null)

export function WorkbenchProvider({ children }) {
  const [state, setState] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [aiStatus, setAiStatus] = React.useState({ available: false, model: null })
  const [toasts, setToasts] = React.useState([])
  const [proposal, setProposal] = React.useState(null)
  const [aiPanelOpen, setAiPanelOpen] = React.useState(false)

  const pushToast = React.useCallback((msg, kind = 'info') => {
    const id = Math.random().toString(36).slice(2)
    setToasts((t) => [...t, { id, msg, kind }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])

  const refresh = React.useCallback(async (silent) => {
    try {
      const s = await api.state()
      setState(s)
      setLoading(false)
      return s
    } catch (err) {
      if (!silent) pushToast(err.message, 'error')
      return state
    }
  }, [state])

  const refreshAi = React.useCallback(async () => {
    try { setAiStatus(await api.aiStatus()) } catch { setAiStatus({ available: false, model: null }) }
  }, [])

  React.useEffect(() => {
    refresh()
    refreshAi()
  }, [])

  // 让「label + 自绘 Checkbox」整行可点（点文字也能切换；点复选框自身由其 stopPropagation 处理）
  React.useEffect(() => {
    const onClick = (e) => {
      const t = e.target
      if (!t || !t.closest) return
      const label = t.closest('label.pwb-q-checkrow')
      if (!label) return
      if (t.closest('.pwb-check')) return
      const cb = label.querySelector('.pwb-check')
      if (cb) { e.preventDefault(); cb.click() }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // 执行一次变更后刷新
  const run = React.useCallback(async (fn, { successMsg } = {}) => {
    try {
      const res = await fn()
      await refresh(true)
      if (successMsg) pushToast(successMsg, 'success')
      return { ok: true, res }
    } catch (err) {
      pushToast(err.message, 'error')
      return { ok: false, error: err.message }
    }
  }, [refresh, pushToast])

  const value = { state, loading, aiStatus, refresh, refreshAi, run, toasts, pushToast, api, proposal, setProposal, aiPanelOpen, setAiPanelOpen }
  return React.createElement(Ctx.Provider, { value },
    children,
    React.createElement(Toasts, { toasts }),
  )
}

export function useWorkbench() { return React.useContext(Ctx) }

function Toasts({ toasts }) {
  return React.createElement('div', {
    style: { position: 'fixed', top: 64, left: '50%', transform: 'translateX(-50%)', zIndex: 2147482200, display: 'flex', flexDirection: 'column', gap: 8, pointerEvents: 'none' },
  }, toasts.map((t) => React.createElement('div', {
    key: t.id,
    style: { background: t.kind === 'error' ? 'var(--pwb-danger)' : 'var(--pwb-primary)', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 14, boxShadow: '0 4px 16px rgba(0,0,0,.2)', maxWidth: 360 },
  }, t.msg)))
}
