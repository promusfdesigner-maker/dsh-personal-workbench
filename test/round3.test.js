import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, readFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Readable } from 'node:stream'
process.env.DSH_HOME = mkdtempSync(join(tmpdir(), 'pwb-r3-home-'))
const { Store } = await import('../src/host/store.js')
const quotes = await import('../src/host/quotes.js')
const journal = await import('../src/host/journal.js')
const creation = await import('../src/host/creation.js')
const backup = await import('../src/host/backup.js')
const { createHandler } = await import('../src/host/http.js')

const TZ = 'Asia/Shanghai'
const D0 = '2026-12-24T04:00:00Z' // 12:00 Asia/Shanghai
function newStore(prefix = 'pwb-r3-') {
  const root = mkdtempSync(join(tmpdir(), prefix))
  const s = new Store(root)
  s.read().settings.timezone = TZ
  s.read().settings.timezoneAuto = false
  return s
}
const han = (s) => [...s].filter((c) => /\p{Script=Han}/u.test(c)).length

test('每日一言：默认开启、首次抽取并持久化、同日重复读取稳定、重启一致', async () => {
  const root = mkdtempSync(join(tmpdir(), 'pwb-persist-'))
  const s1 = new Store(root); s1.read().settings.timezone = TZ
  const a = quotes.getToday(s1.read(), { now: D0 }); s1.commit()
  assert.equal(a.enabled, true)
  assert.ok(a.quote && a.quote.text && han(a.quote.text) >= 10)
  assert.ok(a.quoteDetail && a.quoteDetail.signature)
  assert.equal(quotes.getToday(s1.read(), { now: D0 }).quote.id, a.quote.id)
  const s2 = new Store(root)
  const b = quotes.getToday(s2.read(), { now: D0 })
  assert.equal(b.quote.id, a.quote.id)
  assert.equal(b.round.total >= 365, true)
})

test('每日一言：手动换一句立即生效、持久、计数进本轮；候选耗尽前不重复', () => {
  const s = newStore(); const db = s.read()
  db.settings.dailyQuote = { ...quotes.dailySettings(db), includeBuiltin: false, includeCustom: true, favoritesOnly: false, topics: [] }
  for (const t of ['甲句第一句测试内容齐全。', '乙句第二句测试内容齐全。', '丙句第三句测试内容齐全。']) quotes.createCustomQuote(db, { text: t, author: '测试' })
  const ids = new Set()
  const first = quotes.getToday(db, { now: D0, rng: () => 0.42 })
  ids.add(first.quote.id); assert.equal(first.manual, false)
  for (let i = 0; i < 2; i++) { const n = quotes.nextDaily(db, { now: D0, rng: () => 0.42 }); assert.ok(!ids.has(n.quote.id), '一轮内不应重复'); ids.add(n.quote.id); assert.equal(n.manual, true) }
  assert.equal(ids.size, 3)
  assert.equal(db.quoteDecks[0].round, 1)
  const wrap = quotes.nextDaily(db, { now: D0, rng: () => 0.42 })
  assert.notEqual(wrap.quote.id, [...ids][2]); assert.equal(wrap.manual, true)
  assert.equal(db.quoteDecks[0].round, 2)
  assert.equal(quotes.getToday(db, { now: D0 }).quote.id, wrap.quote.id)
  assert.ok(quotes.historyList(db).items.length >= 3); assert.ok(db.quoteHistory.length >= 3)
})

test('每日一言：单条候选允许重复；无候选明确返回 empty 且不偷放宽偏好', () => {
  const s = newStore(); const db = s.read()
  db.settings.dailyQuote = { ...quotes.dailySettings(db), includeBuiltin: false, includeCustom: true, favoritesOnly: false, topics: [] }
  const q = quotes.createCustomQuote(db, { text: '唯有这一句测试候选内容。', author: '测试' })
  const a = quotes.getToday(db, { now: D0 })
  assert.equal(a.quote.id, q.quote.id)
  const b = quotes.nextDaily(db, { now: D0 })
  assert.equal(b.quote.id, q.quote.id)
  quotes.deleteQuote(db, q.quote.id)
  const c = quotes.getToday(db, { now: D0 })
  assert.equal(c.quote, null); assert.equal(c.empty, true)
  db.quoteDecks = []
  assert.throws(() => quotes.nextDaily(db, { now: D0 }), /没有符合当前偏好/)
  // 建一条不匹配主题的语录：仍不能放宽
  quotes.createCustomQuote(db, { text: '这是一条治愈主题之外的测试语录。', author: '测试', topics: ['healing'] })
  db.settings.dailyQuote.topics = ['business']
  assert.equal(quotes.getToday(db, { now: D0 }).quote, null)
})

test('每日一言：偏好变化保留仍合格者，否则重抽；关闭不展示但保留记录', () => {
  const s = newStore(); const db = s.read()
  db.settings.dailyQuote = { ...quotes.dailySettings(db), includeBuiltin: false, includeCustom: true, favoritesOnly: false, topics: [] }
  const q1 = quotes.createCustomQuote(db, { text: '第一条成长主题测试语录。', author: '甲', topics: ['growth'] })
  quotes.createCustomQuote(db, { text: '第二条商业主题测试语录。', author: '乙', topics: ['business'] })
  const cur = quotes.getToday(db, { now: D0, rng: () => 0.1 }); assert.ok(cur.quote)
  db.settings.dailyQuote.topics = [cur.quote.id === q1.quote.id ? 'growth' : 'business']
  quotes.reconcileToday(db, { now: D0 }); assert.equal(quotes.getToday(db, { now: D0 }).quote.id, cur.quote.id)
  db.settings.dailyQuote.topics = [cur.quote.id === q1.quote.id ? 'business' : 'growth']
  quotes.reconcileToday(db, { now: D0 })
  const next = quotes.getToday(db, { now: D0 }); assert.ok(next.quote && next.quote.id !== cur.quote.id)
  db.settings.dailyQuote.enabled = false
  const off = quotes.getToday(db, { now: D0 }); assert.equal(off.quote, null); assert.equal(off.enabled, false)
  assert.ok(db.quoteDaily.some((d) => d.date === off.date))
  db.settings.dailyQuote.enabled = true
  assert.equal(quotes.getToday(db, { now: D0 }).quote.id, next.quote.id)
})

