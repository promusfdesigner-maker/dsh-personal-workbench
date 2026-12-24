import React from 'react'
import { useWorkbench } from '../store.jsx'
import { Icon, Button, Tag, Modal, Input, Textarea, Select, Field, Empty, Toggle } from '../components.jsx'
import { api } from '../api.js'
import { DailyQuoteSettings, AiLetterSettings, TimezoneSettings } from '../quote-library.jsx'

export function SettingsPage({ navigate }) {
  const { state, run, refresh, pushToast } = useWorkbench()
  const s = state?.settings || {}
  const [importData, setImportData] = React.useState(null)
  const [backups, setBackups] = React.useState([])
  const [recycle, setRecycle] = React.useState(null)
  const [automationEdit, setAutomationEdit] = React.useState(null)

  const set = (patch) => run(() => api.saveSettings(patch), { successMsg: '已保存' })

  React.useEffect(() => { api.backups().then((r) => setBackups(r.items || [])).catch(() => {}) }, [state])

  // 从首页/资料库「调整偏好」跳转时定位到每日一言设置
  React.useEffect(() => {
    try {
      const f = localStorage.getItem('pwb.settingsFocus')
      if (!f) return
      localStorage.removeItem('pwb.settingsFocus')
      setTimeout(() => { const el = document.getElementById(f === 'dailyQuote' ? 'pwb-settings-daily' : f); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' }) }, 100)
    } catch { /* ignore */ }
  }, [])

  const doBackup = async () => { await run(() => api.backup('manual'), { successMsg: '已备份' }); api.backups().then((r) => setBackups(r.items || [])) }
  const doRestore = async (name) => {
    if (!confirm(`恢复备份 ${name}？将先自动备份当前数据。`)) return
    await run(() => api.restore(name), { successMsg: '已恢复' })
    refresh()
  }
  const doExport = async () => {
    const r = await api.exportData()
    const blob = new Blob([JSON.stringify(r, null, 2)], { type: 'application/json' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'personal-workbench-backup.json'; a.click()
  }
  const doImport = async () => {
    const res = await run(() => api.importPreview(importData))
    if (res.ok && confirm(`将导入数据（${JSON.stringify(res.res.preview.counts)}），当前数据会自动备份。确认？`)) {
      await run(() => api.importConfirm(importData), { successMsg: '已导入' })
      setImportData(null)
      refresh()
    }
  }

  const automations = state?.automations || []

  return React.createElement('div', { className: 'pwb-section' },
    React.createElement('h1', { className: 'pwb-h1' }, '设置'),
    React.createElement('p', { className: 'pwb-sub' }, '数据本地优先，可完整备份与恢复；备份不包含凭据。'),

    React.createElement('div', { className: 'pwb-card', style: { marginBottom: 12 } },
      React.createElement('div', { className: 'pwb-h2' }, '外观与偏好'),
      React.createElement('div', { className: 'pwb-grid cols-2' },
        React.createElement(SettingRow, { label: '主题' }, React.createElement(Select, { value: s.theme || 'system', onChange: (e) => set({ theme: e.target.value }), options: [['system', '跟随系统'], ['light', '浅色'], ['dark', '深色']].map(([v, l]) => ({ value: v, label: l })) })),
        React.createElement(SettingRow, { label: '每周起始日' }, React.createElement(Select, { value: String(s.weekStart ?? 1), onChange: (e) => set({ weekStart: +e.target.value }), options: [['1', '周一'], ['0', '周日']].map(([v, l]) => ({ value: v, label: l })) })),
        React.createElement(SettingRow, { label: '应用内提醒' }, React.createElement(Toggle, { checked: s.remindersEnabled !== false, onChange: (v) => set({ remindersEnabled: v }) })),
      ),
      React.createElement('div', { className: 'pwb-h3', style: { marginTop: 12 } }, '快捷记录快捷键：Cmd/Ctrl + K（全局，工作台内可用）'),
    ),

    React.createElement('div', { className: 'pwb-card', style: { marginBottom: 12, scrollMarginTop: 12 }, id: 'pwb-settings-daily' },
      React.createElement('div', { className: 'pwb-h2' }, '每日一言'),
      React.createElement('p', { className: 'pwb-q-tiny', style: { margin: '-2px 0 8px' } }, '首页日期下方的本地每日一言。默认开启；可在此设置显示开关、主题、署名与来源，也可到个人资料库管理语录、导入导出。'),
      React.createElement(DailyQuoteSettings, { navigate }),
    ),

    React.createElement('div', { className: 'pwb-card', style: { marginBottom: 12, scrollMarginTop: 12 }, id: 'pwb-settings-ai-letter' },
      React.createElement('div', { className: 'pwb-h2' }, 'AI 寄语'),
      React.createElement('p', { className: 'pwb-q-tiny', style: { margin: '-2px 0 8px' } }, '可选的个性化每日寄语，默认关闭。仅在你明确开启并授权来源后才会调用模型；未授权时不读取、不发送。'),
      React.createElement(AiLetterSettings),
    ),

    React.createElement('div', { className: 'pwb-card', style: { marginBottom: 12, scrollMarginTop: 12 }, id: 'pwb-settings-timezone' },
      React.createElement('div', { className: 'pwb-h2' }, '时区'),
      React.createElement('p', { className: 'pwb-q-tiny', style: { margin: '-2px 0 8px' } }, '影响每日一言的自然日切换、展示历史与记录日期。默认跟随系统。'),
      React.createElement(TimezoneSettings),
    ),

    React.createElement('div', { className: 'pwb-card', style: { marginBottom: 12 } },
      React.createElement('div', { className: 'pwb-h2' }, 'AI 上下文与授权'),
      React.createElement('div', { className: 'pwb-grid cols-2' },
        Object.entries({ includeTasks: '任务', includeEvents: '日程', includeGoals: '目标', includeInspirations: '灵感', includeMaterials: '素材', includeArticles: '稿件' }).map(([k, l]) => React.createElement(SettingRow, { key: k, label: `允许 AI 引用${l}` },
          React.createElement(Toggle, { checked: s.aiContext?.[k] !== false, onChange: (v) => set({ aiContext: { ...(s.aiContext || {}), [k]: v } }) })),
        )),
    ),

    React.createElement('div', { className: 'pwb-card', style: { marginBottom: 12 } },
      React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
        React.createElement('div', { className: 'pwb-h2', style: { margin: 0 } }, '自动化'),
        React.createElement(Button, { size: 'sm', icon: 'plus', onClick: () => setAutomationEdit({ name: '', trigger: 'daily', instruction: '', outputTo: 'log' }) }, '新建'),
      ),
      automations.length === 0 ? React.createElement(Empty, { hint: '配置晨间建议、晚间总结、每周复盘等（默认关闭，需手动启用）。' }) :
        automations.map((a) => React.createElement('div', { key: a.id, className: 'pwb-item', style: { alignItems: 'center' } },
          React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { className: 'title' }, a.name), React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, `${triggerLabel(a.trigger)} · ${a.outputTo === 'log' ? '写入日志' : '写入收集箱'}`)),
          React.createElement(Toggle, { checked: a.enabled, onChange: (v) => run(() => api.update('automations', a.id, { enabled: v })) }),
          React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'play', onClick: () => run(() => api.runAutomation(a.id), { successMsg: '已运行' }) }),
          React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'settings', onClick: () => setAutomationEdit(a) }),
        )),
    ),

    React.createElement('div', { className: 'pwb-card' },
      React.createElement('div', { className: 'pwb-h2' }, '数据管理'),
      React.createElement('div', { className: 'pwb-row', style: { gap: 8, marginBottom: 12 } },
        React.createElement(Button, { icon: 'download', onClick: doBackup }, '立即备份'),
        React.createElement(Button, { icon: 'upload', onClick: doExport }, '导出 JSON'),
        React.createElement(Button, { icon: 'upload', onClick: () => setImportData('{}') }, '导入 JSON'),
        React.createElement(Button, { icon: 'trash', variant: 'ghost', onClick: async () => { await api.recycle(); setRecycle('refresh') } }, '回收站'),
      ),
      backups.length ? React.createElement('div', null,
        React.createElement('div', { className: 'pwb-h3' }, '备份列表（最多保留 20 份，自动备份随变更生成）'),
        backups.slice(0, 10).map((b) => React.createElement('div', { key: b.name, className: 'pwb-item', style: { alignItems: 'center' } },
          React.createElement('div', { style: { flex: 1, fontSize: 13 } }, b.name),
          React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'back', onClick: () => doRestore(b.name) }, '恢复'),
        )),
      ) : null,
    ),

    importData ? React.createElement(ImportModal, { data: importData, onClose: () => setImportData(null), onImport: doImport, setData: setImportData }) : null,
    recycle ? React.createElement(RecycleModal, { onClose: () => setRecycle(null) }) : null,
    automationEdit ? React.createElement(AutomationModal, { automation: automationEdit, onClose: () => setAutomationEdit(null), onSave: async (body, id) => { if (id) await run(() => api.update('automations', id, body)); else await run(() => api.create('automations', body)); setAutomationEdit(null) } }) : null,
  )
}

