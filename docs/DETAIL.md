# 个人工作台 · 产品详情

> 版本 v1.2.0（2026-12-24）。一个每天用来安排工作、创作内容和推进个人目标的一站式工作台；数据本地优先，AI 能力复用 DSH 已授权的模型服务。
> 操作步骤见 [usage.md](usage.md)；版本变更见 [CHANGELOG.md](../CHANGELOG.md)。

## 1. 产品定位与原则

个人工作台把「今天做什么」「想法往哪儿走」「目标推进到哪」放在同一处：

- **今天**：三件最重要的事、今日待办、接下来日程、昨日遗留、目标摘要、快速记录；**日期行有一句每日一言**。
- **每日一言 → 个人感悟 → 灵感池 → 选题 → 大纲 → 稿件**：让「读到一句有触动的话」可以顺手记下，并在愿意时发展成文章，而不是强迫每一步都创作。
- **目标与复盘**：目标树、进度回算、工作日志、数据洞察、内容日历。

设计原则：

1. **本地优先**：阅读、收藏、记录、草稿、检索、导入导出、备份恢复都不依赖网络或模型。
2. **一个动作只做一件事**：「保存感悟」不建灵感、不调模型；「转为灵感」才创建灵感；AI 写入一律经提案确认。
3. **私人内容边界清晰**：引用原文、用户真实经历、AI 分析/离线规则分别展示与存储；AI 默认不读私人记录；未授权内容不发送。
4. **不丢、不串、不误覆盖**：稳定 ID 关联、草稿/感悟绑定原句、来源快照不可变、差异需明确确认才更新、写入失败回滚并报错。
5. **安静地融入首页**：每日一言只是一行文字与署名，不抢日期/状态/今天三件事的布局与操作。

## 2. 信息架构

| 区域 | 页面 / 视图 |
| --- | --- |
| 日常工作 | 今天（含每日一言、模块布局、详情抽屉、感悟编辑）、收集箱、日程与待办 |
| 内容创作 | 创作中心（灵感池 → 选题看板 → 写作）、内容日历 |
| 目标与复盘 | 目标与计划、工作日志、数据洞察、快捷指令 |
| 资料与工具 | 个人资料库（资料库 / 风格档案 / **每日一言** / **我的感悟**）、项目实验室、决策记录、想法孵化器 |
| 设置 | 外观与偏好、**每日一言**、**AI 寄语**、**时区**、AI 上下文与授权、数据管理（备份/导入/回收站）等 |

每日一言相关入口：首页日期行（及首页「布局」开关）、首页详情抽屉、资料库「每日一言」、资料库「我的感悟」、设置三个新区块、创作中心灵感详情「来源追溯」、DSH 助手提案面板「来源追溯」、写作页「来源追溯」。

## 2.1 月历与「今天」页优化（v1.2.0）

### 月历（日程与待办 → 月）