test('每日一言：按设置时区自然日切换；跨当地零点换新句；记录独立', () => {
  const s = newStore(); const db = s.read()
  db.settings.timezone = TZ; db.settings.timezoneAuto = false
  const before = quotes.getToday(db, { now: '2026-12-24T15:59:00Z', rng: () => 0.2 }) // 23:59 上海
  const after = quotes.getToday(db, { now: '2026-12-24T16:00:00Z', rng: () => 0.2 }) // 00:00 上海（12-25）
  assert.equal(before.date, '2026-12-24'); assert.equal(after.date, '2026-12-25')
  assert.notEqual(after.quote.id, before.quote.id)
  db.settings.timezone = 'America/New_York'
  const ny = quotes.getToday(db, { now: '2026-12-24T16:00:00Z', rng: () => 0.2 })
  assert.equal(ny.date, '2026-12-24')
  assert.equal(db.quoteDaily.filter((d) => d.date === '2026-12-24').length, 1)
})

test('每日一言：收藏一键切换与 persisted；取消收藏不删除感悟/灵感', () => {
  const s = newStore(); const db = s.read()
  const t = quotes.getToday(db, { now: D0 })
  const r = journal.saveReflection(db, { quoteId: t.quote.id, content: '收藏测试的感悟内容。' })
  const insp = journal.createInspirationFromQuote(db, { quoteId: t.quote.id, reflectionIds: [r.reflection.id], idempotencyKey: 'fav-k', title: '收藏测试' })
  const f = quotes.setFavorite(db, t.quote.id, true, { now: D0 })
  assert.equal(f.favorite, true); assert.ok(f.favoriteAt)
  assert.equal(quotes.getQuote(db, t.quote.id).favorite, true)
  assert.equal(quotes.setFavorite(db, t.quote.id, false).favorite, false)
  assert.equal(quotes.setFavorite(db, t.quote.id).favorite, true)
  assert.ok(db.reflections.some((x) => x.id === r.reflection.id)); assert.ok(db.inspirations.some((x) => x.id === insp.inspirationId))
  assert.equal(journal.quoteDetail(db, t.quote.id).favorite, true)
})

test('个人语录：新增/校验/修改/删除进回收站并保留感悟灵感副本，恢复可再出现', () => {
  const s = newStore(); const db = s.read()
  assert.throws(() => quotes.createCustomQuote(db, { text: '   ' }), /正文|不能为空/)
  const c = quotes.createCustomQuote(db, { text: '自己写的一句测试语录。', author: '我', work: '随笔', topics: ['growth'] })
  assert.equal(c.ok, true)
  const id = c.quote.id
  const up = quotes.updateCustomQuote(db, id, { text: '修改后的自定义测试语录。', topics: ['wisdom'] })
  assert.equal(up.quote.text, '修改后的自定义测试语录。')
  const r = journal.saveReflection(db, { quoteId: id, content: '针对自定义语录的感悟。' })
  const insp = journal.createInspirationFromQuote(db, { quoteId: id, reflectionIds: [r.reflection.id], idempotencyKey: 'custom-k', title: '自定义来源' })
  const del = quotes.deleteQuote(db, id)
  assert.equal(del.hidden, true); assert.ok(del.recycled)
  assert.equal(quotes.getQuote(db, id), null)
  assert.ok(db.reflections.some((x) => x.id === r.reflection.id))
  assert.ok(db.inspirations.some((x) => x.id === insp.inspirationId))
  const restored = backup.restoreRecycled(db, del.recycled)
  assert.equal(restored.ok, true)
  assert.equal(quotes.getQuote(db, id).text, '修改后的自定义测试语录。')
})

test('灵感转入：只保存原句不选感悟；幂等；重复提示 ALREADY_CONVERTED；明确另建', () => {
  const s = newStore(); const db = s.read()
  const day = quotes.getToday(db, { now: D0 })
  const k = journal.createInspirationFromQuote(db, { quoteId: day.quote.id, reflectionIds: [], idempotencyKey: 'only-q', title: '只存原句', content: '只存原句正文' })
  assert.equal(k.created, true)
  const insp = db.inspirations.find((x) => x.id === k.inspirationId)
  assert.equal(insp.origin, 'daily-quote')
  assert.equal(insp.quoteId, day.quote.id)
  assert.equal(insp.sourceQuote.text, day.quote.text)
  assert.equal(insp.sourceReflections.length, 0)
  assert.equal(insp.myThoughts, '')
  const replay = journal.createInspirationFromQuote(db, { quoteId: day.quote.id, reflectionIds: [], idempotencyKey: 'only-q' })
  assert.equal(replay.created, false); assert.equal(replay.alreadyExists, true); assert.equal(replay.inspirationId, k.inspirationId)
  assert.equal(db.inspirations.length, 1)
  const dup = journal.createInspirationFromQuote(db, { quoteId: day.quote.id, reflectionIds: [], idempotencyKey: 'new-key' })
  assert.equal(dup.ok, false); assert.equal(dup.code, 'ALREADY_CONVERTED'); assert.equal(dup.existing.id, k.inspirationId)
  const another = journal.createInspirationFromQuote(db, { quoteId: day.quote.id, reflectionIds: [], idempotencyKey: 'new-key-2', allowDuplicate: true })
  assert.equal(another.created, true); assert.equal(db.inspirations.length, 2)
  assert.throws(() => journal.createInspirationFromQuote(db, { quoteId: day.quote.id, reflectionIds: [], idempotencyKey: '' }), /幂等键/)
})

