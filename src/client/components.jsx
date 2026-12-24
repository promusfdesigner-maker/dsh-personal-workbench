import React from 'react'

// 轻量线性图标（stroke，避免 emoji）。
// 每条 path 数据是一段完整的 SVG path `d`（可含多个子路径），整体由一个 <path> 渲染。
const PATHS = {
  today: 'M3 5h18v16H3z M3 9h18 M8 3v4 M16 3v4',
  inbox: 'M3 6h18l-2 12H5z M3 6l6 6h6l6-6',
  calendar: 'M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4',
  target: 'M12 20a8 8 0 100-16 8 8 0 000 16z M12 16a4 4 0 100-8 4 4 0 000 8z M12 12h.01',
  pen: 'M4 20l4-1L20 7l-3-3L5 16z M13 6l3 3',
  list: 'M8 6h12 M8 12h12 M8 18h12 M4 6h.01 M4 12h.01 M4 18h.01',
  chart: 'M4 20h16 M6 16v-5 M11 16V8 M16 16v-3',
  send: 'M22 2L11 13 M22 2l-7 20-4-9-9-4z',
  settings: 'M12 15a3 3 0 100-6 3 3 0 000 6z M19 12a7 7 0 00-.1-1l2-1.5-2-3.5-2.4 1a7 7 0 00-1.7-1L14.5 3h-5L9.2 6a7 7 0 00-1.7 1l-2.4-1-2 3.5L5 11a7 7 0 000 2l-2 1.5 2 3.5 2.4-1a7 7 0 001.7 1l.3 3h5l.3-3a7 7 0 001.7-1l2.4 1 2-3.5-2-1.5a7 7 0 00.1-1z',
  search: 'M11 19a8 8 0 100-16 8 8 0 000 16z M21 21l-4.3-4.3',
  plus: 'M12 5v14 M5 12h14',
  close: 'M18 6L6 18 M6 6l12 12',
  back: 'M19 12H5 M12 19l-7-7 7-7',
  check: 'M20 6L9 17l-5-5',
  chevron: 'M9 18l6-6-6-6',
  book: 'M4 19.5A2.5 2.5 0 016.5 17H20V4H6.5A2.5 2.5 0 004 6.5v13z M4 19.5A2.5 2.5 0 006.5 22H20',
  flask: 'M9 3h6 M10 3v5l-5 8a2 2 0 002 3h10a2 2 0 002-3l-5-8V3',
  decide: 'M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7z M9 12l2 2 4-4',
  bulb: 'M9 18h6 M10 21h4 M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z',
  library: 'M4 5h16v14H4z M8 9h8 M8 13h8',
  style: 'M12 3c2 5 7 5 7 10a7 7 0 11-14 0c0-5 5-5 7-10z',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18z M12 7v5l3 2',
  spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
  folder: 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  download: 'M12 3v12 M7 10l5 5 5-5 M4 21h16',
  upload: 'M12 21V9 M7 14l5-5 5 5 M4 3h16',
  trash: 'M4 7h16 M9 7V5h6v2 M6 7l1 13h10l1-13 M10 11v6 M14 11v6',
  stop: 'M7 7h10v10H7z',
  play: 'M7 5l12 7-12 7z',
  pause: 'M8 5v14 M16 5v14',
  dashboard: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  layout: 'M4 5h16v14H4z M4 10h16 M9 10v9',
  up: 'M12 19V5 M6 11l6-6 6 6',
  down: 'M12 5v14 M6 13l6 6 6-6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z M12 15a3 3 0 100-6 3 3 0 000 6z',
  eyeOff: 'M3 3l18 18 M10.6 6.2A9.8 9.8 0 0112 6c6.5 0 10 6 10 6a17 17 0 01-3 3.7 M6.8 7.5A17 17 0 002 12s3.5 7 10 7c1.2 0 2.3-.2 3.3-.5 M9.9 9.9a3 3 0 004.2 4.2',
  undo: 'M9 14L4 9l5-5 M4 9h10a6 6 0 010 12H8',
  arrowRight: 'M5 12h14 M13 6l6 6-6 6',
  refresh: 'M20 11a8 8 0 10-2.3 6.4 M20 4v7h-7',
  copy: 'M9 9h11v12H9z M5 15H4V3h11v2',
  heart: 'M12 20.5S4 15.5 4 9.8A4.4 4.4 0 0112 7a4.4 4.4 0 018 2.8c0 5.7-8 10.7-8 10.7z',
  link: 'M10 13a5 5 0 007.1 0l2-2a5 5 0 00-7.1-7.1l-1 1 M14 11a5 5 0 00-7.1 0l-2 2a5 5 0 007.1 7.1l1-1',
  quote: 'M7 7h4v4c0 3-1.5 5-4 6 M15 7h4v4c0 3-1.5 5-4 6',
  more: 'M5 12h.01 M12 12h.01 M19 12h.01',
}

export function Icon({ name, size = 16, className }) {
  const d = PATHS[name]
  return React.createElement('svg', {
    className, width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
  }, d ? React.createElement('path', { d }) : null)
}