function SettingRow({ label, children }) {
  return React.createElement('div', { className: 'pwb-row', style: { justifyContent: 'space-between' } },
    React.createElement('span', { style: { fontSize: 14 } }, label), children)
}

function triggerLabel(t) { return { daily: '每天', weekly: '每周', monthly: '每月', inbox_reminder: '收集箱提醒', goal_deviation: '目标偏离提醒', decision_review: '决策回顾' }[t] || t }

function ImportModal({ data, setData, onImport, onClose }) {
  const [text, setText] = React.useState(data)
  return React.createElement(Modal, { title: '导入数据', onClose, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => { try { setData(JSON.parse(text)); onImport() } catch { alert('JSON 解析失败') } } }, '预览并导入')] },
    React.createElement(Textarea, { rows: 12, value: text, onChange: (e) => setText(e.target.value), placeholder: '粘贴导出的 JSON…' }),
  )
}

function RecycleModal({ onClose }) {
  const { state, run, refresh } = useWorkbench()
  const items = state?.recycle || []
  return React.createElement(Modal, { title: '回收站', onClose, footer: [React.createElement(Button, { key: 'e', variant: 'danger', size: 'sm', onClick: async () => { if (confirm('清空回收站（永久删除）？')) { await run(() => api.emptyRecycle()); refresh() } } }, '清空')] },
    items.length === 0 ? React.createElement(Empty, { hint: '回收站是空的。' }) :
      items.map((r) => React.createElement('div', { key: r.recycleId, className: 'pwb-item', style: { alignItems: 'center' } },
        React.createElement('div', { style: { flex: 1 } }, React.createElement('div', { className: 'title' }, r.object?.title || r.object?.text || r.object?.name || '（无标题）'), React.createElement(Tag, { tone: 'gray' }, kindLabel(r.kind))),
        React.createElement(Button, { size: 'sm', variant: 'ghost', onClick: () => run(() => api.restoreRecycled(r.recycleId), { successMsg: '已恢复' }) }, '恢复'),
        React.createElement(Button, { size: 'sm', variant: 'ghost', icon: 'trash', onClick: () => { if (confirm('永久删除？')) run(() => api.purgeRecycled(r.recycleId)) } }),
      )),
  )
}