test('灵感转入：带入明确选中的多条感悟；引用与我的思考分开；来源快照在源改/删后保留；应用差异才更新', () => {
  const s = newStore(); const db = s.read()
  const day = quotes.getToday(db, { now: D0 })
  const r1 = journal.saveReflection(db, { quoteId: day.quote.id, content: '第一条真实感悟：跑步时愿意慢慢加里程。' }).reflection
  const r2 = journal.saveReflection(db, { quoteId: day.quote.id, content: '第二条真实感悟：写文章时总想一次写好。' }).reflection
  const pv = journal.previewInspiration(db, { quoteId: day.quote.id, reflectionIds: [r1.id] })
  assert.equal(pv.reflections.length, 1); assert.equal(pv.alreadyConverted, false)
  assert.ok(pv.defaults.title.startsWith('第一条'));
  const out = journal.createInspirationFromQuote(db, { quoteId: day.quote.id, reflectionIds: [r1.id], idempotencyKey: 'one-of-two', title: pv.defaults.title, content: pv.defaults.content, tags: ['励志成长'] })
  const insp = db.inspirations.find((x) => x.id === out.inspirationId)
  assert.equal(insp.sourceReflections.length, 1)
  assert.ok(insp.myThoughts.includes('第一条真实感悟')); assert.ok(!insp.myThoughts.includes('第二条'))
  assert.ok(insp.myThoughts.includes('—— 记录于'))
  assert.ok(insp.content.includes('第一条')); assert.ok(!insp.content.includes(day.quote.text))
  assert.ok(db.reflections.find((x) => x.id === r1.id).inspirationIds.includes(insp.id))
  assert.ok(!db.reflections.find((x) => x.id === r2.id).inspirationIds.length)
  // 修改源感悟
  journal.updateReflection(db, r1.id, { content: '第一条真实感悟（修订）：跑步让我学会耐心。' })
  let o = journal.inspirationOrigin(db, insp.id)
  assert.equal(o.reflections[0].status, 'changed'); assert.equal(o.changed, true)
  assert.ok(insp.myThoughts.includes('跑步时愿意慢慢加里程')) // 不自动覆盖
  // 仅转过 r1 时：选择另一组（r2 / 空）不应被标为已转过；同一组 r1 才标已转过
  assert.equal(journal.previewInspiration(db, { quoteId: day.quote.id, reflectionIds: [r1.id] }).alreadyConverted, true)
  assert.equal(journal.previewInspiration(db, { quoteId: day.quote.id, reflectionIds: [r2.id] }).alreadyConverted, false)
  assert.equal(journal.previewInspiration(db, { quoteId: day.quote.id, reflectionIds: [] }).alreadyConverted, false)
  const ap = journal.applyOriginUpdates(db, insp.id, { reflectionIds: [r1.id] })
  assert.deepEqual(ap.applied, [r1.id])
  assert.ok(insp.myThoughts.includes('跑步让我学会耐心'))
  assert.ok(insp.myThoughts.includes('第一条真实感悟（修订）'))
  assert.equal(journal.inspirationOrigin(db, insp.id).changed, false)
  // 删除源感悟：快照保留；灵感仍可读
  journal.deleteReflection(db, r1.id)
  o = journal.inspirationOrigin(db, insp.id)
  assert.equal(o.reflections[0].status, 'deleted'); assert.equal(o.reflections[0].recycled, true)
  assert.ok(insp.sourceQuote.text); assert.ok(insp.sourceReflections[0].content.includes('跑步'))
  // 删除灵感不影响源感悟（再建一条关联另一条感悟）
  const out2 = journal.createInspirationFromQuote(db, { quoteId: day.quote.id, reflectionIds: [r2.id], idempotencyKey: 'r2', title: '第二篇' })
  backup.softDelete(db, 'inspirations', out2.inspirationId)
  assert.ok(db.reflections.some((x) => x.id === r2.id))
  assert.ok(db.reflections.find((x) => x.id === r2.id).inspirationIds.includes(out2.inspirationId))
})

