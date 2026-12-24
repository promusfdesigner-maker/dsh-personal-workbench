// 个人工作台 · 内置每日一言语料（schema v2）
// 全部为公版古籍/诗词原文，由本地公版电子文本逐字抽取；未改写、未收录网络佚名名言。
// verification: text-exact = 已由程序校验为本地公版转录文本的连续原文；manual-check = 据通行本录入并对照 Wikisource 繁体原文。均未逐条核对纸本。
export const QUOTE_CORPUS_VERSION = '2026.12'
export const QUOTE_CORPUS_META = {
  "count": 388,
  "topics": {
    "eastern": 222,
    "efficiency": 44,
    "psychology": 87,
    "growth": 140,
    "history": 71,
    "healing": 54,
    "wisdom": 137,
    "business": 29,
    "philosophy": 87,
    "literature": 60
  },
  "bySource": {
    "lunyu": 92,
    "mengzi": 32,
    "daodejing": 46,
    "daxue": 12,
    "zhongyong": 17,
    "caigentan": 66,
    "ymy": 21,
    "sunzi": 20,
    "shijing": 23,
    "tang": 16,
    "qianjia": 5,
    "songci": 10,
    "chuci": 6,
    "guwen_sel": 8,
    "xunzi": 14
  },
  "verifiedAt": "2026-12-24",
  "verification": "text-exact for 374 classical extracts against local public-domain transcriptions; 14 Xunzi lines manual-check against Wikisource traditional text (converted to simplified)",
  "license": "public-domain"
}
export const BUILTIN_QUOTES = [
 {
  "id": "bq_0001",
  "text": "子曰：“学而时习之，不亦说乎？有朋自远方来，不亦乐乎？人不知而不愠，不亦君子乎？”",
  "author": "孔子",
  "work": "论语",
  "section": "学而篇",
  "signature": "孔子《论语·学而篇》",
  "topics": [
   "eastern",
   "efficiency",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0002",
  "text": "子曰：“为政以德，譬如北辰，居其所而众星共之。”",
  "author": "孔子",
  "work": "论语",
  "section": "为政篇",
  "signature": "孔子《论语·为政篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0003",
  "text": "孔子谓季氏：“八佾舞于庭，是可忍也，孰不可忍也？”",
  "author": "孔子",
  "work": "论语",
  "section": "八佾篇",
  "signature": "孔子《论语·八佾篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0004",
  "text": "子曰：“里仁为美。择不处仁，焉得知？”",
  "author": "孔子",
  "work": "论语",
  "section": "里仁篇",
  "signature": "孔子《论语·里仁篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0005",
  "text": "子谓公冶长：“可妻也，虽在缧绁之中，非其罪也！”以其子妻之。",
  "author": "孔子",
  "work": "论语",
  "section": "公冶长篇",
  "signature": "孔子《论语·公冶长篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0006",
  "text": "哀公问：“弟子孰为好学？”孔子对曰：“有颜回者好学，不迁怒，不贰过，不幸短命死矣，今也则亡，未闻好学者也。”",
  "author": "孔子",
  "work": "论语",
  "section": "雍也篇",
  "signature": "孔子《论语·雍也篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0007",
  "text": "子曰：“述而不作，信而好古，窃比于我老彭。”",
  "author": "孔子",
  "work": "论语",
  "section": "述而篇",
  "signature": "孔子《论语·述而篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0008",
  "text": "子曰：“泰伯，其可谓至德也已矣。三以天下让，民无得而称焉。”",
  "author": "孔子",
  "work": "论语",
  "section": "泰伯篇",
  "signature": "孔子《论语·泰伯篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0009",
  "text": "达巷党人曰：“大哉孔子！博学而无所成名。”子闻之，谓门弟子曰：“吾何执？执御乎，执射乎？吾执御矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "子罕篇",
  "signature": "孔子《论语·子罕篇》",
  "topics": [
   "eastern",
   "efficiency",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0010",
  "text": "孔子于乡党，恂恂如也，似不能言者；其在宗庙朝庭，便便言，唯谨尔。",
  "author": "孔子",
  "work": "论语",
  "section": "乡党篇",
  "signature": "孔子《论语·乡党篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0011",
  "text": "子曰：“先进于礼乐，野人也；后进于礼乐，君子也。如用之，则吾从先进。”",
  "author": "孔子",
  "work": "论语",
  "section": "先进篇",
  "signature": "孔子《论语·先进篇》",
  "topics": [
   "eastern",
   "healing",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0012",
  "text": "颜渊问仁，子曰：“一日克己复礼，天下归仁焉。”",
  "author": "孔子",
  "work": "论语",
  "section": "颜渊篇",
  "signature": "孔子《论语·颜渊篇》",
  "topics": [
   "eastern",
   "efficiency",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0013",
  "text": "子路问政，子曰：“先之，劳之。”请益，曰：“无倦。”",
  "author": "孔子",
  "work": "论语",
  "section": "子路篇",
  "signature": "孔子《论语·子路篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0014",
  "text": "子曰：“士而怀居，不足以为士矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "宪问篇",
  "signature": "孔子《论语·宪问篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0015",
  "text": "卫灵公问陈于孔子，孔子对曰：“俎豆之事，则尝闻之矣；军旅之事，未之学也。”明日遂行。",
  "author": "孔子",
  "work": "论语",
  "section": "卫灵公篇",
  "signature": "孔子《论语·卫灵公篇》",
  "topics": [
   "eastern",
   "efficiency",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0016",
  "text": "孔子曰：“天下有道，则礼乐征伐自天子出；天下无道，则礼乐征伐自诸侯出。”",
  "author": "孔子",
  "work": "论语",
  "section": "季氏篇",
  "signature": "孔子《论语·季氏篇》",
  "topics": [
   "eastern",
   "healing",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0017",
  "text": "子曰：“性相近也，习相远也。”",
  "author": "孔子",
  "work": "论语",
  "section": "阳货篇",
  "signature": "孔子《论语·阳货篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0018",
  "text": "微子去之，箕子为之奴，比干谏而死。孔子曰：“殷有三仁焉。”",
  "author": "孔子",
  "work": "论语",
  "section": "微子篇",
  "signature": "孔子《论语·微子篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0019",
  "text": "子张曰：“士见危致命，见得思义，祭思敬，丧思哀，其可已矣。”",
  "author": "子张",
  "work": "论语",
  "section": "子张篇",
  "signature": "子张《论语·子张篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0020",
  "text": "尧曰：“尔舜，天之历数在尔躬，允执其中。”",
  "author": "孔子",
  "work": "论语",
  "section": "尧曰篇",
  "signature": "孔子《论语·尧曰篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0021",
  "text": "曾子曰：“吾日三省吾身：为人谋而不忠乎？与朋友交而不信乎？传不习乎？”",
  "author": "曾子",
  "work": "论语",
  "section": "学而篇",
  "signature": "曾子《论语·学而篇》",
  "topics": [
   "eastern",
   "efficiency",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0022",
  "text": "子曰：“《诗》三百，一言以蔽之，曰：‘思无邪’。”",
  "author": "孔子",
  "work": "论语",
  "section": "为政篇",
  "signature": "孔子《论语·为政篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0023",
  "text": "三家者以《雍》彻,子曰：“‘相维辟公，天子穆穆’，奚取于三家之堂？”",
  "author": "孔子",
  "work": "论语",
  "section": "八佾篇",
  "signature": "孔子《论语·八佾篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0024",
  "text": "子曰：“不仁者不可以久处约，不可以长处乐。仁者安仁，知者利仁。”",
  "author": "孔子",
  "work": "论语",
  "section": "里仁篇",
  "signature": "孔子《论语·里仁篇》",
  "topics": [
   "eastern",
   "healing",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0025",
  "text": "子谓南容：“邦有道不废；邦无道免于刑戮。”以其兄之子妻之。",
  "author": "孔子",
  "work": "论语",
  "section": "公冶长篇",
  "signature": "孔子《论语·公冶长篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0026",
  "text": "原思为之宰，与之粟九百，辞。子曰：“毋，以与尔邻里乡党乎！”",
  "author": "孔子",
  "work": "论语",
  "section": "雍也篇",
  "signature": "孔子《论语·雍也篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0027",
  "text": "子曰：“默而识之，学而不厌，诲人不倦，何有于我哉？”",
  "author": "孔子",
  "work": "论语",
  "section": "述而篇",
  "signature": "孔子《论语·述而篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0028",
  "text": "子曰：“恭而无礼则劳；慎而无礼则葸；勇而无礼则乱；直而无礼则绞。君子笃于亲，则民兴于仁；故旧不遗，则民不偷。”",
  "author": "孔子",
  "work": "论语",
  "section": "泰伯篇",
  "signature": "孔子《论语·泰伯篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0029",
  "text": "子曰：“麻冕，礼也；今也纯，俭，吾从众。拜下，礼也；今拜乎上，泰也；虽违众，吾从下。”",
  "author": "孔子",
  "work": "论语",
  "section": "子罕篇",
  "signature": "孔子《论语·子罕篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0030",
  "text": "朝，与下大夫言，侃侃如也；与上大夫言，訚訚如也。君在，踧踖如也，与与如也。",
  "author": "孔子",
  "work": "论语",
  "section": "乡党篇",
  "signature": "孔子《论语·乡党篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0031",
  "text": "子曰：“从我于陈、蔡者，皆不及门也。”",
  "author": "孔子",
  "work": "论语",
  "section": "先进篇",
  "signature": "孔子《论语·先进篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0032",
  "text": "司马牛问仁，子曰：“仁者，其言也讱。”曰：“其言也讱，斯谓之仁已乎？”子曰：“为之难，言之得无讱乎？”",
  "author": "孔子",
  "work": "论语",
  "section": "颜渊篇",
  "signature": "孔子《论语·颜渊篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0033",
  "text": "仲弓为季氏宰，问政，子曰：“先有司，赦小过，举贤才。”曰：“焉知贤才而举之？”曰：“举尔所知。尔所不知，人其舍诸？”",
  "author": "孔子",
  "work": "论语",
  "section": "子路篇",
  "signature": "孔子《论语·子路篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0034",
  "text": "子曰：“邦有道，危言危行；邦无道，危行言孙。”",
  "author": "孔子",
  "work": "论语",
  "section": "宪问篇",
  "signature": "孔子《论语·宪问篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0035",
  "text": "在陈绝粮，从者病莫能兴。子路愠见曰：“君子亦有穷乎？”子曰：“君子固穷，小人穷斯滥矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "卫灵公篇",
  "signature": "孔子《论语·卫灵公篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0036",
  "text": "孔子曰：“自诸侯出，盖十世希不失矣；自大夫出，五世希不失矣；陪臣执国命，三世希不失矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "季氏篇",
  "signature": "孔子《论语·季氏篇》",
  "topics": [
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0037",
  "text": "子曰：“唯上知与下愚不移。”",
  "author": "孔子",
  "work": "论语",
  "section": "阳货篇",
  "signature": "孔子《论语·阳货篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0038",
  "text": "柳下惠为士师，三黜。人曰：“子未可以去乎？”曰：“直道而事人，焉往而不三黜？枉道而事人，何必去父母之邦？”",
  "author": "孔子",
  "work": "论语",
  "section": "微子篇",
  "signature": "孔子《论语·微子篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0039",
  "text": "子张曰：“执德不弘，信道不笃，焉能为有？焉能为亡？”",
  "author": "子张",
  "work": "论语",
  "section": "子张篇",
  "signature": "子张《论语·子张篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0040",
  "text": "孔子曰：“不知命，无以为君子也；不知礼，无以立也；不知言，无以知人也。”",
  "author": "孔子",
  "work": "论语",
  "section": "尧曰篇",
  "signature": "孔子《论语·尧曰篇》",
  "topics": [
   "eastern",
   "growth",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0041",
  "text": "子曰：“道千乘之国，敬事而信，节用而爱人，使民以时。”",
  "author": "孔子",
  "work": "论语",
  "section": "学而篇",
  "signature": "孔子《论语·学而篇》",
  "topics": [
   "eastern",
   "business",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0042",
  "text": "子曰：“道之以政，齐之以刑，民免而无耻。道之以德，齐之以礼，有耻且格。”",
  "author": "孔子",
  "work": "论语",
  "section": "为政篇",
  "signature": "孔子《论语·为政篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0043",
  "text": "子曰：“人而不仁，如礼何？人而不仁，如乐何？”",
  "author": "孔子",
  "work": "论语",
  "section": "八佾篇",
  "signature": "孔子《论语·八佾篇》",
  "topics": [
   "eastern",
   "healing",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0044",
  "text": "子曰：“唯仁者能好人，能恶人。”",
  "author": "孔子",
  "work": "论语",
  "section": "里仁篇",
  "signature": "孔子《论语·里仁篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0045",
  "text": "子谓子贱：“君子哉若人！鲁无君子者，斯焉取斯？”",
  "author": "孔子",
  "work": "论语",
  "section": "公冶长篇",
  "signature": "孔子《论语·公冶长篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0046",
  "text": "子谓仲弓曰：“犁牛之子骍且角，虽欲勿用，山川其舍诸？”",
  "author": "孔子",
  "work": "论语",
  "section": "雍也篇",
  "signature": "孔子《论语·雍也篇》",
  "topics": [
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0047",
  "text": "子曰：“德之不修，学之不讲，闻义不能徙，不善不能改，是吾忧也。”",
  "author": "孔子",
  "work": "论语",
  "section": "述而篇",
  "signature": "孔子《论语·述而篇》",
  "topics": [
   "eastern",
   "psychology",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0048",
  "text": "曾子有疾，召门弟子曰：“启予足，启予手。《诗》云：‘战战兢兢，如临深渊，如履薄冰。’而今而后，吾知免夫，小子！”",
  "author": "孔子",
  "work": "论语",
  "section": "泰伯篇",
  "signature": "孔子《论语·泰伯篇》",
  "topics": [
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0049",
  "text": "子绝四：毋意、毋必、毋固、毋我。",
  "author": "孔子",
  "work": "论语",
  "section": "子罕篇",
  "signature": "孔子《论语·子罕篇》",
  "topics": [
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0050",
  "text": "君召使摈，色勃如也，足躩如也。揖所与立，左右手，衣前后襜如也。趋进，翼如也。宾退，必复命曰：“宾不顾矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "乡党篇",
  "signature": "孔子《论语·乡党篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0051",
  "text": "德行：颜渊，闵子骞，冉伯牛，仲弓。言语：宰我，子贡。政事：冉有，季路。文学：子游，子夏。",
  "author": "孔子",
  "work": "论语",
  "section": "先进篇",
  "signature": "孔子《论语·先进篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0052",
  "text": "司马牛问君子，子曰：“君子不忧不惧。”曰：“不忧不惧，斯谓之君子已乎？”子曰：“内省不疚，夫何忧何惧？”",
  "author": "孔子",
  "work": "论语",
  "section": "颜渊篇",
  "signature": "孔子《论语·颜渊篇》",
  "topics": [
   "eastern",
   "psychology",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0053",
  "text": "子路曰：“卫君待子而为政，子将奚先。”",
  "author": "子路",
  "work": "论语",
  "section": "子路篇",
  "signature": "子路《论语·子路篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0054",
  "text": "子曰：“有德者必有言，有言者不必有德。仁者必有勇，勇者不必有仁。”",
  "author": "孔子",
  "work": "论语",
  "section": "宪问篇",
  "signature": "孔子《论语·宪问篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0055",
  "text": "子曰：“赐也，女以予为多学而识之者与？”对曰：“然，非与？”曰：“非也，予一以贯之。”",
  "author": "孔子",
  "work": "论语",
  "section": "卫灵公篇",
  "signature": "孔子《论语·卫灵公篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0056",
  "text": "孔子曰：“天下有道，则政不在大夫；天下有道，则庶人不议。”",
  "author": "孔子",
  "work": "论语",
  "section": "季氏篇",
  "signature": "孔子《论语·季氏篇》",
  "topics": [
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0057",
  "text": "仁于孔子，孔子曰：“能行五者于天下为仁矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "阳货篇",
  "signature": "孔子《论语·阳货篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0058",
  "text": "齐景公待孔子曰：“若季氏，则吾不能。”以季、孟之间待之，曰：“吾老矣，不能用也。”孔子行。",
  "author": "孔子",
  "work": "论语",
  "section": "微子篇",
  "signature": "孔子《论语·微子篇》",
  "topics": [
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0059",
  "text": "子夏曰：“虽小道必有可观者焉，致远恐泥，是以君子不为也。”",
  "author": "子夏",
  "work": "论语",
  "section": "子张篇",
  "signature": "子夏《论语·子张篇》",
  "topics": [
   "eastern",
   "growth",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0060",
  "text": "子曰：“弟子入则孝，出则弟，谨而信，泛爱众，而亲仁，行有余力，则以学文。”",
  "author": "孔子",
  "work": "论语",
  "section": "学而篇",
  "signature": "孔子《论语·学而篇》",
  "topics": [
   "eastern",
   "healing",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0061",
  "text": "子曰：“吾十有五而志于学，三十而立，四十而不惑，五十而知天命，六十而耳顺，七十而从心所欲，不逾矩。”",
  "author": "孔子",
  "work": "论语",
  "section": "为政篇",
  "signature": "孔子《论语·为政篇》",
  "topics": [
   "eastern",
   "psychology",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0062",
  "text": "林放问礼之本,子曰：“大哉问！礼，与其奢也，宁俭；丧，与其易也，宁戚。”",
  "author": "孔子",
  "work": "论语",
  "section": "八佾篇",
  "signature": "孔子《论语·八佾篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0063",
  "text": "子曰：“苟志于仁矣，无恶也。”",
  "author": "孔子",
  "work": "论语",
  "section": "里仁篇",
  "signature": "孔子《论语·里仁篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0064",
  "text": "子贡问曰：“赐也何如？”子曰：“女器也。”曰：“何器也？”曰：“瑚琏也。”",
  "author": "子贡",
  "work": "论语",
  "section": "公冶长篇",
  "signature": "子贡《论语·公冶长篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0065",
  "text": "子曰：“回也，其心三月不违仁，其余则日月至焉而已矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "雍也篇",
  "signature": "孔子《论语·雍也篇》",
  "topics": [
   "eastern",
   "psychology",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0066",
  "text": "子之燕居，申申如也，夭夭如也。",
  "author": "孔子",
  "work": "论语",
  "section": "述而篇",
  "signature": "孔子《论语·述而篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0067",
  "text": "子问之。曾子言曰：“鸟之将死，其鸣也哀；人之将死，其言也善。”",
  "author": "孔子",
  "work": "论语",
  "section": "泰伯篇",
  "signature": "孔子《论语·泰伯篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0068",
  "text": "子畏于匡，曰：“文王既没，文不在兹乎？天之将丧斯文也，后死者不得与于斯文也；天之未丧斯文也，匡人其如予何？”",
  "author": "孔子",
  "work": "论语",
  "section": "子罕篇",
  "signature": "孔子《论语·子罕篇》",
  "topics": [
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0069",
  "text": "执圭，鞠躬如也，如不胜。上如揖，下如授。勃如战色，足蹜蹜如有循。享礼，有容色。私觌，愉愉如也。",
  "author": "孔子",
  "work": "论语",
  "section": "乡党篇",
  "signature": "孔子《论语·乡党篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0070",
  "text": "子曰：“回也非助我者也，于吾言无所不说。”",
  "author": "孔子",
  "work": "论语",
  "section": "先进篇",
  "signature": "孔子《论语·先进篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0071",
  "text": "子张问明，子曰：“浸润之谮，肤受之愬，不行焉，可谓明也已矣；浸润之谮、肤受之愬不行焉，可谓远也已矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "颜渊篇",
  "signature": "孔子《论语·颜渊篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0072",
  "text": "子曰：“诵《诗》三百，授之以政，不达；使于四方，不能专对；虽多，亦奚以为？”",
  "author": "孔子",
  "work": "论语",
  "section": "子路篇",
  "signature": "孔子《论语·子路篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0073",
  "text": "子曰：“君子而不仁者有矣夫，未有小人而仁者也。”",
  "author": "孔子",
  "work": "论语",
  "section": "宪问篇",
  "signature": "孔子《论语·宪问篇》",
  "topics": [
   "eastern",
   "growth",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0074",
  "text": "子曰：“无为而治者其舜也与！夫何为哉？恭己正南面而已矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "卫灵公篇",
  "signature": "孔子《论语·卫灵公篇》",
  "topics": [
   "eastern",
   "philosophy"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0075",
  "text": "孔子曰：“禄之去公室五世矣，政逮于大夫四世矣，故夫三桓之子孙微矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "季氏篇",
  "signature": "孔子《论语·季氏篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0076",
  "text": "，子欲往。子路曰：“昔者由也闻诸夫子曰：‘亲于其身为不善者，君子不入也。”",
  "author": "孔子",
  "work": "论语",
  "section": "阳货篇",
  "signature": "孔子《论语·阳货篇》",
  "topics": [
   "eastern",
   "psychology",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0077",
  "text": "接舆歌而过孔子曰：“往者不可谏，来者犹可追。”",
  "author": "孔子",
  "work": "论语",
  "section": "微子篇",
  "signature": "孔子《论语·微子篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0078",
  "text": "子夏曰：“日知其所亡，月无忘其所能，可谓好学也已矣。”",
  "author": "子夏",
  "work": "论语",
  "section": "子张篇",
  "signature": "子夏《论语·子张篇》",
  "topics": [
   "eastern",
   "history",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0079",
  "text": "子夏曰：“贤贤易色；事父母，能竭其力；事君，能致其身；与朋友交，言而有信。虽曰未学，吾必谓之学矣。”",
  "author": "子夏",
  "work": "论语",
  "section": "学而篇",
  "signature": "子夏《论语·学而篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0080",
  "text": "孟武伯问孝。子曰：“父母唯其疾之忧。”",
  "author": "孔子",
  "work": "论语",
  "section": "为政篇",
  "signature": "孔子《论语·为政篇》",
  "topics": [
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0081",
  "text": "子曰：“夷狄之有君，不如诸夏之亡也。”",
  "author": "孔子",
  "work": "论语",
  "section": "八佾篇",
  "signature": "孔子《论语·八佾篇》",
  "topics": [
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0082",
  "text": "子曰：“富与贵，是人之所欲也；不以其道得之，不处也。”",
  "author": "孔子",
  "work": "论语",
  "section": "里仁篇",
  "signature": "孔子《论语·里仁篇》",
  "topics": [
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0083",
  "text": "子使漆雕开仕，对曰：“吾斯之未能信。”子说。",
  "author": "孔子",
  "work": "论语",
  "section": "公冶长篇",
  "signature": "孔子《论语·公冶长篇》",
  "topics": [
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0084",
  "text": "季氏使闵子骞为费宰，闵子骞曰：“善为我辞焉。如有复我者，则吾必在汶上矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "雍也篇",
  "signature": "孔子《论语·雍也篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0085",
  "text": "子曰：“甚矣吾衰也！久矣吾不复梦见周公。”",
  "author": "孔子",
  "work": "论语",
  "section": "述而篇",
  "signature": "孔子《论语·述而篇》",
  "topics": [
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0086",
  "text": "子问之。曾子言曰：“君子所贵乎道者三：动容貌，斯远暴慢矣；正颜色，斯近信矣；出辞气，斯远鄙倍矣。”",
  "author": "孔子",
  "work": "论语",
  "section": "泰伯篇",
  "signature": "孔子《论语·泰伯篇》",
  "topics": [
   "eastern",
   "growth",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0087",
  "text": "子曰：“凤鸟不至，河不出图，吾已矣夫！”",
  "author": "孔子",
  "work": "论语",
  "section": "子罕篇",
  "signature": "孔子《论语·子罕篇》",
  "topics": [
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0088",
  "text": "齐，必有明衣，布。齐必变食，居必迁坐。",
  "author": "孔子",
  "work": "论语",
  "section": "乡党篇",
  "signature": "孔子《论语·乡党篇》",
  "topics": [
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0089",
  "text": "孟子对曰：「王好战，请以战喻。填然鼓之，兵刃既接，弃甲曳兵而走。或百步而后止，或五十步而后止。以五十步笑百步，则何如？」",
  "author": "孟子",
  "work": "孟子",
  "section": "梁惠王上",
  "signature": "孟子《孟子·梁惠王上》",
  "topics": [
   "eastern",
   "philosophy",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0090",
  "text": "曰：「然则王之所大欲可知已。欲辟土地，朝秦楚，莅中国而抚四夷也。以若所为求若所欲，犹缘木而求鱼也。」",
  "author": "孟子",
  "work": "孟子",
  "section": "梁惠王上",
  "signature": "孟子《孟子·梁惠王上》",
  "topics": [
   "eastern",
   "philosophy",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0091",
  "text": "曰：「殆有甚焉。缘木求鱼，虽不得鱼，无后灾。以若所为，求若所欲，尽心力而为之，后必有灾。」",
  "author": "孟子",
  "work": "孟子",
  "section": "梁惠王上",
  "signature": "孟子《孟子·梁惠王上》",
  "topics": [
   "eastern",
   "philosophy",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0092",
  "text": "老者衣帛食肉，黎民不饥不寒，然而不王者，未之有也。",
  "author": "孟子",
  "work": "孟子",
  "section": "梁惠王上",
  "signature": "孟子《孟子·梁惠王上》",
  "topics": [
   "eastern",
   "wisdom",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0093",
  "text": "曰：「我知言，我善养吾浩然之气。」",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑上",
  "signature": "孟子《孟子·公孙丑上》",
  "topics": [
   "eastern",
   "philosophy"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0094",
  "text": "以力服人者，非心服也，力不赡也；以德服人者，中心悦而诚服也，如七十子之服孔子也。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑上",
  "signature": "孟子《孟子·公孙丑上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0095",
  "text": "先王有不忍人之心，斯有不忍人之政矣。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑上",
  "signature": "孟子《孟子·公孙丑上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0096",
  "text": "以不忍人之心，行不忍人之政，治天下可运之掌上。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑上",
  "signature": "孟子《孟子·公孙丑上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0097",
  "text": "所以谓人皆有不忍人之心者，今人乍见孺子将入于井，皆有怵惕恻隐之心。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑上",
  "signature": "孟子《孟子·公孙丑上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0098",
  "text": "由是观之，无恻隐之心，非人也；无羞恶之心，非人也；无辞让之心，非人也；无是非之心，非人也。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑上",
  "signature": "孟子《孟子·公孙丑上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0099",
  "text": "恻隐之心，仁之端也；羞恶之心，义之端也；辞让之心，礼之端也；是非之心，智之端也。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑上",
  "signature": "孟子《孟子·公孙丑上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0100",
  "text": "天时不如地利，地利不如人和。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑下",
  "signature": "孟子《孟子·公孙丑下》",
  "topics": [
   "eastern",
   "wisdom",
   "business"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0101",
  "text": "夫环而攻之，必有得天时者矣；然而不胜者，是天时不如地利也。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑下",
  "signature": "孟子《孟子·公孙丑下》",
  "topics": [
   "eastern",
   "wisdom",
   "business"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0102",
  "text": "城非不高也，池非不深也，兵革非不坚利也，米粟非不多也；委而去之，是地利不如人和也。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑下",
  "signature": "孟子《孟子·公孙丑下》",
  "topics": [
   "eastern",
   "wisdom",
   "business"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0103",
  "text": "得道者多助，失道者寡助。",
  "author": "孟子",
  "work": "孟子",
  "section": "公孙丑下",
  "signature": "孟子《孟子·公孙丑下》",
  "topics": [
   "eastern",
   "wisdom",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0104",
  "text": "爱人者人恒爱之，敬人者人恒敬之。",
  "author": "孟子",
  "work": "孟子",
  "section": "离娄下",
  "signature": "孟子《孟子·离娄下》",
  "topics": [
   "eastern",
   "wisdom",
   "business"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0105",
  "text": "恻隐之心，人皆有之；羞恶之心，人皆有之；恭敬之心，人皆有之；是非之心，人皆有之。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子上",
  "signature": "孟子《孟子·告子上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0106",
  "text": "恻隐之心，仁也；羞恶之心，义也；恭敬之心，礼也；是非之心，智也。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子上",
  "signature": "孟子《孟子·告子上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0107",
  "text": "今夫弈之为数，小数也；不专心致志，则不得也。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子上",
  "signature": "孟子《孟子·告子上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0108",
  "text": "使弈秋诲二人弈，其一人专心致志，惟弈秋之为听。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子上",
  "signature": "孟子《孟子·告子上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0109",
  "text": "鱼，我所欲也；熊掌，亦我所欲也，二者不可得兼，舍鱼而取熊掌者也。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子上",
  "signature": "孟子《孟子·告子上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0110",
  "text": "是故所欲有甚于生者，所恶有甚于死者，非独贤者有是心也，人皆有之，贤者能勿丧耳。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子上",
  "signature": "孟子《孟子·告子上》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0111",
  "text": "嘑尔而与之，行道之人弗受；蹴尔而与之，乞人不屑也。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子上",
  "signature": "孟子《孟子·告子上》",
  "topics": [
   "eastern",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0112",
  "text": "为宫室之美、妻妾之奉、所识穷乏者得我与？",
  "author": "孟子",
  "work": "孟子",
  "section": "告子上",
  "signature": "孟子《孟子·告子上》",
  "topics": [
   "eastern",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0113",
  "text": "故天将降大任于是人也，必先苦其心志，劳其筋骨，饿其体肤，空乏其身，行拂乱其所为，所以动心忍性，曾益其所不能。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子下",
  "signature": "孟子《孟子·告子下》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0114",
  "text": "然后知生于忧患而死于安乐也。",
  "author": "孟子",
  "work": "孟子",
  "section": "告子下",
  "signature": "孟子《孟子·告子下》",
  "topics": [
   "eastern",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0115",
  "text": "孟子曰：「人不可以无耻。无耻之耻，无耻矣。」",
  "author": "孟子",
  "work": "孟子",
  "section": "尽心上",
  "signature": "孟子《孟子·尽心上》",
  "topics": [
   "eastern",
   "philosophy"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0116",
  "text": "尊德乐义，则可以嚣嚣矣。",
  "author": "孟子",
  "work": "孟子",
  "section": "尽心上",
  "signature": "孟子《孟子·尽心上》",
  "topics": [
   "eastern",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0117",
  "text": "穷则独善其身，达则兼善天下。",
  "author": "孟子",
  "work": "孟子",
  "section": "尽心上",
  "signature": "孟子《孟子·尽心上》",
  "topics": [
   "eastern",
   "wisdom",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0118",
  "text": "君子有三乐，而王天下不与存焉。",
  "author": "孟子",
  "work": "孟子",
  "section": "尽心上",
  "signature": "孟子《孟子·尽心上》",
  "topics": [
   "eastern",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0119",
  "text": "父母俱存，兄弟无故，一乐也。",
  "author": "孟子",
  "work": "孟子",
  "section": "尽心上",
  "signature": "孟子《孟子·尽心上》",
  "topics": [
   "eastern",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0120",
  "text": "仰不愧于天，俯不怍于人，二乐也。",
  "author": "孟子",
  "work": "孟子",
  "section": "尽心上",
  "signature": "孟子《孟子·尽心上》",
  "topics": [
   "eastern",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孟子",
  "sourceNote": "公版古籍《孟子》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "mengzi"
 },
 {
  "id": "bq_0121",
  "text": "道可道，非常道，名可名，非常名；无名，天地之始，有名，万物之母。",
  "author": "老子",
  "work": "道德经",
  "section": "一章",
  "signature": "老子《道德经·一章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0122",
  "text": "天下皆知美之为美，斯恶已。",
  "author": "老子",
  "work": "道德经",
  "section": "二章",
  "signature": "老子《道德经·二章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0123",
  "text": "道冲而用之或不盈，渊兮似万物之宗；挫其锐，解其纷，和其光，同其尘，湛兮似或存。",
  "author": "老子",
  "work": "道德经",
  "section": "四章",
  "signature": "老子《道德经·四章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0124",
  "text": "水善利万物而不争，处众人之所恶，故几于道。",
  "author": "老子",
  "work": "道德经",
  "section": "八章",
  "signature": "老子《道德经·八章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0125",
  "text": "持而盈之，不如其已；揣而棁之，不可长保。",
  "author": "老子",
  "work": "道德经",
  "section": "九章",
  "signature": "老子《道德经·九章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0126",
  "text": "三十辐共一毂，当其无，有车之用。",
  "author": "老子",
  "work": "道德经",
  "section": "十一章",
  "signature": "老子《道德经·十一章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0127",
  "text": "五色令人目盲，五音令人耳聋，五味令人口爽，驰骋畋猎令人心发狂，难得之货令人行妨。",
  "author": "老子",
  "work": "道德经",
  "section": "十二章",
  "signature": "老子《道德经·十二章》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0128",
  "text": "知常容，容乃公，公乃全，全乃天，天乃道，道乃久，没身不殆。",
  "author": "老子",
  "work": "道德经",
  "section": "十六章",
  "signature": "老子《道德经·十六章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0129",
  "text": "曲则全，枉则直，洼则盈，敝则新，少则得，多则惑。",
  "author": "老子",
  "work": "道德经",
  "section": "二十二章",
  "signature": "老子《道德经·二十二章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0130",
  "text": "企者不立，跨者不行，自见者不明，自是者不彰，自伐者无功，自矜者不长。",
  "author": "老子",
  "work": "道德经",
  "section": "二十四章",
  "signature": "老子《道德经·二十四章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0131",
  "text": "寂兮寥兮，独立而不改，周行而不殆，可以为天下母。",
  "author": "老子",
  "work": "道德经",
  "section": "二十五章",
  "signature": "老子《道德经·二十五章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0132",
  "text": "知其雄，守其雌，为天下溪。",
  "author": "老子",
  "work": "道德经",
  "section": "二十八章",
  "signature": "老子《道德经·二十八章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0133",
  "text": "将欲歙之，必固张之；将欲弱之，必固强之；将欲废之，必固兴之；将欲夺之，必固与之。",
  "author": "老子",
  "work": "道德经",
  "section": "三十六章",
  "signature": "老子《道德经·三十六章》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0134",
  "text": "侯王若能守之，万物将自化。",
  "author": "老子",
  "work": "道德经",
  "section": "三十七章",
  "signature": "老子《道德经·三十七章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0135",
  "text": "上德不德，是以有德；下德不失德，是以无德。",
  "author": "老子",
  "work": "道德经",
  "section": "三十八章",
  "signature": "老子《道德经·三十八章》",
  "topics": [
   "philosophy",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0136",
  "text": "反者道之动，弱者道之用。",
  "author": "老子",
  "work": "道德经",
  "section": "四十章",
  "signature": "老子《道德经·四十章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0137",
  "text": "道生一，一生二，二生三，三生万物。",
  "author": "老子",
  "work": "道德经",
  "section": "四十二章",
  "signature": "老子《道德经·四十二章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0138",
  "text": "是故甚爱必大费，多藏必厚亡，知足不辱，知止不殆，可以长久。",
  "author": "老子",
  "work": "道德经",
  "section": "四十四章",
  "signature": "老子《道德经·四十四章》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0139",
  "text": "祸莫大于不知足；咎莫大于欲得。",
  "author": "老子",
  "work": "道德经",
  "section": "四十六章",
  "signature": "老子《道德经·四十六章》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0140",
  "text": "取天下常以无事，及其有事，不足以取天下。",
  "author": "老子",
  "work": "道德经",
  "section": "四十八章",
  "signature": "老子《道德经·四十八章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0141",
  "text": "圣人无常心，以百姓心为心。",
  "author": "老子",
  "work": "道德经",
  "section": "四十九章",
  "signature": "老子《道德经·四十九章》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0142",
  "text": "既得其母，以知其子，既知其子，复守其母，没身不殆。",
  "author": "老子",
  "work": "道德经",
  "section": "五十二章",
  "signature": "老子《道德经·五十二章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0143",
  "text": "蜂虿虺蛇不螫，猛兽不据，攫鸟不搏。",
  "author": "老子",
  "work": "道德经",
  "section": "五十五章",
  "signature": "老子《道德经·五十五章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0144",
  "text": "塞其兑，闭其门，挫其锐，解其分，和其光，同其尘，是谓玄同。",
  "author": "老子",
  "work": "道德经",
  "section": "五十六章",
  "signature": "老子《道德经·五十六章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0145",
  "text": "其政闷闷，其民淳淳；其政察察，其民缺缺。",
  "author": "老子",
  "work": "道德经",
  "section": "五十八章",
  "signature": "老子《道德经·五十八章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0146",
  "text": "图难于其易，为大于其细；天下难事必作于易，天下大事必作于细。",
  "author": "老子",
  "work": "道德经",
  "section": "六十三章",
  "signature": "老子《道德经·六十三章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0147",
  "text": "为之于未有，治之于未乱。",
  "author": "老子",
  "work": "道德经",
  "section": "六十四章",
  "signature": "老子《道德经·六十四章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0148",
  "text": "江海所以能为百-{谷}-王者，以其善下之，故能为百-{谷}-王。",
  "author": "老子",
  "work": "道德经",
  "section": "六十六章",
  "signature": "老子《道德经·六十六章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0149",
  "text": "天下皆谓我道大，似不肖。",
  "author": "老子",
  "work": "道德经",
  "section": "六十七章",
  "signature": "老子《道德经·六十七章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0150",
  "text": "善为士者不武，善战者不怒，善胜敌者不与，善用人者为之下，是谓不争之德，是谓用人之力，是谓配天古之极。",
  "author": "老子",
  "work": "道德经",
  "section": "六十八章",
  "signature": "老子《道德经·六十八章》",
  "topics": [
   "philosophy",
   "eastern",
   "business"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0151",
  "text": "圣人不病，以其病病，是以不病。",
  "author": "老子",
  "work": "道德经",
  "section": "七十一章",
  "signature": "老子《道德经·七十一章》",
  "topics": [
   "philosophy",
   "eastern",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0152",
  "text": "勇于敢则杀，勇于不敢则活。",
  "author": "老子",
  "work": "道德经",
  "section": "七十三章",
  "signature": "老子《道德经·七十三章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0153",
  "text": "人之生也柔弱，其死也坚强。",
  "author": "老子",
  "work": "道德经",
  "section": "七十六章",
  "signature": "老子《道德经·七十六章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0154",
  "text": "天下莫柔弱于水，而攻坚强者，莫之能胜，其无以易之。",
  "author": "老子",
  "work": "道德经",
  "section": "七十八章",
  "signature": "老子《道德经·七十八章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0155",
  "text": "和大怨，必有余怨，安可以为善？",
  "author": "老子",
  "work": "道德经",
  "section": "七十九章",
  "signature": "老子《道德经·七十九章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0156",
  "text": "圣人不积，既以为人己愈有，既以与人己愈多。",
  "author": "老子",
  "work": "道德经",
  "section": "八十一章",
  "signature": "老子《道德经·八十一章》",
  "topics": [
   "philosophy",
   "eastern",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0157",
  "text": "故常无欲，以观其妙，常有欲，以观其徼；此两者，同出而异名，同谓之玄。",
  "author": "老子",
  "work": "道德经",
  "section": "一章",
  "signature": "老子《道德经·一章》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0158",
  "text": "皆知善之为善，斯不善已。",
  "author": "老子",
  "work": "道德经",
  "section": "二章",
  "signature": "老子《道德经·二章》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0159",
  "text": "故有无相生，难易相成，长短相较，高下相倾，音声相和，前后相随。",
  "author": "老子",
  "work": "道德经",
  "section": "二章",
  "signature": "老子《道德经·二章》",
  "topics": [
   "philosophy",
   "eastern",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0160",
  "text": "是以圣人处无为之事，行不言之教；万物作焉而不辞，生而不有，为而不恃，功成而弗居。",
  "author": "老子",
  "work": "道德经",
  "section": "二章",
  "signature": "老子《道德经·二章》",
  "topics": [
   "philosophy",
   "eastern",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0161",
  "text": "不尚贤，使民不争；不贵难得之货，使民不为盗；不见可欲，使民心不乱。",
  "author": "老子",
  "work": "道德经",
  "section": "三章",
  "signature": "老子《道德经·三章》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0162",
  "text": "是以圣人之治，虚其心，实其腹，弱其志，强其骨。",
  "author": "老子",
  "work": "道德经",
  "section": "三章",
  "signature": "老子《道德经·三章》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0163",
  "text": "吾不知谁之子，象帝之先。",
  "author": "老子",
  "work": "道德经",
  "section": "四章",
  "signature": "老子《道德经·四章》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0164",
  "text": "天地不仁，以万物为刍狗；圣人不仁，以百姓为刍狗。",
  "author": "老子",
  "work": "道德经",
  "section": "五章",
  "signature": "老子《道德经·五章》",
  "topics": [
   "philosophy",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0165",
  "text": "大学之道，在明明德，在亲民，在止于至善。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0166",
  "text": "知止而后有定，定而后能静，静而后能安，安而后能虑，虑而后能得。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0167",
  "text": "物有本末，事有终始，知所先后，则近道矣。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0168",
  "text": "物格而后知至，知至而后意诚，意诚而后心正，心正而后身修，身修而后家齐，家齐而后国治，国治而后天下平。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0169",
  "text": "自天子以至于庶人，壹是皆以修身为本。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0170",
  "text": "其本乱而末治者否矣，其所厚者薄，而其所薄者厚，未之有也！",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0171",
  "text": "此谓知本，此谓知之至也。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0172",
  "text": "所谓诚其意者，毋自欺也，如恶恶臭，如好好色，此之谓自谦，故君子必慎其独也！",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0173",
  "text": "小人闲居为不善，无所不至，见君子而后厌然，掩其不善，而著其善。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0174",
  "text": "人之视己，如见其肺肝然，则何益矣！",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0175",
  "text": "此谓诚于中，形于外，故君子必慎其独也。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "philosophy",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0176",
  "text": "天命之谓性，率性之谓道，修道之谓教。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0177",
  "text": "道也者，不可须臾离也，可离非道也。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0178",
  "text": "是故君子戒慎乎其所不睹，恐惧乎其所不闻。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0179",
  "text": "喜怒哀乐之未发，谓之中；发而皆中节，谓之和；中也者，天下之大本也；和也者，天下之达道也。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0180",
  "text": "致中和，天地位焉，万物育焉。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0181",
  "text": "君子之中庸也，君子而时中；小人之中庸也，小人而无忌惮也。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0182",
  "text": "道之不明也，我知之矣：贤者过之，不肖者不及也。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0183",
  "text": "人莫不饮食也，鲜能知味也。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0184",
  "text": "舜好问而好察迩言，隐恶而扬善，执其两端，用其中于民，其斯以为舜乎！",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0185",
  "text": "人皆曰『予知』，择乎中庸，而不能期月守也。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0186",
  "text": "宽柔以教，不报无道，南方之强也，君子居之。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0187",
  "text": "衽金革，死而不厌，北方之强也，而强者居之。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0188",
  "text": "故君子和而不流，强哉矫！",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0189",
  "text": "国有道，不变塞焉，强哉矫！",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "philosophy",
   "eastern",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0190",
  "text": "栖守道德者，寂寞一时；依附权势者，凄凉万古。故达人观物外之物，思身后之身，宁受一时之寂寞，毋取万古之凄凉。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "business"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0191",
  "text": "欲做精金美玉的人品，定从烈火中煅来；思立掀天揭地的事功，须向薄冰上履过。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0192",
  "text": "涉世浅，点染亦浅；历事深，机械亦深。故君子与其练达，不若朴鲁；与其曲谨，不若疏狂。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0193",
  "text": "一念错，便觉百行皆非，防之当如渡海浮囊，勿容一针之罅漏；万善全，始得一生无愧。修之当如凌云宝树，须假众木以撑持。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0194",
  "text": "君子之心事，天青日白，不可使人不知。君子之才华，玉韫珠藏，不可使人易知。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0195",
  "text": "忙处事为，常向闲中先检点，过举自稀。动时念想，预从静里密操持，非心自息。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0196",
  "text": "势利纷华，不近者为洁，近之而不染者为尤洁；智械机巧，不知者为高，知之而不用者为尤高。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "business"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0197",
  "text": "须是涤尽渣滓，斩绝萌芽，才见本来真体。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0198",
  "text": "耳中常闻逆耳之言，心中常有拂心之事，才是进德修行的砥石。若言言悦耳，事事快心，便把此生埋在鸩毒中矣。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0199",
  "text": "能轻富贵，不能轻一轻富贵之心；能重名义，又复重一重名义之念。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0200",
  "text": "疾风怒雨，禽鸟戚戚；霁日光风，草木欣欣。可见天地不可一日无和气，人心不可一日无喜神。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0201",
  "text": "是事境之尘氛未扫，而心境之芥蒂未忘。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0202",
  "text": "𬪩肥辛甘非真味，真味只是淡；神奇卓异非至人，至人只是常。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0203",
  "text": "此处拔除不净，恐石去而草复生矣。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0204",
  "text": "天地寂然不动，而气机无一息少停；日月昼夜奔驰，而贞明则万古不易。故君子闲时要有吃紧的心思，忙处要有悠闲的趣味。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0205",
  "text": "纷扰固溺志之场，而枯寂亦槁心之地。故学者当栖心元默，以宁吾真体。亦当适志恬愉，以养吾圆机。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0206",
  "text": "夜深人静，独坐观心，始觉妄穷而真独露，每于此中得大机趣；既觉真现而妄难逃，又于此中得大惭忸。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0207",
  "text": "昨日之非不可留，留之则根烬复萌，而尘情终累乎理趣；今日之是不可执，执之则渣滓未化，而理趣反转为欲根。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0208",
  "text": "恩里由来生害，故快意时，须早回头；败后或反成功，故拂心处，莫便放手。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0209",
  "text": "无事便思有闲杂念想否。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0210",
  "text": "藜口苋肠者，多冰清玉洁；衮衣玉食者，甘婢膝奴颜。盖志以澹泊明，而节从肥甘丧也。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0211",
  "text": "有事便思有粗浮意气否。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0212",
  "text": "面前的田地要放得宽，使人无不平之叹；身后的惠泽要流得长，使人有不匮之思。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0213",
  "text": "得意便思有骄矜辞色否。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0214",
  "text": "径路窄处，留一步与人行；滋味浓的，减三分让人嗜。此是涉世一极安乐法。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0215",
  "text": "失意便思有怨望情怀否。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0216",
  "text": "作人无甚高远事业，摆脱得俗情，便入名流；为学无甚增益工夫，减除得物累，便超圣境。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0217",
  "text": "时时检点，到得从多入少、从有入无处，才是学问的真消息。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0218",
  "text": "交友须带三分侠气，做人要存一点素心。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0219",
  "text": "士人有百折不回之真心，才有万变不穷之妙用。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0220",
  "text": "宠利毋居人前，德业毋落人后；受享毋逾分外，修为毋减分中。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0221",
  "text": "立业建功，事事要从实地著脚，若少慕声闻，便成伪果；讲道修德，念念要从虚处立基，若稍计功效，便落尘情。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0222",
  "text": "处世让一步为高，退步即进步的张本；待人宽一分是福，利人实利己的根基。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0223",
  "text": "身不宜忙，而忙于闲暇之时，亦可儆惕惰气；心不可放，而放于收摄之后，亦可鼓畅天机。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0224",
  "text": "盖世功劳，当不得一个矜字；弥天罪过，当不得一个悔字。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0225",
  "text": "钟鼓体虚，为声闻而招击撞；麋鹿性逸，因豢养而受羁糜。可见名为招祸之本，欲乃散志之媒。学者不可不力为扫除也。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0226",
  "text": "完名美节，不宜独任，分些与人，可以远害全身；辱行污名，不宜全推，引些归己，可以韬光养德。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0227",
  "text": "一念常惺，才避去神弓鬼矢；纤尘不染，方解开地网天罗。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0228",
  "text": "事事留个有余不尽的意思，便造物不能忌我，鬼神不能损我。若业必求满，功必求盈者，不生内变，必召外忧。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0229",
  "text": "一点不忍的念头，是生民生物之根芽；一段不为的气节，是撑天撑地之柱石。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0230",
  "text": "家庭有个真佛，日用有种真道。人能诚心和气，愉色婉言，使父母兄弟间，形骸两释，意气交流，胜于调息观心万倍矣。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0231",
  "text": "故君子于一虫一蚁不忍伤残，一缕一丝勿容贪冒，便可为万物立命、天地立心矣。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0232",
  "text": "好动者，云电风灯；嗜寂者，死灰槁木。须定云止水中，有鱼跃鸢飞气象，才是有道的心体。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0233",
  "text": "拨开世上尘氛，胸中自无火炎冰竞；消却心中鄙吝，眼前时有月到风来。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0234",
  "text": "攻人之恶，毋太严，要思其堪受；教人之善，毋过高，当使其可从。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0235",
  "text": "学者动静殊操、喧寂异趣，还是煅炼未熟，心神混淆故耳。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0236",
  "text": "粪虫至秽，变为蝉而饮露于秋风；腐草无光，化为萤而耀采于夏月。固知洁常自污出，明每从晦生也。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0237",
  "text": "须是操存涵养，定云止水中，有鸢飞鱼跃的景象；风狂雨骤处，有波恬浪静的风光，才见处一化齐之妙。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0238",
  "text": "矜高倨傲，无非客气，降伏得客气下，而后正气伸；情欲意识，尽属妄心，消杀得妄心尽，而后真心现。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0239",
  "text": "以物欲障蔽之，犹明珠而混以泥沙，其洗涤犹易；以情识衬贴之，犹明珠而饰以银黄，其洗涤最难。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0240",
  "text": "饱后思味，则浓淡之境都消；色后思淫，则男女之见尽绝。故人常以事后之悔悟，破临事之痴迷，则性定而动无不正。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0241",
  "text": "故学者不患垢病，而患洁病之难治；不畏事障，而畏理障之难除。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0242",
  "text": "居轩冕之中，不可无山林的气味；处林泉之下，须要怀廊庙的经纶。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0243",
  "text": "躯壳的我要看得破，则万有皆空而其心常虚，虚则义理来居；性命的我要认得真，则万理皆备而其心常实，实则物欲不入。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0244",
  "text": "处世不必邀功，无过便是功；与人不求感德，无怨便是德。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0245",
  "text": "面上扫开十层甲，眉目才无可憎；胸中涤去数斗尘，语言方觉有味。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0246",
  "text": "忧勤是美德，太苦则无以适性怡情；澹泊是高风，太枯则无以济人利物。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0247",
  "text": "完得心上之本来，方可言了心；尽得世间之常道，才堪论出世。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0248",
  "text": "人至事穷势蹙，宜原其初心；士当行满功成，要观其末路。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth",
   "business"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0249",
  "text": "我果为洪炉大冶，何患顽金钝铁之不可陶熔。我果为巨海长江，何患横流污渎之不能容纳。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0250",
  "text": "富贵家宜宽厚，而反忌刻，是富贵而贫贱其行矣，如何能享？聪明人宜敛藏，而反炫耀，是聪明而愚懵其病矣，如何不败？",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0251",
  "text": "白日欺人，难逃清夜之愧赧；红颜失志，空贻皓首之悲伤。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "修身",
  "signature": "洪应明《菜根谭·修身》",
  "topics": [
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0252",
  "text": "读经宜冬，其神专也；读史宜夏，其时久也；读诸子宜秋，其致别也；读诸集宜春，其机物也。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0253",
  "text": "经传宜独坐读，史鉴宜与友共读。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0254",
  "text": "天下有一人知己，可以不恨。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0255",
  "text": "花不可以无蝶，山不可以无泉，石不可以无苔，水不可以无藻，乔木不可以无藤萝，人不可以无癖。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0256",
  "text": "春听鸟声，夏听蝉声，秋听虫声，冬听雪声，白昼听棋声，月下听箫声，山中听松风声，水际听欺乃声，方不虚生此世耳。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0257",
  "text": "对渊博友，如读异书；对风雅友，如读名人诗文；对谨饬友，如读圣贤经传；对滑稽友，如阅传奇小说。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0258",
  "text": "新月恨其易沉，缺月恨其迟上。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0259",
  "text": "山之光，水之声，月之色，花之香，文人之韵致，美人之姿态，皆无可名状，无可执著，真足以摄召魂梦，颠倒情思。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0260",
  "text": "少年读书，如隙中窥月；中年读书，如庭中望月；老年读书，如台上玩月。皆以阅历之浅深为所得之浅深耳。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0261",
  "text": "因雪想高士，因花想美人，因酒想侠客，因月想好友，因山水想得意诗文。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0262",
  "text": "情必近于痴而始真，才必兼乎趣而始化。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0263",
  "text": "梅边之石宜古，松下之石宜拙，竹傍之石宜瘦，盆内之石宜巧。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0264",
  "text": "松下听琴，月下听箫，涧边听瀑布，山中听梵呗，觉耳中别有不同。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0265",
  "text": "以松花为粮，以松实为香，以松枝为麈尾，以松阴为步障，以松涛为鼓吹。山居得乔松百余章，真乃受用不尽。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0266",
  "text": "凡事不宜刻，若读书则不可不刻；凡事不宜贪，若买书则不可不贪；凡事不宜痴，若行善，则不可不痴。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0267",
  "text": "闲人之砚，固欲其佳；而忙人之砚，尤不可不佳。娱情之妾，固欲其美；而广嗣之妾，亦不可不美。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0268",
  "text": "能闲世人之所忙者，方能忙世人之所闲。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0269",
  "text": "孙子曰：凡用兵之法，全国为上，破国次之；全军为上，破军次之；全旅为上，破旅次之；全卒为上，破卒次之；全伍为上，破伍次之。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "谋攻第三",
  "signature": "孙武《孙子兵法·谋攻》",
  "topics": [
   "business",
   "history",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0270",
  "text": "是故百战百胜，非善之善者也；不战而屈人之兵，善之善者也。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "谋攻第三",
  "signature": "孙武《孙子兵法·谋攻》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0271",
  "text": "故上兵伐谋，其次伐交，其次伐兵，其下攻城。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "谋攻第三",
  "signature": "孙武《孙子兵法·谋攻》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0272",
  "text": "故用兵之法，十则围之，五则攻之，倍则分之，敌则能战之，少则能守之，不若则能避之。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "谋攻第三",
  "signature": "孙武《孙子兵法·谋攻》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0273",
  "text": "故知胜有五：知可以战与不可以战者胜，识众寡之用者胜，上下同欲者胜，以虞待不虞者胜，将能而君不御者胜。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "谋攻第三",
  "signature": "孙武《孙子兵法·谋攻》",
  "topics": [
   "business",
   "history",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0274",
  "text": "故曰：知彼知己，百战不殆；不知彼而知己，一胜一负；不知彼不知己，每战必殆。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "谋攻第三",
  "signature": "孙武《孙子兵法·谋攻》",
  "topics": [
   "business",
   "history",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0275",
  "text": "孙子曰：昔之善战者，先为不可胜，以待敌之可胜。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "军形第四",
  "signature": "孙武《孙子兵法·军形》",
  "topics": [
   "business",
   "history",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0276",
  "text": "见胜不过众人之所知，非善之善者也；战胜而天下曰善，非善之善者也。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "军形第四",
  "signature": "孙武《孙子兵法·军形》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0277",
  "text": "故善战者，立于不败之地，而不失敌之败也。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "军形第四",
  "signature": "孙武《孙子兵法·军形》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0278",
  "text": "是故胜兵先胜而后求战，败兵先战而后求胜。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "军形第四",
  "signature": "孙武《孙子兵法·军形》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0279",
  "text": "故善战人之势，如转圆石于千仞之山者，势也。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "兵势第五",
  "signature": "孙武《孙子兵法·兵势》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0280",
  "text": "故其战胜不复，而应形于无穷。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "虚实第六",
  "signature": "孙武《孙子兵法·虚实》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0281",
  "text": "故兵无成势，无恒形，能因敌变化而取胜者，谓之神。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "虚实第六",
  "signature": "孙武《孙子兵法·虚实》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0282",
  "text": "故曰：知彼知己，胜乃不殆；知天知地，胜乃可全。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "地形第十",
  "signature": "孙武《孙子兵法·地形》",
  "topics": [
   "business",
   "history",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0283",
  "text": "合于利而动，不合于利而止。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "九地第十一",
  "signature": "孙武《孙子兵法·九地》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0284",
  "text": "投之无所往者，则诸、刿之勇也。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "九地第十一",
  "signature": "孙武《孙子兵法·九地》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0285",
  "text": "击其首则尾至，击其尾则首至，击其中则首尾俱至。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "九地第十一",
  "signature": "孙武《孙子兵法·九地》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0286",
  "text": "投之亡地然后存，陷之死地然后生。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "九地第十一",
  "signature": "孙武《孙子兵法·九地》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0287",
  "text": "主不可以怒而兴师，将不可以愠而致战。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "火攻第十二",
  "signature": "孙武《孙子兵法·火攻》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0288",
  "text": "怒可以复喜，愠可以复悦，亡国不可以复存，死者不可以复生。",
  "author": "孙武",
  "work": "孙子兵法",
  "section": "火攻第十二",
  "signature": "孙武《孙子兵法·火攻》",
  "topics": [
   "business",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/孫子兵法",
  "sourceNote": "公版古籍《孙子兵法》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "sunzi"
 },
 {
  "id": "bq_0289",
  "text": "关关雎鸠，在河之洲。窈窕淑女，君子好逑。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·周南·关雎",
  "signature": "《诗经·关雎》",
  "topics": [
   "literature",
   "growth",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0290",
  "text": "采采卷耳，不盈顷筐。嗟我怀人，置彼周行。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·周南·卷耳",
  "signature": "《诗经·卷耳》",
  "topics": [
   "literature",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0291",
  "text": "桃之夭夭，灼灼其华。之子于归，宜其室家。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·周南·桃夭",
  "signature": "《诗经·桃夭》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0292",
  "text": "摽有梅，其实七兮。求我庶士，迨其吉兮。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·召南·摽有梅",
  "signature": "《诗经·摽有梅》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0293",
  "text": "泛彼柏舟，亦泛其流。耿耿不寐，如有隐忧。微我无酒，以敖以游。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·邶风·柏舟",
  "signature": "《诗经·柏舟》",
  "topics": [
   "literature",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0294",
  "text": "击鼓其镗，踊跃用兵。土国城漕，我独南行。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·邶风·击鼓",
  "signature": "《诗经·击鼓》",
  "topics": [
   "literature",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0295",
  "text": "习习谷风，以阴以雨。黾勉同心，不宜有怒。采葑采菲，无以下体？德音莫违，及尔同死。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·邶风·谷风",
  "signature": "《诗经·谷风》",
  "topics": [
   "literature",
   "psychology",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0296",
  "text": "式微，式微，胡不归？微君之故，胡为乎中露！",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·邶风·式微",
  "signature": "《诗经·式微》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0297",
  "text": "静女其姝，俟我于城隅。爱而不见，搔首踟蹰。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·邶风·静女",
  "signature": "《诗经·静女》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0298",
  "text": "瞻彼淇奥，绿竹猗猗。有匪君子，如切如磋，如琢如磨，瑟兮僴兮，赫兮咺兮。有匪君子，终不可谖兮。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·卫风·淇奥",
  "signature": "《诗经·淇奥》",
  "topics": [
   "literature",
   "growth",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0299",
  "text": "硕人其颀，衣锦褧衣。齐侯之子，卫侯之妻。东宫之妹，邢侯之姨，谭公维私。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·卫风·硕人",
  "signature": "《诗经·硕人》",
  "topics": [
   "literature",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0300",
  "text": "氓之蚩蚩，抱布贸丝。匪来贸丝，来即我谋。送子涉淇，至于顿丘。匪我愆期，子无良媒。将子无怒，秋以为期。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·卫风·氓",
  "signature": "《诗经·氓》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0301",
  "text": "投我以木瓜，报之以琼琚。匪报也，永以为好也！",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·卫风·木瓜",
  "signature": "《诗经·木瓜》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0302",
  "text": "彼黍离离，彼稷之苗。行迈靡靡，中心摇摇。知我者，谓我心忧；不知我者，谓我何求。悠悠苍天，此何人哉？",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·王风·黍离",
  "signature": "《诗经·黍离》",
  "topics": [
   "literature",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0303",
  "text": "君子于役，不知其期。曷至哉？鸡栖于埘。日之夕矣，羊牛下来。君子于役，如之何勿思！",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·王风·君子于役",
  "signature": "《诗经·君子于役》",
  "topics": [
   "literature",
   "growth",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0304",
  "text": "彼采葛兮，一日不见，如三月兮！",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·王风·采葛",
  "signature": "《诗经·采葛》",
  "topics": [
   "literature",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0305",
  "text": "将仲子兮，无逾我里，无折我树杞。岂敢爱之？畏我父母。仲可怀也，父母之言亦可畏也。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·郑风·将仲子",
  "signature": "《诗经·将仲子》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0306",
  "text": "女曰鸡鸣，士曰昧旦。子兴视夜，明星有烂。将翱将翔，弋凫与雁。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·郑风·女曰鸡鸣",
  "signature": "《诗经·女曰鸡鸣》",
  "topics": [
   "literature",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0307",
  "text": "子惠思我，褰裳涉溱。子不我思，岂无他人？狂童之狂也且！",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·郑风·褰裳",
  "signature": "《诗经·褰裳》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0308",
  "text": "风雨凄凄，鸡鸣喈喈，既见君子。云胡不夷？",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·郑风·风雨",
  "signature": "《诗经·风雨》",
  "topics": [
   "literature",
   "growth",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0309",
  "text": "青青子衿，悠悠我心。纵我不往，子宁不嗣音？",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·郑风·子衿",
  "signature": "《诗经·子衿》",
  "topics": [
   "literature",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0310",
  "text": "出其东门，有女如云。虽则如云。匪我思存。缟衣綦巾，聊乐我员。",
  "author": "佚名",
  "work": "诗经",
  "section": "国风·郑风·出其东门",
  "signature": "《诗经·出其东门》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0311",
  "text": "白日依山尽，黄河入海流。",
  "author": "王之涣",
  "work": "登鹳雀楼",
  "section": "五言绝句",
  "signature": "王之涣《登鹳雀楼》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0312",
  "text": "欲穷千里目，更上一层楼。",
  "author": "王之涣",
  "work": "登鹳雀楼",
  "section": "五言绝句",
  "signature": "王之涣《登鹳雀楼》",
  "topics": [
   "literature",
   "efficiency",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0313",
  "text": "红豆生南国，春来发几枝。",
  "author": "王维",
  "work": "相思",
  "section": "五言绝句",
  "signature": "王维《相思》",
  "topics": [
   "literature",
   "history"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0314",
  "text": "愿君多采撷，此物最相思。",
  "author": "王维",
  "work": "相思",
  "section": "五言绝句",
  "signature": "王维《相思》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0315",
  "text": "空山不见人，但闻人语响。",
  "author": "王维",
  "work": "鹿柴",
  "section": "五言绝句",
  "signature": "王维《鹿柴》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0316",
  "text": "返景入深林，复照青苔上。",
  "author": "王维",
  "work": "鹿柴",
  "section": "五言绝句",
  "signature": "王维《鹿柴》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0317",
  "text": "独坐幽篁里，弹琴复长啸。",
  "author": "王维",
  "work": "竹裏館",
  "section": "五言绝句",
  "signature": "王维《竹裏館》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0318",
  "text": "深林人不知，明月来相照。",
  "author": "王维",
  "work": "竹裏館",
  "section": "五言绝句",
  "signature": "王维《竹裏館》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0319",
  "text": "床前明月光，疑是地上霜，。",
  "author": "李白",
  "work": "靜夜思",
  "section": "五言绝句",
  "signature": "李白《靜夜思》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0320",
  "text": "举头望明月，低头思故乡。",
  "author": "李白",
  "work": "靜夜思",
  "section": "五言绝句",
  "signature": "李白《靜夜思》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0321",
  "text": "向晚意不适，驱车登古原。",
  "author": "李商隐",
  "work": "登乐游原",
  "section": "五言绝句",
  "signature": "李商隐《登乐游原》",
  "topics": [
   "literature",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0322",
  "text": "夕阳无限好，只是近黄昏。",
  "author": "李商隐",
  "work": "登乐游原",
  "section": "五言绝句",
  "signature": "李商隐《登乐游原》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0323",
  "text": "移舟泊烟渚，日暮客愁新。",
  "author": "孟浩然",
  "work": "宿建德江",
  "section": "五言绝句",
  "signature": "孟浩然《宿建德江》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0324",
  "text": "野旷天低树，江清月近人。",
  "author": "孟浩然",
  "work": "宿建德江",
  "section": "五言绝句",
  "signature": "孟浩然《宿建德江》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0325",
  "text": "春眠不觉晓，处处闻啼鸟。",
  "author": "孟浩然",
  "work": "春晓",
  "section": "五言绝句",
  "signature": "孟浩然《春晓》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0326",
  "text": "夜来风雨声，花落知多少。",
  "author": "孟浩然",
  "work": "春晓",
  "section": "五言绝句",
  "signature": "孟浩然《春晓》",
  "topics": [
   "literature",
   "healing",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/唐詩三百首",
  "sourceNote": "公版《唐诗三百首》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "tang"
 },
 {
  "id": "bq_0327",
  "text": "胜日寻芳泗水滨，无边光景一时新。",
  "author": "朱熹",
  "work": "春日",
  "section": "七言绝句",
  "signature": "朱熹《春日》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/千家詩",
  "sourceNote": "公版《千家诗》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "qianjia"
 },
 {
  "id": "bq_0328",
  "text": "等闲识得东风面，万紫千红总是春。",
  "author": "朱熹",
  "work": "春日",
  "section": "七言绝句",
  "signature": "朱熹《春日》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/千家詩",
  "sourceNote": "公版《千家诗》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "qianjia"
 },
 {
  "id": "bq_0329",
  "text": "爆竹声中一岁除，春风送暖入屠苏。",
  "author": "王安石",
  "work": "元日",
  "section": "七言绝句",
  "signature": "王安石《元日》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/千家詩",
  "sourceNote": "公版《千家诗》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "qianjia"
 },
 {
  "id": "bq_0330",
  "text": "千门万户曈曈日，总把新桃换旧符。",
  "author": "王安石",
  "work": "元日",
  "section": "七言绝句",
  "signature": "王安石《元日》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/千家詩",
  "sourceNote": "公版《千家诗》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "qianjia"
 },
 {
  "id": "bq_0331",
  "text": "明月几时有，把酒问青天。",
  "author": "苏轼",
  "work": "水调歌头",
  "section": "宋词",
  "signature": "苏轼《水调歌头》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0332",
  "text": "但愿人长久，千里共婵娟。",
  "author": "苏轼",
  "work": "水调歌头",
  "section": "宋词",
  "signature": "苏轼《水调歌头》",
  "topics": [
   "literature",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0333",
  "text": "怒发冲冠，凭阑处、潇潇雨歇。",
  "author": "岳飞",
  "work": "满江红",
  "section": "宋词",
  "signature": "岳飞《满江红》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0334",
  "text": "三十功名尘与土，八千里路云和月。",
  "author": "岳飞",
  "work": "满江红",
  "section": "宋词",
  "signature": "岳飞《满江红》",
  "topics": [
   "literature",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0335",
  "text": "莫等闲、白了少年头，空悲切。",
  "author": "岳飞",
  "work": "满江红",
  "section": "宋词",
  "signature": "岳飞《满江红》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0336",
  "text": "无可奈何花落去，似曾相识燕归来。",
  "author": "晏殊",
  "work": "浣溪沙",
  "section": "宋词",
  "signature": "晏殊《浣溪沙》",
  "topics": [
   "literature",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0337",
  "text": "生怕闲愁暗恨，多少事、欲说还休。",
  "author": "李清照",
  "work": "凤凰台上忆吹箫",
  "section": "宋词",
  "signature": "李清照《凤凰台上忆吹箫》",
  "topics": [
   "literature",
   "psychology",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0338",
  "text": "佳节又重阳，玉枕纱厨，半夜凉初透。",
  "author": "李清照",
  "work": "醉花阴",
  "section": "宋词",
  "signature": "李清照《醉花阴》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0339",
  "text": "莫道不消魂，帘卷西风，人似黄花瘦。",
  "author": "李清照",
  "work": "醉花阴",
  "section": "宋词",
  "signature": "李清照《醉花阴》",
  "topics": [
   "literature",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0340",
  "text": "寻寻觅觅，冷冷清清，凄凄惨惨戚戚。",
  "author": "李清照",
  "work": "声声慢",
  "section": "宋词",
  "signature": "李清照《声声慢》",
  "topics": [
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/宋詞三百首",
  "sourceNote": "公版《宋词三百首》所收词作；据本地公版电子文本逐字抽取，词牌与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "songci"
 },
 {
  "id": "bq_0341",
  "text": "日月忽其不淹兮，春与秋其代序。",
  "author": "屈原",
  "work": "离骚",
  "section": "楚辞",
  "signature": "屈原《离骚》",
  "topics": [
   "literature",
   "philosophy"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/楚辭",
  "sourceNote": "公版《楚辞》；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "chuci"
 },
 {
  "id": "bq_0342",
  "text": "惟草木之零落兮，恐美人之迟暮。",
  "author": "屈原",
  "work": "离骚",
  "section": "楚辞",
  "signature": "屈原《离骚》",
  "topics": [
   "literature",
   "philosophy"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/楚辭",
  "sourceNote": "公版《楚辞》；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "chuci"
 },
 {
  "id": "bq_0343",
  "text": "不抚壮而弃秽兮，何不改乎此度？",
  "author": "屈原",
  "work": "离骚",
  "section": "楚辞",
  "signature": "屈原《离骚》",
  "topics": [
   "literature",
   "philosophy"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/楚辭",
  "sourceNote": "公版《楚辞》；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "chuci"
 },
 {
  "id": "bq_0344",
  "text": "乘骐骥以驰骋兮，来吾道夫先路！",
  "author": "屈原",
  "work": "离骚",
  "section": "楚辞",
  "signature": "屈原《离骚》",
  "topics": [
   "literature",
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/楚辭",
  "sourceNote": "公版《楚辞》；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "chuci"
 },
 {
  "id": "bq_0345",
  "text": "朝饮木兰之坠露兮，夕餐秋菊之落英。",
  "author": "屈原",
  "work": "离骚",
  "section": "楚辞",
  "signature": "屈原《离骚》",
  "topics": [
   "literature",
   "philosophy"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/楚辭",
  "sourceNote": "公版《楚辞》；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "chuci"
 },
 {
  "id": "bq_0346",
  "text": "长太息以掩涕兮，哀民生之多艰。",
  "author": "屈原",
  "work": "离骚",
  "section": "楚辞",
  "signature": "屈原《离骚》",
  "topics": [
   "literature",
   "philosophy"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/楚辭",
  "sourceNote": "公版《楚辞》；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "chuci"
 },
 {
  "id": "bq_0347",
  "text": "彼竭我盈，故克之，夫大国，难测也，惧有伏焉。",
  "author": "左丘明",
  "work": "左传",
  "section": "古文观止",
  "signature": "左丘明《左传》",
  "topics": [
   "history",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/古文觀止",
  "sourceNote": "公版《古文观止》所收篇目；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "guwen_sel"
 },
 {
  "id": "bq_0348",
  "text": "臣本布衣，躬耕于南阳，苟全性命于乱世，不求闻达于诸侯。",
  "author": "诸葛亮",
  "work": "(诸葛亮)",
  "section": "古文观止",
  "signature": "诸葛亮《(诸葛亮)》",
  "topics": [
   "history",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/古文觀止",
  "sourceNote": "公版《古文观止》所收篇目；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "guwen_sel"
 },
 {
  "id": "bq_0349",
  "text": "后值倾覆，受任于败军之际，奉命于危难之间，尔来二十有一年矣。",
  "author": "诸葛亮",
  "work": "(诸葛亮)",
  "section": "古文观止",
  "signature": "诸葛亮《(诸葛亮)》",
  "topics": [
   "history",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/古文觀止",
  "sourceNote": "公版《古文观止》所收篇目；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "guwen_sel"
 },
 {
  "id": "bq_0350",
  "text": "穷且益坚，不坠青云之志。",
  "author": "王勃",
  "work": "(王勃)",
  "section": "古文观止",
  "signature": "王勃《(王勃)》",
  "topics": [
   "history",
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/古文觀止",
  "sourceNote": "公版《古文观止》所收篇目；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "guwen_sel"
 },
 {
  "id": "bq_0351",
  "text": "秦人不暇自哀，而后人哀之；后人哀之而不鉴之，亦使后人而复哀后人也。",
  "author": "杜牧",
  "work": "(杜牧)",
  "section": "古文观止",
  "signature": "杜牧《(杜牧)》",
  "topics": [
   "history",
   "wisdom"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/古文觀止",
  "sourceNote": "公版《古文观止》所收篇目；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "guwen_sel"
 },
 {
  "id": "bq_0352",
  "text": "千里马常有，而伯乐不常有。",
  "author": "韩愈",
  "work": "(韩愈)",
  "section": "古文观止",
  "signature": "韩愈《(韩愈)》",
  "topics": [
   "history",
   "wisdom",
   "efficiency"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/古文觀止",
  "sourceNote": "公版《古文观止》所收篇目；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "guwen_sel"
 },
 {
  "id": "bq_0353",
  "text": "不以物喜，不以己悲；居庙堂之高则忧其民；处江湖之远则忧其君。",
  "author": "范仲淹",
  "work": "(范仲淹)",
  "section": "古文观止",
  "signature": "范仲淹《(范仲淹)》",
  "topics": [
   "history",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/古文觀止",
  "sourceNote": "公版《古文观止》所收篇目；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "guwen_sel"
 },
 {
  "id": "bq_0354",
  "text": "其必曰：“先天下之忧而忧，后天下之乐而乐”乎。",
  "author": "范仲淹",
  "work": "(范仲淹)",
  "section": "古文观止",
  "signature": "范仲淹《(范仲淹)》",
  "topics": [
   "history",
   "wisdom",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/古文觀止",
  "sourceNote": "公版《古文观止》所收篇目；据本地公版电子文本逐字抽取，篇名与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "guwen_sel"
 },
 {
  "id": "bq_0355",
  "text": "子曰：“学而不思则罔，思而不学则殆。”",
  "author": "孔子",
  "work": "论语",
  "section": "为政篇",
  "signature": "孔子《论语·为政篇》",
  "topics": [
   "efficiency",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0356",
  "text": "子贡问曰：“孔文子何以谓之文也？”子曰：“敏而好学，不耻下问，是以谓之文也。”",
  "author": "子贡",
  "work": "论语",
  "section": "公冶长篇",
  "signature": "子贡《论语·公冶长篇》",
  "topics": [
   "efficiency",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0357",
  "text": "子贡问为仁，子曰：“工欲善其事，必先利其器。居是邦也，事其大夫之贤者，友其士之仁者。”",
  "author": "孔子",
  "work": "论语",
  "section": "卫灵公篇",
  "signature": "孔子《论语·卫灵公篇》",
  "topics": [
   "efficiency",
   "eastern",
   "psychology"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0358",
  "text": "子夏曰：“博学而笃志，切问而近思，仁在其中矣。”",
  "author": "子夏",
  "work": "论语",
  "section": "子张篇",
  "signature": "子夏《论语·子张篇》",
  "topics": [
   "efficiency",
   "eastern",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/論語",
  "sourceNote": "公版古籍《论语》；据本地公版电子文本逐字抽取，保留通行分篇与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "lunyu"
 },
 {
  "id": "bq_0359",
  "text": "上士闻道，勤而行之；中士闻道，若存若亡；下士闻道，大笑之。",
  "author": "老子",
  "work": "道德经",
  "section": "四十一章",
  "signature": "老子《道德经·四十一章》",
  "topics": [
   "efficiency",
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0360",
  "text": "合抱之木，生于毫末；九层之台，起于累土；千里之行，始于足下。",
  "author": "老子",
  "work": "道德经",
  "section": "六十四章",
  "signature": "老子《道德经·六十四章》",
  "topics": [
   "efficiency",
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/道德經",
  "sourceNote": "公版古籍《道德经》；据本地公版电子文本逐字抽取，保留通行分章与标点（个别版本用字略有差异）。",
  "verification": "text-exact",
  "sourceFile": "daodejing"
 },
 {
  "id": "bq_0361",
  "text": "有斐君子，如切如磋，如琢如磨。",
  "author": "曾子及其门人",
  "work": "大学",
  "section": "大学",
  "signature": "曾子及其门人《大学》",
  "topics": [
   "efficiency",
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/大學",
  "sourceNote": "公版古籍《大学》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "daxue"
 },
 {
  "id": "bq_0362",
  "text": "君子之道，辟如行远必自迩，辟如登高必自卑。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "efficiency",
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0363",
  "text": "博学之，审问之，慎思之，明辨之，笃行之。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "efficiency",
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0364",
  "text": "人一能之己百之，人十能之己千之。",
  "author": "子思",
  "work": "中庸",
  "section": "中庸",
  "signature": "子思《中庸》",
  "topics": [
   "efficiency",
   "philosophy",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/中庸",
  "sourceNote": "公版古籍《中庸》；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "zhongyong"
 },
 {
  "id": "bq_0365",
  "text": "学者要收拾精神，并归一路。如修德而留意于事功名誉，必无实诣；读书而寄兴于吟咏风雅，定不深心。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "efficiency",
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0366",
  "text": "读书不见圣贤，为铅椠佣；居官不爱子民，为衣冠盗；讲学不尚躬行，为口头禅；立业不思种德，为眼前花。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "efficiency",
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0367",
  "text": "勤者敏于德义，而世人借勤以济其贫；俭者淡于货利，而世人假俭以饰其吝。君子持身之符，反为小人营私之具矣。惜哉。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "efficiency",
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0368",
  "text": "善读书者，要读到手舞足蹈处，方不落筌蹄；善观物者，要观到心融神洽时，方不泥迹象。",
  "author": "洪应明",
  "work": "菜根谭",
  "section": "前集",
  "signature": "洪应明《菜根谭·前集》",
  "topics": [
   "efficiency",
   "wisdom",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/菜根譚",
  "sourceNote": "公版古籍《菜根谭》（明·洪应明）；据本地公版电子文本逐字抽取，保留通行分集与标点。",
  "verification": "text-exact",
  "sourceFile": "caigentan"
 },
 {
  "id": "bq_0369",
  "text": "一日之计种蕉，一岁之计种竹，十年之计种柳，百年之计种松。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "efficiency",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0370",
  "text": "春雨宜读书，夏雨宜弈棋，秋雨宜检藏，冬雨宜饮酒。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "efficiency",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0371",
  "text": "藏书不难，能看为难；看书不难，能读为难；读书不难，能用为难；能用不难，能记为难。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "efficiency",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0372",
  "text": "多情者，不以生死易心；好饮者，不以寒暑改量；喜读书者，不以忙闲作辍。",
  "author": "张潮",
  "work": "幽梦影",
  "section": "幽梦影",
  "signature": "张潮《幽梦影》",
  "topics": [
   "efficiency",
   "wisdom",
   "healing"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/幽夢影",
  "sourceNote": "公版古籍《幽梦影》（清·张潮）；据本地公版电子文本逐字抽取，保留通行标点。",
  "verification": "text-exact",
  "sourceFile": "ymy"
 },
 {
  "id": "bq_0373",
  "text": "维予小子，不聪敬止。日就月将，学有缉熙于光明。佛时仔肩，示我显德行。",
  "author": "佚名",
  "work": "诗经",
  "section": "周颂·闵予小子之什·敬之",
  "signature": "《诗经·敬之》",
  "topics": [
   "efficiency",
   "literature",
   "growth"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/詩經",
  "sourceNote": "公版古籍《诗经》；据本地公版电子文本逐字抽取，保留通行分篇与标点。",
  "verification": "text-exact",
  "sourceFile": "shijing"
 },
 {
  "id": "bq_0374",
  "text": "问渠那得清如许，为有源头活水来。",
  "author": "朱熹",
  "work": "观书有感（其一）",
  "section": "七言绝句",
  "signature": "朱熹《观书有感（其一）》",
  "topics": [
   "efficiency",
   "literature"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/千家詩",
  "sourceNote": "公版《千家诗》所收诗作；据本地公版电子文本逐字抽取，诗题与作者从原书标注。",
  "verification": "text-exact",
  "sourceFile": "qianjia"
 },
 {
  "id": "bq_0375",
  "text": "君子曰：学不可以已。青，取之于蓝，而青于蓝；冰，水为之，而寒于水。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0376",
  "text": "故木受绳则直，金就砺则利，君子博学而日参省乎己，则知明而行无过矣。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0377",
  "text": "吾尝终日而思矣，不如须臾之所学也；吾尝跂而望矣，不如登高之博见也。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0378",
  "text": "登高而招，臂非加长也，而见者远；顺风而呼，声非加疾也，而闻者彰。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0379",
  "text": "假舆马者，非利足也，而致千里；假舟楫者，非能水也，而绝江河。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0380",
  "text": "君子生非异也，善假于物也。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0381",
  "text": "故不积跬步，无以至千里；不积小流，无以成江海。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0382",
  "text": "锲而舍之，朽木不折；锲而不舍，金石可镂。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0383",
  "text": "目不能两视而明，耳不能两听而聪。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0384",
  "text": "是故无冥冥之志者，无昭昭之明；无惛惛之事者，无赫赫之功。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0385",
  "text": "君子之学也，入乎耳，箸乎心，布乎四体，形乎动静。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0386",
  "text": "古之学者为己，今之学者为人。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0387",
  "text": "真积力久则入，学至乎没而后止也。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "efficiency",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 },
 {
  "id": "bq_0388",
  "text": "百发失一，不足谓善射；千里跬步不至，不足谓善御。",
  "author": "荀子",
  "work": "劝学",
  "section": "劝学篇",
  "signature": "荀子《劝学》",
  "topics": [
   "growth",
   "eastern"
  ],
  "type": "classic",
  "sourceUrl": "https://zh.wikisource.org/wiki/荀子",
  "sourceNote": "公版古籍《荀子·劝学篇》；据通行本录入，并对照 Wikisource 繁体原文转简体展示，保留通行标点。",
  "verification": "manual-check",
  "sourceFile": "xunzi"
 }
]