export function Button({ children, variant, size, icon, className, type = 'button', ...rest }) {
  const cls = [
    'pwb-btn',
    variant === 'primary' ? 'primary' : '',
    variant === 'ghost' ? 'ghost' : '',
    variant === 'danger' ? 'danger' : '',
    size === 'sm' ? 'sm' : '',
    !children && icon ? 'icon-only' : '',
    className || '',
  ].filter(Boolean).join(' ')
  const props = { type, className: cls, ...rest }
  if (!props.title && props['aria-label']) props.title = props['aria-label']
  return React.createElement('button', props,
    icon ? React.createElement(Icon, { name: icon, size: size === 'sm' ? 14 : 15 }) : null,
    children,
  )
}

export function Field({ label, children, hint, ...rest }) {
  return React.createElement('div', { className: 'pwb-field' },
    label ? React.createElement('label', null, label) : null,
    children,
    hint ? React.createElement('div', { className: 'pwb-field-hint' }, hint) : null,
  )
}

export function Input(props) { return React.createElement('input', props) }
export function Textarea(props) { return React.createElement('textarea', props) }
export function Select({ options = [], ...rest }) {
  return React.createElement('select', rest, options.map((o) => React.createElement('option', { key: o.value, value: o.value }, o.label)))
}

export function Toggle({ checked, onChange, label }) {
  return React.createElement('label', { className: 'pwb-toggle' },
    React.createElement('input', { type: 'checkbox', checked: !!checked, onChange: (e) => onChange(e.target.checked) }),
    label ? React.createElement('span', { style: { fontSize: 14 } }, label) : null,
  )
}

export function Progress({ percent, label }) {
  const p = percent == null ? 0 : Math.min(100, Math.max(0, percent))
  return React.createElement('div', { className: 'pwb-row', style: { gap: 10 } },
    React.createElement('div', { className: 'pwb-bar' }, React.createElement('i', { style: { width: `${p}%` } })),
    React.createElement('span', { style: { fontSize: 13, color: 'var(--pwb-muted)', whiteSpace: 'nowrap' } }, label != null ? label : `${Math.round(p)}%`),
  )
}

export function Tag({ children, tone }) {
  const cls = ['pwb-tag', tone].filter(Boolean).join(' ')
  return React.createElement('span', { className: cls }, children)
}

export function Checkbox({ checked, onChange, label }) {
  return React.createElement('span', {
    className: 'pwb-check', 'data-on': checked ? '1' : '0', role: 'checkbox', 'aria-checked': checked ? 'true' : 'false',
    tabIndex: 0,
    onClick: (e) => { e.stopPropagation(); onChange(!checked) },
    onKeyDown: (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); onChange(!checked) } },
  }, checked ? React.createElement(Icon, { name: 'check', size: 12 }) : null)
}

export function Empty({ title, hint, children, compact }) {
  return React.createElement('div', { className: compact ? 'pwb-empty pwb-empty-compact' : 'pwb-empty' },
    title ? React.createElement('div', { className: 'big' }, title) : null,
    hint ? React.createElement('div', null, hint) : null,
    children,
  )
}

export function Modal({ title, onClose, children, footer, width }) {
  const dialogRef = React.useRef(null)
  React.useEffect(() => {
    const previous = document.activeElement
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose?.() } }
    window.addEventListener('keydown', onKey)
    // 让键盘用户进入对话框：优先聚焦第一个可交互控件
    const t = setTimeout(() => {
      const root = dialogRef.current
      if (!root) return
      const focusable = root.querySelector('input:not([type="hidden"]),textarea,select,button,[tabindex="0"]')
      if (focusable && !root.contains(document.activeElement)) { try { focusable.focus() } catch { /* ignore */ } }
    }, 0)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(t)
      if (previous && previous.focus && document.contains(previous)) { try { previous.focus() } catch { /* ignore */ } }
    }
  }, [onClose])
  return React.createElement('div', {
    className: 'pwb-modal-mask', 'data-window-drag-exclude': '',
    onClick: (e) => { if (e.target === e.currentTarget) onClose?.() },
  },
    React.createElement('div', { className: 'pwb-modal', ref: dialogRef, style: width ? { maxWidth: width } : undefined, role: 'dialog', 'aria-modal': 'true', 'aria-label': typeof title === 'string' ? title : undefined },
      React.createElement('div', { className: 'pwb-modal-head' },
        React.createElement('div', { className: 'pwb-h2' }, title),
        React.createElement(Button, { variant: 'ghost', size: 'sm', icon: 'close', 'aria-label': '关闭', onClick: onClose }),
      ),
      children,
      footer ? React.createElement('div', { className: 'pwb-modal-foot' }, footer) : null,
    ),
  )
}

export function ConfirmDialog({ title, message, onConfirm, onClose, confirmLabel = '确定', danger }) {
  return React.createElement(Modal, {
    title, onClose, width: 420,
    footer: [
      React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'),
      React.createElement(Button, { key: 'o', variant: danger ? 'danger' : 'primary', onClick: onConfirm }, confirmLabel),
    ],
  }, React.createElement('div', { style: { fontSize: 14, color: 'var(--pwb-muted)' } }, message))
}

export function fmtDate(key) {
  if (!key) return ''
  const [y, m, d] = String(key).split('-')
  return `${y}年${+m}月${+d}日`
}