test('感悟：草稿自动保存/续写/转正；空白拒绝；同句多条；编辑只改正文；clientKey 幂等', () => {
  const s = newStore(); const db = s.read()
  const day = quotes.getToday(db, { now: D0 })
  const d = journal.saveDraft(db, { quoteId: day.quote.id, content: '草稿内容', clientUpdatedAt: 'x' }, { now: D0 })
  assert.equal(d.ok, true); assert.ok(d.draft.id); assert.equal(journal.listDrafts(db, day.quote.id).length, 1)
  const blank = journal.saveDraft(db, { quoteId: day.quote.id, content: '   ' })
  assert.equal(blank.empty, true); assert.equal(journal.listDrafts(db, day.quote.id).length, 0)
  const d2 = journal.saveDraft(db, { quoteId: day.quote.id, content: '续写草稿' })
  assert.throws(() => journal.saveReflection(db, { quoteId: day.quote.id, content: '  ' }), /不能为空/)
  const a = journal.saveReflection(db, { quoteId: day.quote.id, content: '同句第一条正式感悟。', draftId: d2.draft.id, clientKey: 'ck-1' }, { now: '2026-12-24T05:00:00Z' })
  assert.equal(a.created, true)
  const replay = journal.saveReflection(db, { quoteId: day.quote.id, content: '同句第一条正式感悟。', clientKey: 'ck-1' })
  assert.equal(replay.created, false); assert.equal(replay.replayed, true)
  assert.equal(journal.listDrafts(db, day.quote.id).length, 0)
  const b = journal.saveReflection(db, { quoteId: day.quote.id, content: '同句第二条正式感悟。' }, { now: '2026-12-24T06:00:00Z' })
  assert.notEqual(a.reflection.id, b.reflection.id)
  const list = journal.listReflections(db, { quoteId: day.quote.id })
  assert.equal(list.total, 2)
  assert.ok(list.items.every((x) => x.createdAt && x.updatedAt && x.quoteReflectionCount === 2))
  const edited = journal.updateReflection(db, a.reflection.id, { content: '第一条已编辑。' }, { now: '2026-12-24T07:00:00Z' })
  assert.equal(edited.reflection.content, '第一条已编辑。'); assert.equal(edited.reflection.quoteId, day.quote.id)
  assert.ok(edited.reflection.updatedAt > edited.reflection.createdAt)
  assert.equal(journal.quoteDetail(db, day.quote.id).reflections.length, 2)
  const del = journal.deleteReflection(db, a.reflection.id)
  assert.ok(del.recycleId)
  assert.equal(journal.restoreReflection(db, del.recycleId).reflection.id, a.reflection.id)
  // 未收藏也可见
  assert.equal(journal.listReflections(db, { q: '第二条' }).total, 1)
})

function mockCtx({ text = '今天先完成一件小事，再慢慢往前走。', delay = 0, fail = false, calls = [] } = {}) {
  return {
    get(name) {
      if (name === 'llm') return {
        async prepareCall() {
          return {
            config: {},
            stream(params) {
              calls.push(params)
              return (async function* () {
                if (delay) await new Promise((r) => setTimeout(r, delay))
                if (fail) throw new Error('模型服务错误')
                yield { type: 'text-delta', text }
                yield { type: 'finish', reason: { kind: 'stop' } }
              })()
            },
          }
        },
      }
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'mock', model: 'm1' }) }
      return null
    },
  }
}

test('AI 寄语：默认关闭零调用；无授权来源零调用；私人日记默认不发送；授权后才进入事实', async () => {
  const s = newStore(); const db = s.read(); const calls = []
  const ctx = mockCtx({ calls })
  let r = await journal.generateLetter(db, ctx, { now: D0 })
  assert.equal(r.code, 'DISABLED'); assert.equal(calls.length, 0)
  db.settings.aiLetter = { enabled: true, sources: { goals: true, tasks: true, logs: true, journal: false }, rangeDays: 7 }
  db.logs.push({ date: '2026-12-24', summary: '完成一份方案', feelings: '今天有点焦虑', insights: '要早点休息' })
  let context = journal.buildLetterContext(db, db.settings.aiLetter, '2026-12-24')
  assert.ok(context.facts.workLogs); assert.equal(context.facts.privateJournal, undefined)
  assert.ok(!JSON.stringify(context.facts).includes('有点焦虑'))
  db.settings.aiLetter.sources.journal = true
  context = journal.buildLetterContext(db, db.settings.aiLetter, '2026-12-24')
  assert.ok(JSON.stringify(context.facts).includes('有点焦虑'))
  r = await journal.generateLetter(db, ctx, { now: D0 })
  assert.equal(r.ok, true); assert.equal(r.status, 'done'); assert.equal(calls.length, 1)
  assert.ok(calls[0].messages[0].content[0].text.includes('有点焦虑'))
  db.settings.aiLetter = { enabled: true, sources: { goals: false, tasks: false, logs: false, journal: false }, rangeDays: 7 }
  calls.length = 0
  r = await journal.generateLetter(db, ctx, { now: D0 })
  assert.equal(r.code, 'NO_SOURCE'); assert.equal(calls.length, 0)
})

test('AI 寄语：同天缓存不重复调用；手动换句不触发且可恢复；关闭撤回；迟到响应不覆盖', async () => {
  const s = newStore(); const db = s.read(); const calls = []
  db.settings.aiLetter = { enabled: true, sources: { goals: true }, rangeDays: 7 }
  const ctx = mockCtx({ calls, delay: 25 })
  const r1 = await journal.generateLetter(db, ctx, { now: D0 })
  assert.equal(r1.ok, true); assert.equal(calls.length, 1)
  const [d] = db.quoteDaily
  assert.equal(d.manual, false)
  const today = quotes.getToday(db, { now: D0 })
  assert.equal(today.engine, 'ai'); assert.equal(today.aiLetter.text, r1.letter.text)
  const r2 = await journal.generateLetter(db, ctx, { now: D0 })
  assert.equal(r2.cached, true); assert.equal(calls.length, 1)
  // 手动换句：不调模型；展示降级为本地，但仍能找回缓存寄语
  const next = quotes.nextDaily(db, { now: D0, rng: () => 0.3 })
  assert.equal(calls.length, 1); assert.equal(next.engine, 'local'); assert.equal(next.aiLetter, null)
  // 寄语绑定原句：换了新句后，旧句寄语不再显示、也不能恢复到新句上
  const st = journal.letterStatus(db, today.date); assert.equal(st.status, 'idle'); assert.equal(st.letter, null)
  assert.throws(() => journal.restoreLetter(db, today.date), /没有可恢复/)
  // 用户手动换回原句后，可恢复原句已缓存的 AI 寄语（不重新调用模型）
  db.quoteDaily.find((x) => x.date === today.date).quoteId = today.quote.id
  db.quoteDaily.find((x) => x.date === today.date).quote = quotes.quoteSnapshot(today.quote)
  db.quoteDaily.find((x) => x.date === today.date).manual = true
  assert.equal(journal.letterStatus(db, today.date).status, 'done')
  const restored = journal.restoreLetter(db, today.date)
  assert.equal(restored.ok, true); assert.equal(quotes.getToday(db, { now: D0 }).engine, 'ai'); assert.equal(calls.length, 1)
  // 关闭 → 撤回缓存，迟到的结果不展示
  db.settings.aiLetter.enabled = false
  journal.onLetterSettingsChanged(db, { ...db.settings.aiLetter, enabled: true }, db.settings.aiLetter)
  assert.equal(quotes.getToday(db, { now: D0 }).aiLetter, null)
  assert.equal(journal.latestLetter(db, today.date), null)
  assert.equal(db.aiLetters.filter((l) => l.status === 'done').length, 0)
})