- **周一开始**：星期栏固定 `一、二、三、四、五、六、日`；`monthGrid(anchor)` 以周一为第 0 列（`(getDay()+6)%7`）计算首日偏移，前后补 `null` 空格排满整周。2026-12-01 周二 → 第一行第二列；12-06 周日 → 第一行最后；12-07 周一 → 第二行第一列；12-24 周四 → 第 4 内容行第 4 列（0 基 col 3）。月历只有该月日期格，点击格子打开的日期详情与格内日期一一对应。
- **每周起始日**：固定为周一；设置页只读显示「周一（月历与周视图固定从周一开始）」，`settings.weekStart` 在 `migrate()` 统一归为 1，`PUT /api/settings` 只接受 1（传 0 返回 400）。
- **按自然月翻页**：`addMonthsKey(k,n)` / `shiftMonthKey(anchor,selected,n)` 以目标年月 1 日为基准，保留选中日号并钳制到目标月最后一天（1/31 → 2/28 或闰年 2/29；再翻 → 3/28，不跳月）。左按钮 `上个月`（`title`/`aria-label`），右按钮 `下个月`；两侧为镜像线性箭头；`今天` 回到当前年月并定位当天。日/周视图保留 ±1 天 / ±7 天。
- **导航状态**：`anchor` 表示当前浏览日，`selectedDate` 表示选中日；翻月仅改这两个浏览状态，不写入任何事项；`loadRange` 带请求序号守卫，旧请求返回时若序号不是最新则丢弃；范围键变化时先清空旧范围事件，避免旧数据短暂显示。无并发写/不改 `tasks/events` 时间、重复规则、截止日期。
- **月历层次与交互**：
  - 日期数字 14px/600 主文字；日程标题 13px/600 `--pwb-primary-strong` 深松绿，前置圆点；待办标题 13px/500 `--pwb-task-ink` 深蓝灰，前置方框；时间/全天 12px/400 `--pwb-muted`；「还有 N 项」和「＋ 新增」提示 12px/400 中性色。
  - 默认最多显示 2 条；更多通过 `还有 N 项` 按钮在格内展开全部，展开后显示 `收起`；不撑乱其他单元格。空日期默认只显示日期，`:hover` / `:focus-visible` / `:focus-within` 才显示「＋ 新增」，`@media (hover:none)` 常显；触屏点整格/日期进入详情。
  - 长标题单行省略（`.pwb-day-line-text` ellipsis），行 `title` 含完整标题与时间，点击事项打开完整编辑弹窗；格子点击打开当天详情。
  - ≤1200px 时时间/状态换到标题下一行；标题标记（圆点/方框）与标题同一行，不与时间错位。
  - 颜色变量 `--pwb-task-ink` 在浅色 `#4D6278`、深色 `#AFC3D6`；形状 + 颜色双重区分类型，不只靠颜色。

### 「今天」页模块操作

- 每个模块的同一操作只保留标题栏右侧一处，空状态只渲染 `EmptyRow` 文本，不再渲染重复按钮：
  - 今日待办：`全部待办`、`＋ 新增待办`；接下来的日程：`＋ 新增日程`；继续上次工作：`打开已有稿件`、`＋ 新建稿件`；目标摘要：`＋ 新建目标`；今天三件事：`选择/更换`；昨日遗留：`查看全部待办`。
- `EmptyRow` 组件只接受 `text`，从渲染结构上消除重复（不是 CSS 隐藏）。窄窗标题栏 `.pwb-module-head` / `.pwb-module-actions` 允许换行，不遮挡。

## 3. 每日一言

### 3.1 首页位置与视觉

```text
2026 年 12 月 24 日                                布局    今天三件事
周四 · 一切就绪     “故不积跬步，无以至千里；不积小流，无以成江海。” —— 荀子《劝学》

┌ 今天三件事 ──────────────────────────────────────────────────┐
```

- 显示在日期下方、与「周四 · 一切就绪」同一行、状态文字右侧到操作区之间；位于「今天三件事」卡片上方。
- 默认只有正文与署名（无「每日一言」标签、无卡片/常驻标题/彩色底板/描边/发光）。
- 正文 15px 系统中文宋体/衬线字体，颜色 `--pwb-text`；署名为系统无衬线 12.5px、颜色 `--pwb-muted`。
- **空间不足时**：`.pwb-today-subrow` 允许换行；窄窗（≤760px）状态文字占一行，每日一言另起一行并允许署名换行；助手展开时正文先在剩余宽度内自然换行。操作区固定预留 104px（窄窗不预留），避免悬停时正文跳动。
- **长句**：正文长度 >68 字符（或含 >2 行）时折叠为 2 行并显示「展开全文 / 收起」；展开/收起不触发打开抽屉。点击正文/键盘 Enter/Space 打开详情抽屉。
- **操作**：悬停或 `:focus-within` 显示「换一句 / 收藏 / 复制 / 写感悟」，每个按钮有 `aria-label` + `title`；点击按钮 `stopPropagation`，不重复触发抽屉；`prefers-reduced-motion` 下取消淡入淡出。
- **显示开关**：首页「布局」与设置「每日一言」读写同一个 `settings.dailyQuote.enabled`；关闭后整行不渲染（不占位），记录与历史保留。
- **署名**：`showAuthor` 关闭时首页隐藏作者与署名；`showSource` 关闭时署名仅保留作者；详情抽屉始终显示完整作者/作品/篇章/来源链接。

