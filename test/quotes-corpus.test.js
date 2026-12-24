import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BUILTIN_QUOTES, QUOTE_CORPUS_META } from '../src/host/quotes-builtin.js'

const han = (s) => [...String(s)].filter((c) => /\p{Script=Han}/u.test(c)).length
const norm = (s) => String(s).replace(/[\s\u3000]/g, '').replace(/[“”「」『』"、，。；：！？,.!?;:]/g, '')
const TOPICS = ['growth', 'wisdom', 'philosophy', 'psychology', 'eastern', 'history', 'literature', 'business', 'efficiency', 'healing']
const SOURCE_HOSTS = ['zh.wikisource.org']

test('内置语料 ≥365 条且正文去重', () => {
  assert.ok(Array.isArray(BUILTIN_QUOTES))
  assert.ok(BUILTIN_QUOTES.length >= 365, `实际 ${BUILTIN_QUOTES.length} 条，不足 365`)
  assert.equal(new Set(BUILTIN_QUOTES.map((q) => q.id)).size, BUILTIN_QUOTES.length)
  assert.equal(new Set(BUILTIN_QUOTES.map((q) => norm(q.text))).size, BUILTIN_QUOTES.length)
})

test('正文为 10–50 个汉字且有真实出处与署名', () => {
  for (const q of BUILTIN_QUOTES) {
    const n = han(q.text)
    assert.ok(n >= 10 && n <= 50, `${q.id} 汉字数 ${n}: ${q.text}`)
    assert.ok(q.author && q.work && q.section && q.signature, `${q.id} 缺少作者/作品/篇章/署名`)
    assert.equal(q.type, 'classic')
    assert.ok(!/待核|pending|placeholder|临时占位/i.test(JSON.stringify(q)))
    assert.ok(/^https:\/\/zh\.wikisource\.org\/wiki\//.test(q.sourceUrl), `${q.id} 来源链接无效`)
    assert.ok(SOURCE_HOSTS.some((h) => q.sourceUrl.includes(h)))
    assert.ok(['text-exact', 'manual-check'].includes(q.verification), `${q.id} 核验状态异常`)
    if (q.verification === 'manual-check') assert.equal(q.sourceFile, 'xunzi')
    assert.ok(q.sourceNote && q.sourceNote.length > 10)
  }
})

test('10 个主题均有覆盖且每个标签合法', () => {
  const counts = {}
  for (const q of BUILTIN_QUOTES) {
    assert.ok(Array.isArray(q.topics) && q.topics.length >= 1 && q.topics.length <= 3, `${q.id} 主题数量异常`)
    for (const t of q.topics) { assert.ok(TOPICS.includes(t), `${q.id} 未知主题 ${t}`); counts[t] = (counts[t] || 0) + 1 }
  }
  for (const t of TOPICS) assert.ok((counts[t] || 0) >= 15, `主题 ${t} 仅 ${counts[t] || 0} 条`)
  assert.equal(QUOTE_CORPUS_META.count, BUILTIN_QUOTES.length)
})

test('语料全部可追溯到公版诗词典籍且未使用改写/网络名言', () => {
  const allowed = new Set(['lunyu', 'mengzi', 'daodejing', 'daxue', 'zhongyong', 'caigentan', 'ymy', 'sunzi', 'shijing', 'tang', 'qianjia', 'songci', 'chuci', 'guwen_sel', 'xunzi'])
  for (const q of BUILTIN_QUOTES) assert.ok(allowed.has(q.sourceFile), `${q.id} 来源 ${q.sourceFile} 不在公版清单`)
  assert.ok(new Set(BUILTIN_QUOTES.map((q) => q.sourceFile)).size >= 12)
  // 不出现“佚名/网络”作者或常见网络伪名言
  assert.ok(!BUILTIN_QUOTES.some((q) => /网络|网友|佚名（网络）/.test(q.author)))
  assert.ok(!BUILTIN_QUOTES.some((q) => /你若安好|岁月静好|世界以痛吻我|生活不止眼前的苟且/.test(q.text)))
})