test('AI 寄语：超时/模型失败回退本地不阻塞；授权变化使旧缓存失效；迟到跨手动换句被丢弃', async () => {
  const s = newStore(); const db = s.read()
  db.settings.aiLetter = { enabled: true, sources: { tasks: true }, rangeDays: 7 }
  const ctx = mockCtx({ delay: 120 })
  const r = await journal.generateLetter(db, ctx, { now: D0, timeoutMs: 15 })
  assert.equal(r.ok, false); assert.equal(r.status, 'failed'); assert.equal(r.code, 'TIMEOUT'); assert.equal(r.fallbackLocal, true)
  assert.equal(quotes.getToday(db, { now: D0 }).engine, 'local')
  assert.equal(db.aiLetters.at(-1).status, 'failed')
  // 授权变化撤销旧缓存
  db.settings.aiLetter = { enabled: true, sources: { goals: true }, rangeDays: 7 }
  journal.onLetterSettingsChanged(db, { enabled: true, sources: { tasks: true }, rangeDays: 7 }, db.settings.aiLetter)
  // 迟到守卫：开始生成 → 手动换句 → 模型返回
  let release; const gate = new Promise((res) => { release = res })
  let called = false
  const ctx2 = {
    get(name) {
      if (name === 'llm') return { async prepareCall() { return { config: {}, stream() { called = true; return (async function* () { await gate; yield { type: 'text-delta', text: '迟到的寄语内容不应展示。' }; yield { type: 'finish', reason: { kind: 'stop' } } })() } } } }
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'mock', model: 'm1' }) }
      return null
    },
  }
  const p = journal.generateLetter(db, ctx2, { now: D0, timeoutMs: 5000 })
  while (!called) await new Promise((r) => setTimeout(r, 5))
  const manual = quotes.nextDaily(db, { now: D0, rng: () => 0.6 })
  assert.equal(manual.manual, true)
  release()
  const late = await p
  assert.equal(late.ok, false); assert.equal(late.status, 'stale'); assert.equal(quotes.getToday(db, { now: D0 }).aiLetter, null)
})

test('AI 解读：只发送明确选中的语录/感悟/材料；未授权不读日记；模型不可用明确报错且零调用', async () => {
  const s = newStore(); const db = s.read()
  const day = quotes.getToday(db, { now: D0 })
  const r1 = journal.saveReflection(db, { quoteId: day.quote.id, content: '选中的真实感悟。' }).reflection
  journal.saveReflection(db, { quoteId: day.quote.id, content: '未选中的私密感悟。' })
  db.logs.push({ date: '2026-12-24', feelings: '私密日记内容XYZ', insights: '不应发送' })
  db.libraryItems.push({ id: 'li1', title: '明确选中的材料', content: '材料正文ABC' })
  const calls = []
  const ctx = mockCtx({ calls, text: '## 原意\n分析正文' })
  const out = await journal.interpretQuote(db, ctx, { quoteId: day.quote.id, reflectionIds: [r1.id], materialIds: ['li1'] })
  assert.equal(out.ok, true); assert.equal(calls.length, 1)
  const prompt = calls[0].messages[0].content[0].text
  assert.ok(prompt.includes('选中的真实感悟')); assert.ok(!prompt.includes('未选中的私密感悟'))
  assert.ok(prompt.includes('明确选中的材料')); assert.ok(!prompt.includes('私密日记内容XYZ'))
  assert.ok(!JSON.stringify(out.sent).includes('未选中的私密感悟'))
  const noModel = await journal.interpretQuote(db, { get: () => null }, { quoteId: day.quote.id, reflectionIds: [r1.id] })
  assert.equal(noModel.ok, false); assert.equal(noModel.code, 'UNAVAILABLE')
  await assert.rejects(() => journal.interpretQuote(db, ctx, { quoteId: 'nope' }), /找不到/)
})