### 3.2 自然日与多端一致

- 日期只由工作台时区决定：`settings.timezone` 为空或非法时回退系统时区，再回退 `Asia/Shanghai`；显式时区为 IANA 名称（如 `Asia/Shanghai`）。
- `quoteDaily` 每天一条 `{date, quoteId, quote, engine, manual, shownAt}`；同一服务端进程、多个窗口/标签共享这份记录；刷新、切页、重启 DSH 后取回同一句。
- 客户端「今天」在挂载时、`focus`、`visibilitychange`（可见时）以及每 60 秒检查日期并重拉 `/api/quotes/today`；跨当地零点自动换新句。
- 首次读取当天若没有记录：从候选池抽一条并立即落盘（GET 也可能产生写入并提交）。

### 3.3 候选、牌堆与轮换

候选 `eligibleQuotes` 为以下交集（同名条目只入一次）：

- 内置语料（`includeBuiltin !== false`）与未隐藏的内置条目；
- 自定义语录（`includeCustom !== false`）且 `enabled !== false`；
- `favoritesOnly` 为 true 时仅收藏；
- `topics` 非空时，至少命中一个所选主题；空数组 = 全部。

轮换状态在 `quoteDecks`（当前仅保留一个牌堆）：

- 将候选 ID 打乱后按 `arrange` 排序：下一个尽量与上一条作者不同、主题不同。
- `cursor` 按顺序取用；一轮耗尽后 `round+1` 重新洗牌；新一轮仍会尽量避免与上一轮最后一条相同。
- `manual` 换句跳过当前句（候选 >1 时）；候选只有一条时允许重复，不陷入重试。
- 候选池变化（增删/偏好/主题/收藏）时保留原牌堆中仍存在的 ID，并补齐新 ID；池签名变化则重建牌堆。
- `nextDaily` 立即切换当天记录并 `manual:true`，计入本轮与 `quoteHistory`，**不调用任何模型**。
- `reconcileToday`：当前句仍符合条件则保留；不再符合（取消收藏、改主题、隐藏/删除、关闭来源等）则当日重抽。无候选时 `empty:true`，前端显示「调整偏好 / 添加语录」，不偷偷放宽筛选。
- 偏好/来源交集为空时，设置页显示候选数 0 与提示；首页/资料库同步显示空态。

### 3.4 展示历史

`quoteHistory` 记录每次展示（按 `date + quoteId + engine` 去重更新 `shownAt`；最多保留 500 条）。它与 `quoteDaily` 独立：当天换句、跨日、删除/隐藏原句后历史仍在，收藏未收藏的句子都可在「资料库 → 每日一言 → 历史」找回（原句已不存在时 `exists:false`，仍可看快照并打开详情）。AI 寄语成功时同一条历史会记录 `engine:'ai'`、`aiText/aiModel`。

### 3.5 语录库、自定义与导入导出

- **收藏**：`quoteMeta` 记录 `favorite/favoriteAt/hidden`；`setFavorite` 立即生效并 reconcile；取消收藏不删感悟/灵感；隐藏内置/删除自定义不影响历史与感悟引用。
- **自定义语录**（`db.quotes`）：`text` 必填（1–500 字符），`author≤80`、`work≤120`、`topics` 合法分类、`sourceUrl`、`enabled`；查重归一化（NFKC、去空白/标点、小写）；编辑不改变 ID；删除进回收站（`kind:'quotes'`），恢复后重新参与候选。
- **复制**：默认 `正文\n—— 作者《作品》`（缺字段省略）；详情抽屉可切换「仅复制正文」；只复制语录，不读取/夹带任何感悟或草稿。
- **导入**：`payload` 可为语录数组或 `{quotes:[...]}`，上限 5000 条；先 `previewImport`（不写库）再 `confirmImport`：
  - `add`：通过校验的自定义语录；`duplicate`：文件内重复或与内置/已有个人语录同文同署名；`conflict`：同文不同署名、显式 `type:'classic'` 但内置库无此正文、id 冲突等；`invalid`：非对象/空正文/超 500 字/enabled 非布尔/topics 非数组或未知分类；`favoriteBuiltin`：导出中收藏的内置语录（只恢复收藏，不复制入库）。
  - 缺省 `type` 视为自定义；显式 `type:'classic'` 按内置匹配；导出明确写 `type`。确认后才写入，写回复收藏，并 reconcile。