function kindLabel(k) { return { tasks: '待办', events: '日程', goals: '目标', inspirations: '灵感', topics: '选题', materials: '素材', articles: '稿件', captures: '收集箱', libraryItems: '资料', styles: '风格', labs: '实验', decisions: '决策', incubations: '孵化', platformPosts: '派生稿', commands: '指令' }[k] || k }

function AutomationModal({ automation, onSave, onClose }) {
  const [a, setA] = React.useState(() => ({ name: automation.name || '', trigger: automation.trigger || 'daily', instruction: automation.instruction || '', outputTo: automation.outputTo || 'log', scheduleHour: automation.schedule?.hour ?? 8 }))
  return React.createElement(Modal, { title: automation.id ? '编辑自动化' : '新建自动化', onClose, footer: [React.createElement(Button, { key: 'c', variant: 'ghost', onClick: onClose }, '取消'), React.createElement(Button, { key: 'o', variant: 'primary', onClick: () => onSave({ name: a.name, trigger: a.trigger, instruction: a.instruction, outputTo: a.outputTo, schedule: { hour: a.scheduleHour } }, automation.id) }, '保存')] },
    React.createElement(Field, { label: '名称' }, React.createElement(Input, { autoFocus: true, value: a.name, onChange: (e) => setA({ ...a, name: e.target.value }), style: { width: '100%' } })),
    React.createElement('div', { className: 'pwb-field-row' },
      React.createElement(Field, { label: '触发' }, React.createElement(Select, { value: a.trigger, onChange: (e) => setA({ ...a, trigger: e.target.value }), options: [['daily', '每天'], ['weekly', '每周'], ['monthly', '每月'], ['inbox_reminder', '收集箱提醒'], ['goal_deviation', '目标偏离提醒'], ['decision_review', '决策回顾']].map(([v, l]) => ({ value: v, label: l })) })),
      React.createElement(Field, { label: '触发时间（小时）' }, React.createElement(Input, { type: 'number', value: a.scheduleHour, onChange: (e) => setA({ ...a, scheduleHour: +e.target.value }) })),
      React.createElement(Field, { label: '输出位置' }, React.createElement(Select, { value: a.outputTo, onChange: (e) => setA({ ...a, outputTo: e.target.value }), options: [['log', '写入日志'], ['capture', '写入收集箱']].map(([v, l]) => ({ value: v, label: l })) })),
    ),
    React.createElement(Field, { label: '指令说明' }, React.createElement(Textarea, { rows: 2, value: a.instruction, onChange: (e) => setA({ ...a, instruction: e.target.value }) })),
    React.createElement('div', { style: { fontSize: 12, color: 'var(--pwb-muted)' } }, '自动化只生成本地草稿；批量修改、删除、外发需另行确认。宿主关闭时无法运行，下次启动补跑当前周期。'),
  )
}