test('备份恢复：完整导出再导入保留每日一言/感悟/灵感及其回链；导入后新集合齐全', () => {
  const s = newStore(); const db = s.read()
  const day = quotes.getToday(db, { now: D0 })
  quotes.setFavorite(db, day.quote.id, true)
  const r = journal.saveReflection(db, { quoteId: day.quote.id, content: '备份恢复测试感悟。' }).reflection
  const insp = journal.createInspirationFromQuote(db, { quoteId: day.quote.id, reflectionIds: [r.id], idempotencyKey: 'bk-1', title: '备份灵感' })
  const ex = backup.exportData(db)
  assert.equal(ex.data.reflections.length, 1)
  const root2 = mkdtempSync(join(tmpdir(), 'pwb-import-'))
  const s2 = new Store(root2); s2.read().settings.timezone = TZ
  const res = backup.importData(s2.read(), ex)
  assert.equal(res.ok, true); assert.ok(res.backupCreated)
  const db2 = s2.read()
  assert.equal(db2.schemaVersion, 2); assert.ok(Array.isArray(db2.quotes)); assert.equal(db2.reflections.length, 1)
  assert.ok(db2.inspirations.some((x) => x.id === insp.inspirationId && x.sourceQuote.quoteId === day.quote.id))
  assert.ok(db2.reflections[0].inspirationIds.includes(insp.inspirationId))
  assert.equal(quotes.getQuote(db2, day.quote.id).favorite, true)
  s2.commit()
  const s3 = new Store(root2)
  assert.equal(quotes.getToday(s3.read(), { now: D0 }).quote.id, day.quote.id)
})

test('存储：v1 升级补集合与默认值、保留显式时区、写迁移前快照；损坏文件保留备份并提示', () => {
  const root = mkdtempSync(join(tmpdir(), 'pwb-mig-'))
  mkdirSync(root, { recursive: true })
  const old = { schemaVersion: 1, settings: { timezone: 'Asia/Shanghai', theme: 'dark' }, tasks: [{ id: 't1', title: '旧任务' }], goals: [] }
  writeFileSync(join(root, 'store.json'), JSON.stringify(old))
  const s = new Store(root)
  const db = s.read()
  assert.equal(db.schemaVersion, 2); assert.equal(db.settings.timezone, 'Asia/Shanghai'); assert.equal(db.settings.timezoneAuto, false)
  assert.equal(db.settings.theme, 'dark'); assert.equal(db.tasks[0].id, 't1')
  for (const k of ['quotes', 'quoteMeta', 'quoteDaily', 'quoteDecks', 'quoteHistory', 'reflections', 'reflectionDrafts', 'aiLetters']) assert.ok(Array.isArray(db[k]), k)
  assert.equal(db.settings.dailyQuote.enabled, true); assert.equal(db.settings.aiLetter.enabled, false)
  const snaps = readdirSync(join(root, 'backups')).filter((f) => f.startsWith('pre-migration-v1-'))
  assert.equal(snaps.length, 1)
  assert.equal(JSON.parse(readFileSync(join(root, 'backups', snaps[0]), 'utf8')).schemaVersion, 1)
  // 损坏文件
  const root2 = mkdtempSync(join(tmpdir(), 'pwb-corrupt-'))
  writeFileSync(join(root2, 'store.json'), '{not json')
  const s2 = new Store(root2); const db2 = s2.read()
  assert.match(db2._recoverNotice, /损坏/)
  assert.ok(readdirSync(root2).some((f) => f.startsWith('store.json.corrupt-')))
  assert.equal(db2.schemaVersion, 2)
})

// ---- HTTP 层 ----
function makeResponse() {
  const res = { statusCode: 200, headers: {}, headersSent: false, chunks: [] }
  res.setHeader = (k, v) => { res.headers[k] = v }
  res.writeHead = (s) => { res.statusCode = s }
  res.end = (c) => { if (c !== undefined) res.chunks.push(String(c)); res.headersSent = true }
  return res
}
async function call(handler, method, url, body, ctx) {
  const req = Readable.from(body === undefined ? [] : [Buffer.from(JSON.stringify(body))])
  req.method = method; req.url = url
  const res = makeResponse()
  await handler(req, res, 'test')
  const text = res.chunks.join('')
  return { status: res.statusCode, body: text ? JSON.parse(text) : null }
}

test('HTTP：严格设置校验 + 每日一言设置生效 + AI 寄语授权撤回', async () => {
  const s = newStore(); const db = s.read(); const calls = []
  const ctx = { workbench: { store: s }, get: mockCtx({ calls }).get }
  const handler = createHandler(ctx)
  let r = await call(handler, 'PUT', '/personal-workbench/api/settings', { theme: 'neon' }, ctx)
  assert.equal(r.status, 400); assert.equal(s.read().settings.theme !== 'neon', true)
  r = await call(handler, 'PUT', '/personal-workbench/api/settings', { timezoneAuto: false, timezone: 'Not/AZone' }, ctx)
  assert.equal(r.status, 400); assert.equal(s.read().settings.timezone, TZ)
  // 每周起始日固定周一：旧值 0 不能把月历改为周日起始
  r = await call(handler, 'PUT', '/personal-workbench/api/settings', { weekStart: 0 }, ctx)
  assert.equal(r.status, 400); assert.equal(s.read().settings.weekStart, 1)
  r = await call(handler, 'PUT', '/personal-workbench/api/settings', { weekStart: 1 }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.settings.weekStart, 1)
  r = await call(handler, 'PUT', '/personal-workbench/api/settings', { dailyQuote: { enabled: false } }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.settings.dailyQuote.enabled, false); assert.equal(r.body.daily.enabled, false)
  r = await call(handler, 'PUT', '/personal-workbench/api/settings', { dailyQuote: { enabled: true, topics: ['nope'] } }, ctx)
  assert.equal(r.status, 400); assert.equal(s.read().settings.dailyQuote.enabled, false)
  r = await call(handler, 'PUT', '/personal-workbench/api/settings', { dailyQuote: { enabled: true } }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.daily.enabled, true); assert.ok(r.body.daily.quote)
  // 开启 AI 寄语 + 授权 → 生成
  r = await call(handler, 'PUT', '/personal-workbench/api/settings', { aiLetter: { enabled: true, sources: { goals: true, tasks: false, logs: false, journal: false }, rangeDays: 7 } }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.settings.aiLetter.enabled, true)
  assert.equal(calls.length, 0) // 仅授权不会立即调用
  r = await call(handler, 'GET', '/personal-workbench/api/ai/letter', undefined, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.configured, true); assert.equal(r.body.status, 'idle')
  r = await call(handler, 'POST', '/personal-workbench/api/ai/letter', {}, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.ok, true); assert.equal(calls.length, 1)
  r = await call(handler, 'PUT', '/personal-workbench/api/settings', { aiLetter: { enabled: false, sources: {}, rangeDays: 7 } }, ctx)
  assert.equal(r.status, 200)
  assert.equal(quotes.getToday(s.read()).aiLetter, null)
  assert.equal(s.read().aiLetters.filter((l) => l.status === 'done').length, 0)
})