- **导出**（`GET /api/quotes/export`）：`format:'pwb-quotes'`、`version:1`、`includesPrivateReflections:false`；仅含自定义语录与收藏的语录/元数据；**不含**感悟、草稿、灵感、日记、AI 寄语。

## 4. 内置语料

- 文件：`src/host/quotes-builtin.js`；统计与核验：`docs/quotes-corpus-report.json`；测试：`test/quotes-corpus.test.js`。
- **388 条**不同正文，稳定 ID `bq_0001`–`bq_0388`，正文 10–49 个汉字（含标点 10–69 字符），`type:'classic'`，公版古籍/诗词原文，未改写、未收录网络佚名名言。
- 主题（多标签，最多 3 个）：励志成长 140、人生智慧 137、东方智慧 222、哲学思考 87、心理学 87、历史名言 71、文学经典 60、温暖治愈 54、时间与效率 44、创业与商业 29（合计可按多标签重复）。
- 来源：论语 92、菜根谭 66、道德经 46、孟子 32、诗经 23、幽梦影 21、孙子兵法 20、中庸 17、唐诗三百首 16、荀子·劝学 14、大学 12、宋词三百首 10、古文观止 8、楚辞 6、千家诗 5；作者 33 位；来源链接指向 Wikisource 公版页。
- 每条字段：`id/text/author/work/section/signature/topics/type/sourceUrl/sourceNote/verification/sourceFile`。
- 核验：374 条 `text-exact`（自本地公版转录逐字抽取，程序校验为源文本连续子串）；14 条 `manual-check`（荀子《劝学》据通行本录入并对照 Wikisource 繁体原文转简体）。**未逐条核对纸本**；用字/标点依所取版本；主题是编辑性归类（如历史/商业多取哲理/兵法名句），不声称史料或现代商业案例。
- 所有分类均 ≥29 条，不靠不同标点/同一句多版本凑数；正文去重后 388 条。

## 5. 个人感悟

### 5.1 草稿（`reflectionDrafts`）

- 新建感悟按 `quoteId` 复用一份草稿；编辑已有感悟按 `editingReflectionId` 单独保存，不覆盖其他记录。
- 输入约 600ms 去抖自动 `POST /api/reflection-drafts`；`content` 保留原样（最多 20000 字符）；空白输入会删除草稿。
- 状态：草稿保存中 / 草稿已保存 HH:mm / 已恢复草稿 HH:mm / 草稿保存失败，输入已保留；草稿徽标「草稿 · 未保存为正式记录」与正式列表分开。
- 关闭抽屉后重新点「写感悟」、或同抽屉点「写感悟」→ 恢复草稿正文与状态；保存正式感悟后对应草稿清除。

### 5.2 正式感悟（`reflections`）

- 字段：`id/kind/quoteId/quote（来源快照）/content/clientKey/sourceDate/inspirationIds/revision/createdAt/updatedAt`。
- `quoteId` 必填；绑定当时的 `quote` 快照，原句被修改/隐藏/删除后仍可看原句并继续编辑；同句多条，默认新增。
- 编辑需 `id`（或 `editingReflectionId`），只更新正文/`updatedAt/revision`，不改 `quoteId` 与来源；不能把编辑内容挂到新句上。
- 空白/纯空白拒绝（400）；>20000 字符拒绝；`clientKey` 重放返回同一条（幂等）；`draftId` 一并清理。
- 删除进回收站（`kind:'reflections'`），返回关联灵感列表；`restoreReflection` / 回收站恢复；删除不影响灵感来源快照；恢复后 `inspirationIds` 保留。
- 列表查询：`quoteId/q/reflectionId/date/from/to/converted/sort`；映射 `quoteExists`（当前可见语录才为 true）、`quoteFavorite`、`quoteReflectionCount`、`inspirations` 摘要；资料库未收藏语录也能检索。
- 记录时间与最后修改时间均返回；界面在两者不同时显示「最后修改」，列表始终显示两者。

