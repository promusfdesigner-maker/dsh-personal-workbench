// 个人工作台 · 宿主入口
// 通过公开扩展接口（webServer 路由 + llm 服务）实现，不改动宿主核心。
import { Store } from './src/host/store.js'
import { createHandler } from './src/host/http.js'
import { attachAutoBackup } from './src/host/backup.js'
import { dueAutomations, runAutomation, getAutomation } from './src/host/phase3.js'
import { aiAvailable, callModel, defaultSelection } from './src/host/ai.js'

export const name = 'personal-workbench'

export default {
  inject: ['webServer', 'connection'],
  apply(ctx, config = {}) {
    const store = new Store(config.dataRoot)
    const workbench = { store, aiAvailable, callModel, defaultSelection }
    // 供路由处理器访问
    ctx.provide?.('workbench', workbench)
    ctx.workbench = workbench

    const disposers = []

    // HTTP 接口（同源、需登录；来源检查由宿主浏览器信任栅栏承担）
    const offRoute = ctx.effect(() => ctx.webServer.register({
      kind: 'prefix',
      path: '/personal-workbench',
      auth: 'required',
      handler: createHandler(ctx),
    }), 'personal-workbench: route')
    disposers.push(offRoute)

    // 自动备份（本地优先，不含凭据）
    const offBackup = ctx.effect(() => attachAutoBackup(store, { intervalMs: Number(config.autoBackupMs) || 5 * 60 * 1000, threshold: Number(config.autoBackupThreshold) || 30 }), 'personal-workbench: auto-backup')
    disposers.push(offBackup)

    // 自动化：宿主运行时按分钟检查到期项（宿主关闭时无法运行，启动后补跑当前周期）
    const offTimer = ctx.effect(() => {
      let lastMinute = ''
      const check = () => {
        try {
          const db = store.read()
          const due = dueAutomations(db)
          for (const a of due) runAutomation(db, a)
          if (due.length) store.commit()
        } catch (err) {
          console.warn('[personal-workbench] automation tick:', err?.message)
        }
      }
      check()
      const t = setInterval(check, 60 * 1000)
      return () => clearInterval(t)
    }, 'personal-workbench: automation-timer')
    disposers.push(offTimer)

    return () => { for (const d of disposers) d?.() }
  },
}