test('HTTP：每日一言/收藏/感悟/转灵感全链路 + 幂等 + 链接', async () => {
  const s = newStore(); const db = s.read()
  const ctx = { workbench: { store: s }, get: () => null }
  const handler = createHandler(ctx)
  let r = await call(handler, 'GET', '/personal-workbench/api/quotes/today', undefined, ctx)
  assert.equal(r.status, 200); const q = r.body.quote; assert.ok(q)
  r = await call(handler, 'POST', `/personal-workbench/api/quotes/${q.quoteId}/favorite`, { favorite: true }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.favorite, true)
  assert.ok(s.read().quoteDaily.length === 1)
  r = await call(handler, 'GET', '/personal-workbench/api/quotes/library?scope=favorite', undefined, ctx)
  assert.equal(r.status, 200); assert.ok(r.body.items.some((x) => x.id === q.quoteId))
  r = await call(handler, 'GET', `/personal-workbench/api/quotes/${q.quoteId}/detail`, undefined, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.quoteExists, true); assert.equal(r.body.favorite, true)
  r = await call(handler, 'POST', '/personal-workbench/api/reflections', { quoteId: q.quoteId, content: 'HTTP 测试感悟：慢慢来。' }, ctx)
  assert.equal(r.status, 200); const rf = r.body.reflection; assert.ok(rf.id)
  r = await call(handler, 'POST', '/personal-workbench/api/reflections', { quoteId: q.quoteId, content: '   ' }, ctx)
  assert.equal(r.status, 400)
  r = await call(handler, 'PUT', `/personal-workbench/api/reflections/${rf.id}`, { content: 'HTTP 测试感悟：已修改。' }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.reflection.content, 'HTTP 测试感悟：已修改。')
  r = await call(handler, 'POST', '/personal-workbench/api/inspirations/from-quote/preview', { quoteId: q.quoteId, reflectionIds: [rf.id] }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.defaults.title, 'HTTP 测试感悟：已修改。'); assert.equal(r.body.alreadyConverted, false)
  const body = { quoteId: q.quoteId, reflectionIds: [rf.id], idempotencyKey: 'http-k1', title: r.body.defaults.title, content: r.body.defaults.content, tags: r.body.defaults.tags }
  r = await call(handler, 'POST', '/personal-workbench/api/inspirations/from-quote', body, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.created, true); const iid = r.body.inspirationId
  r = await call(handler, 'POST', '/personal-workbench/api/inspirations/from-quote', body, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.created, false); assert.equal(r.body.alreadyExists, true); assert.equal(r.body.inspirationId, iid)
  r = await call(handler, 'POST', '/personal-workbench/api/inspirations/from-quote', { ...body, idempotencyKey: 'http-k2' }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.ok, false); assert.equal(r.body.code, 'ALREADY_CONVERTED')
  r = await call(handler, 'GET', `/personal-workbench/api/inspirations/${iid}/origin`, undefined, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.sourceQuote.quoteId, q.quoteId); assert.equal(r.body.reflections[0].status, 'same')
  r = await call(handler, 'PUT', `/personal-workbench/api/reflections/${rf.id}`, { content: '再次修改的感悟。' }, ctx)
  assert.equal(r.status, 200)
  r = await call(handler, 'GET', `/personal-workbench/api/inspirations/${iid}/origin`, undefined, ctx)
  assert.equal(r.body.changed, true); assert.equal(r.body.reflections[0].status, 'changed')
  r = await call(handler, 'POST', `/personal-workbench/api/inspirations/${iid}/origin/apply`, { reflectionIds: [rf.id] }, ctx)
  assert.equal(r.status, 200); assert.equal(r.body.origin.changed, false)
  r = await call(handler, 'DELETE', `/personal-workbench/api/reflections/${rf.id}`, undefined, ctx)
  assert.equal(r.status, 200); assert.ok(r.body.recycleId); assert.equal(r.body.linked[0].id, iid)
  const recId = r.body.recycleId
  r = await call(handler, 'GET', `/personal-workbench/api/inspirations/${iid}/origin`, undefined, ctx)
  assert.equal(r.body.reflections[0].status, 'deleted')
  r = await call(handler, 'POST', `/personal-workbench/api/recycle/${recId}/restore`, undefined, ctx)
  assert.equal(r.status, 200)
  r = await call(handler, 'GET', `/personal-workbench/api/reflections?quoteId=${q.quoteId}`, undefined, ctx)
  assert.equal(r.body.total, 1)
  r = await call(handler, 'GET', `/personal-workbench/api/quotes/${q.quoteId}/detail`, undefined, ctx)
  assert.equal(r.body.reflections.length, 1); assert.ok(r.body.reflections[0].inspirationIds.includes(iid))
  r = await call(handler, 'GET', '/personal-workbench/api/state', undefined, ctx)
  assert.ok(Array.isArray(r.body.quotes)); assert.ok(Array.isArray(r.body.reflections)); assert.ok(Array.isArray(r.body.quoteTopics))
})