## 6. 转为灵感与来源追溯

### 6.1 预览

`POST /api/inspirations/from-quote/preview` 返回：

- `quote`：来源快照；`reflections`：所选感悟；`available`：同句全部感悟（含 `converted` 标记）；`defaults.title/content/tags`（语录主题映射为标签）；`sourceSummary`；`alreadyConverted`：仅当「原句 + 同一组所选感悟 ID」已存在灵感时为 true（同句其他组合不算重复）。

### 6.2 创建

`POST /api/inspirations/from-quote` 必填 `idempotencyKey`、`quoteId`；`reflectionIds` 可空（只转原句）；`allowDuplicate`。

- 同一幂等键永远返回同一条（`created:false, alreadyExists:true`）。
- 同原句 + 同组感悟已存在且未 `allowDuplicate` → `{ok:false, code:'ALREADY_CONVERTED', existing:{id,title,createdAt}}`；前端显示「打开已有灵感 / 仍要另建一条」。
- 创建：标题默认取感悟首行（截 24 字）或语录摘句，可改；正文默认选中感悟拼接，可改；标签默认语录主题，可增删；`myThoughts` 逐条保留「原话」与「—— 记录于 YYYY-MM-DD」；`sourceQuote` 保存原句完整快照（含类型/主题/来源链接）；`sourceReflections` 保存所选感悟快照；`origin:'daily-quote'`、`quoteId`、`convertedAt`、`idempotencyKey`。
- 回写：被选中的感悟 `inspirationIds` 追加新灵感 ID（双向回链）；未选中的不关联；重复/失败不会重复保存感悟（`保存并转`先保存感悟，再仅重试转入）。

### 6.3 来源面板与更新

`GET /api/inspirations/:id/origin`：

- `sourceQuote`（转入时快照）、`liveQuote/quoteStatus`（`same/changed/snapshot-only/none`）、`reflections[]`（`snapshotText/currentText/status: same|changed|deleted/recycled/createdAt/updatedAt/liveUpdatedAt`）。
- `changed` 表示至少一条来源感悟与快照不同；`deleted` 且 `recycled:true` 提示回收站可恢复。
- `POST /api/inspirations/:id/origin/apply {reflectionIds}`：只对用户勾选且已变化的感悟生效：
  - 把灵感 `myThoughts` 中对应的「旧原话」替换为「新原话」（保留记录日期）；
  - 仅当灵感 `content` 仍等于旧原话（或等于全部源快照拼接）时同步为新内容，已被用户改写的正文不动；
  - 更新 `sourceReflections` 快照与 `snapshotAt`；返回 `applied` 与最新 origin。
- 灵感独立编辑：`PUT /api/inspirations/:id` 不触碰来源快照；删除灵感不影响感悟；删除/隐藏原句或删除感悟不影响已有灵感快照。
- 灵感详情返回原句/来源链接/标签/我的思考/来源感悟；`GET /api/inspirations/:id/origin` 可从细节与列表调用。

## 7. 从灵感到文章：来源链

```text
内置/自定义语录（quoteId + 快照）
  └─ 个人感悟（reflectionId + 原话 + 记录日期）
       └─ 灵感（origin:'daily-quote' / quoteId / sourceQuote / sourceReflections）
            └─ 选题（inspirationIds[]，由「提炼选题」确认创建）
                 └─ 稿件（topicId）
                      ├─ 大纲（article.outline）
                      ├─ 初稿（article.content / versions）
                      └─「来源追溯」= articleSourceContext(db, articleId)
```

- 灵感池多选 → `POST /api/ai/topics`：`run.context = {inspirationIds, sourceContext}`；提案面板展示「来源追溯」：语录原文、用户感悟与提案分开；确认应用后创建 `topics`（带 `inspirationIds`）；撤销时删除选题并清理灵感 `topicIds`。
- 选题看板「写文章」：`POST /api/articles {title, topicId}` → 稿件保留 `topicId`；写作页「大纲 / 初稿」把 `articleSourceContext` 结果作为 `run.context.sourceContext` 并随提案保存；提示词区分「引用原文」「我的感悟」并禁止把引用当本人经历/编造个人细节。
- 写作页「来源追溯」沿 `article.topicId → topic.inspirationIds → inspiration` 还原原句/感悟；不需要重新调用模型。
- 公开导出（Markdown/HTML）与登记发布前均弹出确认提示，提醒检查正文/选题中是否含个人感悟、日记等私人内容（不自动扫描全文）。
- AI/离线输出与用户原话分开标注：提案面板显示「引擎：离线规则/模型」、「AI/离线规则生成的提案（不是事实或诊断）」；AI 解读结果标注「AI 分析，仅供参考，不是事实或诊断」。

## 8. AI 寄语与 AI 解读

### 8.1 AI 寄语（默认关闭）

设置结构：`settings.aiLetter = {enabled:boolean, sources:{goals,tasks,logs,journal}, rangeDays:1..30}`；默认全部 false / 7 天。`normalizeAiLetterSettings` 严格归一化。

- **调用条件**：`enabled === true`、至少一个 `sources` 为 true、当天有本地句、当天未被手动换句。否则不调用模型（返回 `DISABLED / NO_SOURCE / MANUAL / NO_CANDIDATES`），零调用。
- **事实范围**：`buildLetterContext` 只取已授权来源：
  - `goals`：近期目标标题/状态/进度/里程碑摘要（最多 8 个）；
  - `tasks`：范围内到期/完成/未完成任务标题与状态（最多 14 项）；
  - `logs`：范围内工作复盘 `summary/tomorrow`（最多 14 天）；
  - `journal`：仅 `sources.journal === true` 时读取 `logs.feelings/problems/insights/reflection`（私人日记字段）；默认不选、未授权不读取/不包含。
- **指纹与绑定**：`settingsHash = SHA/JSON of {enabled, sources, rangeDays}`；每条 `aiLetters` 记录 `date/quoteId/generationId/status/settingsHash/sourcesUsed/sourceCounts/model`。展示、缓存、恢复、状态都要求 `date + quoteId + settingsHash` 匹配。
- **生命周期**：
  - 当天首次首页展示（且无缓存）自动生成 1 次，`pending` → `done`（缓存文本、model、completedAt）或 `failed`（记错误）。
  - 同天已 done 缓存：直接返回（`cached:true`），不重复调用。
  - 同天同指纹 pending：复用同一请求（进程内 Promise）；跨进程重读显示 pending 或按超时撤销。
  - 超时（默认 15s，可配置 ≤60s）→ `TIMEOUT`，`failed`，返回 `fallbackLocal:true`；模型不可用/抛错同理 → 首页只用本地句。
  - **迟到守卫**：响应写入前再次校验当前记录 `pending`、`quoteId` 匹配、授权与指纹未变、当天未手动换句；否则标 `superseded` 并返回 `stale`，不展示、不写历史。
  - 手动换句 → 当天 `manual:true`，`letterStatus` 为 idle（旧句寄语不显示/不可恢复到新句）；换回原句后可 `restoreLetter` 清 `manual` 并使用该句已缓存寄语，不重新调模型。`restoreLetter` 只接受当前句已有 done 缓存的场景。
  - 关闭开关、取消全部来源、修改来源/范围：`onLetterSettingsChanged` 撤回 pending/done（`disabled / no-source / settings-changed`），旧缓存不再命中；后续不再生成。
  - `POST /api/ai/letter/revoke` 可单独撤回；`GET /api/ai/letter` 只读状态、不调用模型。
- **提示词**：温和克制、只依据给定事实、不虚构经历/数据/关系/心理诊断、不评判人格/制造焦虑；输出 1–2 句、40–90 汉字、正文无标题/引号/Markdown；清除首尾引号后最多 500 字符；失败/空文本不展示。
- **展示**：首页在本地句下方标注「AI 寄语」标签、寄语文本与模型名；`engine:'ai'` 时历史记录同时保存 `aiText/aiModel`。页脚/日志不泄露完整事实。
- **实测降级**：真实隔离实例未配置模型凭据，模型调用返回 `no API key`，记录 `failed`，首页仅显示本地句且无阻塞；随后关闭开关并撤回。