test('HTTP：保存失败 503 并回滚内存，不出现“界面已保存而磁盘没有”', async () => {
  const s = newStore(); const db = s.read(); const ctx = { workbench: { store: s }, get: () => null }
  const handler = createHandler(ctx)
  const beforeTime = db.settings.timezone
  s._persist = () => false
  let r = await call(handler, 'PUT', '/personal-workbench/api/settings', { timezoneAuto: true, timezone: '' }, ctx)
  assert.equal(r.status, 503); assert.equal(r.body.ok, false); assert.equal(r.body.code, 'STORE_WRITE_FAILED')
  assert.equal(s.read().settings.timezone, beforeTime)
  assert.equal(s.read().settings.timezoneAuto, false)
  s._persist = () => false
  r = await call(handler, 'POST', '/personal-workbench/api/reflections', { quoteId: quotes.getToday(s.read(), { now: D0 }).quote.id, content: '不应留下' }, ctx)
  assert.equal(r.status, 503)
  assert.ok(!s.read().reflections.some((x) => x.content === '不应留下'))
})

test('HTTP：非法 JSON/非法 id/未知接口的清晰错误', async () => {
  const s = newStore(); const ctx = { workbench: { store: s }, get: () => null }
  const handler = createHandler(ctx)
  let r = await call(handler, 'GET', '/personal-workbench/api/nope', undefined, ctx)
  assert.equal(r.status, 404)
  r = await call(handler, 'POST', '/personal-workbench/api/quotes/not-exist/favorite', { favorite: true }, ctx)
  assert.equal(r.status, 404)
  r = await call(handler, 'PUT', '/personal-workbench/api/reflections/nope', { content: 'x' }, ctx)
  assert.equal(r.status, 404)
})

test('语录库 JSON：导出不含感悟；导入先预览（新增/重复/冲突/无效），确认后才写入并恢复收藏', () => {
  const s = newStore(); const db = s.read()
  const day = quotes.getToday(db, { now: D0 })
  quotes.setFavorite(db, day.quote.id, true)
  const cu = quotes.createCustomQuote(db, { text: '我会在清晨写下三件重要的事。', author: '我', work: '晨间随笔', topics: ['efficiency'], sourceUrl: 'https://example.com/a' })
  journal.saveReflection(db, { quoteId: cu.quote.id, content: '绝对不能导出的私密感悟内容。' })
  const ex = quotes.exportQuotes(db)
  assert.equal(ex.includesPrivateReflections, false)
  assert.equal(ex.quotes.length, 2)
  assert.ok(!JSON.stringify(ex).includes('绝对不能导出的私密感悟'))
  assert.ok(ex.quotes.some((x) => x.type === 'custom' && x.text === cu.quote.text && x.enabled === true))
  assert.ok(ex.quotes.some((x) => x.type === 'classic' && x.favorite === true && x.id === day.quote.id && x.text === day.quote.text))
  // 目标库尚未有这些语录
  const s2 = newStore(); const db2 = s2.read(); db2.settings.dailyQuote.enabled = false
  const before = db2.quotes.length
  const p = quotes.previewImport(db2, ex)
  assert.equal(db2.quotes.length, before) // 预览不写入
  assert.equal(p.add.length, 1); assert.equal(p.favoriteBuiltin.length, 1); assert.equal(p.duplicate.length, 0); assert.equal(p.conflict.length, 0)
  const conf = quotes.confirmImport(db2, ex)
  assert.equal(conf.ok, true); assert.equal(conf.imported, 1); assert.equal(conf.favoriteBuiltinRestored, 1)
  const imported = db2.quotes.find((x) => x.text === cu.quote.text)
  assert.ok(imported); assert.equal(imported.author, '我'); assert.equal(imported.work, '晨间随笔'); assert.deepEqual(imported.topics, ['efficiency'])
  assert.equal(quotes.getQuote(db2, day.quote.id).favorite, true)
  // 再次预览：自定义为重复，内置收藏仍可恢复收藏（幂等）
  const p2 = quotes.previewImport(db2, ex)
  assert.equal(p2.add.length, 0); assert.equal(p2.duplicate.length, 1); assert.equal(p2.favoriteBuiltin.length, 1)
  // 冲突/无效/文件内重复
  const rows = [
    { text: cu.quote.text, author: '冒名', work: '晨间随笔', topics: ['efficiency'] },
    { text: '   ' },
    { text: '主题未知的测试语录。', topics: ['nope'] },
    { text: '同一文件里重复出现的一句测试语录。', author: '甲', topics: ['wisdom'] },
    { text: '同一文件里重复出现的一句测试语录。', author: '甲', topics: ['wisdom'] },
    { text: '标为公版但没有出处的杜撰句子。', type: 'classic', author: '佚名' },
  ]
  const p3 = quotes.previewImport(db2, rows)
  assert.equal(p3.add.length, 1); assert.equal(p3.duplicate.length, 1); assert.equal(p3.conflict.length, 2); assert.equal(p3.invalid.length, 2)
  assert.equal(p3.summary.total, 6)
})