### 8.2 AI 解读

- `POST /api/ai/interpret {quoteId, reflectionIds?, materialIds?}`：
  - 后端先 `buildInterpretationContext`：原句快照 + 仅选中的感悟（`reflectionIds`）+ 仅选中的材料（`materials` 或 `libraryItems` 匹配）；不传就不读；不会读日志/日记/其他感悟。
  - 发送前界面展示可取消勾选的预览；无模型时返回 `UNAVAILABLE` 且不发送（前端明确提示）。
  - 系统提示要求分开说明原意/背景（无法核实处说明不确定，不编造）、哲学/心理学分析视角、给读者一个小问题；不得虚构生平/数据/私密信息。
  - 输出不写库；失败保留原记录可重试；结果标「AI 分析」。
- 相关测试断言了 prompt 包含选中感悟/材料、不包含未选感悟与私人日记文字。

## 9. 设置

- **每日一言** `settings.dailyQuote`：`enabled / topics[] / showAuthor / showSource / includeCustom / includeBuiltin / favoritesOnly`；修改后 `reconcileToday`；候选计数来自 `stats.eligible`。
- **AI 寄语** `settings.aiLetter`：如上；界面说明会发送哪些内容、私人日记需单独授权、可随时撤回；显示今日状态与撤回按钮。
- **时区** `settings.timezone` + `timezoneAuto`：`timezoneAuto:true` 时服务端强制 `timezone:''`（跟随系统）；手动时校验 IANA（`Intl.DateTimeFormat`），无效 400；客户端先草稿，点保存才 PUT；影响自然日/历史/记录日期，不改写已存记录。
- **其它**：`theme`（system/light/dark）、`weekStart`（固定 1 = 周一）、`quickCaptureKey`、`remindersEnabled`、`aiContext`、`homeModules`。
- `PUT /api/settings` 只接受上述键；未知键/非法类型/未知主题返回 400 且整体不写入；AI 授权变化撤回旧寄语；每日一言偏好变化重新对账；返回 `{ok, settings, daily}`。

## 10. 数据模型、迁移与可靠性

### 10.1 存储

- 单文件 `$DSH_HOME/storages/personal-workbench/store.json`，附件 `files/`，备份 `backups/`；备份不含凭据。
- schema v2 新集合：`quotes / quoteMeta / quoteDaily / quoteDecks / quoteHistory / reflections / reflectionDrafts / aiLetters`；既有 `tasks/events/goals/inspirations/topics/materials/articles/captures/aiRuns/logs/focusSessions/platformPosts/commands/labs/decisions/incubations/libraryItems/styles/automations/automationRuns/recycle`。
- 关键关联：感悟 `quoteId` + 快照 → 灵感 `sourceReflections[].id`/`quoteId`；灵感 `inspirationIds` ↔ 感悟 `inspirationIds`；选题 `inspirationIds`；稿件 `topicId`；`aiRuns.context.sourceContext` 保存生成时的来源快照。
- 回收站支持 `quotes`、`reflections` 等；恢复时清冲突并 `reconcileToday`；恢复自定义语录仍回到候选；删除灵感不影响感悟。

### 10.2 迁移

- `_load` 读取后总会 `migrate(parsed)`（纯函数、不落盘）：v1 补齐新集合与默认值；旧集合/布局/主题保留；旧有非空 `timezone` → `timezoneAuto:false` 并保留值；空/缺失 → `timezone:''` + `timezoneAuto:true`。
- 从 v1 升级时在 `migrate()` **之前** 读取原始字节，写入 `backups/pre-migration-v1-<stamp>.json`；随后落盘 v2。快照/落盘失败：保留原文件、设置 `_migrationError` 与恢复提示、拒绝覆盖写入（后续 `commit` 返回 503）。
- 非法 JSON：原文件改名为 `store.json.corrupt-<ts>`，空库启动并显示恢复提示；不静默清空。
- `store.json` 之外不保存任何秘密；`backups` 最多保留 20 份（超出标记 `.pruned`）。

### 10.3 写入与错误处理

- HTTP 每个请求开始时记录内存快照 JSON；处理成功且有变化（含 GET 抽签）→ `store.commit()`；失败/抛错 → 恢复内存快照并返回对应状态。
- 写盘失败（磁盘/权限/迁移错误）→ `commit()` 抛 `STORE_WRITE_FAILED`（503）；HTTP 层回滚内存并返回 `{ok:false,error,status:503,code}`，不吞错。
- 设置校验、感悟空白、未知 ID 等业务错误分别返回 400/404/409；错误体 `{ok:false,error,status?,code?}`；前端 `api.js` 统一抛出并 toast，表单内保留输入与重试。
- 备份/恢复：完整导出包含新集合；恢复前自动备份当前数据，导入/恢复后 `ensureCollections` + `reconcileToday`；导出目录/凭据不包含。

### 10.4 性能与上限

- 语料 388 条全量加载到内存；`eligibleQuotes` 线性扫描，无网络请求。
- `quoteHistory` ≤500，`quoteDaily` ≤90 天，`aiLetters` 保留最近 60 条，导入 ≤5000 条/次；感悟 ≤20000 字，语录正文 ≤500 字。
- 说明：多窗口并发通过单进程同步写串行 + 每个请求前后快照回滚保证；未做多进程/分布式写锁（单机单 DSH 实例假设）。

## 11. 隐私与权限边界

- AI 寄语默认关闭；未明确授权的来源不进入请求；私人日记单独授权、默认不选。
- AI 解读只发送预览中明确勾选的语录/感悟/材料；默认不读其他日记、不读其他感悟。
- 内置语料、感悟、草稿、引用快照均保存在本地；不自动上传；公开导出/发布前提示检查私人内容。
- 导入/导出与备份不包含宿主凭据；AI 调用复用宿主已授权模型服务，不复制密钥。
- 删除可逆（回收站）优先；隐藏/删除原句不删除感悟/灵感快照；提示中给出「查看灵感」/恢复入口。

## 12. 可访问性、响应式与动效

- 每日一言正文 `role="button" tabIndex=0`，Enter/Space 打开抽屉；按钮 `aria-label` + `title`；抽屉 `role="dialog" aria-modal="true"`，Esc/遮罩关闭，打开时记录并恢复焦点；模态焦点进入首个可交互控件。
- 焦点可见：正文 `:focus-visible` 2px 主色 outline；`:focus-within` 显示操作区；操作区预留宽度，不引起布局跳变。
- 响应式：≤900px 抽屉全宽、资料库条目换行；≤760px 日期行换行、正文/署名自然换行、操作区常显；≤480px 操作换到正文下方。
- 主题：全部新样式使用既有 `--pwb-*` 变量，浅/深色均可读；无硬编码亮色底板。
- 动效：句子切换 opacity 0.13s；`prefers-reduced-motion: reduce` 下 `transition:none`、抽屉动画关闭、滚动 `auto`。
- 长句折叠/展开按钮 `aria-expanded`；草稿状态 `role="status" aria-live="polite"`；主题 chip `aria-pressed`。

## 13. 已知限制与取舍

- AI 寄语模型成功路径依赖宿主真实模型凭据；离线/无凭据时按失败回退。`aiAvailable` 只检查 provider/model 选择，不检查凭据，故可能显示「模型可用」但实际失败回退（既有宿主语义）。
- 本机无头浏览器/未授权环境中系统剪贴板写入会失败并提示手动复制；成功路径依赖浏览器权限。
- 语料为公版电子文本抽取，未逐条校勘纸本；主题标签是编辑性归类。
- 公开/发布前提示是人工确认，不做全文隐私自动扫描。
- 没有云同步/账号体系；所有跨设备需完整备份文件导入。
- 多窗口/休眠/跨日行为由服务端状态 + 客户端重拉 + 时间注入测试覆盖；未实测多进程同时写同一文件。
