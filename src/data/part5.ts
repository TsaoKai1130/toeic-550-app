import type { Level } from './levels';

// Part 5 文法與單字：550 基礎 30 題（單字 8、詞性 8、時態 7、介系詞 7），另有 750／900 進階題
// 每題都有白話解析：解題線索（grammarRule）＋一句話看懂（explanation）＋其他選項為什麼不行（whyNot）＋簡短英文（explanationEn）。
// 寫解析時不用術語：用「東西／怎樣的／……地／動作」這種中文直覺來講。文字裡可用 **粗體**。
// 想新增題目：複製一筆，id 不可重複；answer 只能是 'A' | 'B' | 'C' | 'D'。

export type Letter4 = 'A' | 'B' | 'C' | 'D';
export type Part5Topic = 'vocab' | 'pos' | 'tense' | 'prep' | 'conj' | 'cond' | 'agree' | 'compare' | 'pron' | 'modal' | 'partic' | 'colloc';

export const PART5_TOPIC_LABEL: Record<Part5Topic, string> = {
  vocab: '看意思選字',
  pos: '看位置選字',
  tense: '看時間選動詞',
  prep: 'at / on / in',
  conj: '連接前後句',
  cond: '要是當初…',
  agree: '一個還是很多個',
  compare: '比一比',
  pron: '他／他的／他自己',
  modal: 'can / must / should',
  partic: '-ing 還是 -ed',
  colloc: '固定搭配',
};

export interface Part5Question {
  id: string;
  level: Level;
  topic: Part5Topic;
  /** 解題線索（白話一句），例如「後面是東西 → 放『怎樣的』」 */
  grammarRule: string;
  /** 空格用 ____ 表示 */
  stem: string;
  stemZh: string;
  options: Record<Letter4, string>;
  answer: Letter4;
  /** 一句話看懂（白話中文，可用 **粗體**） */
  explanation: string;
  /** 其他選項為什麼不行（一行） */
  whyNot: string;
  /** 簡短英文解說（2–3 句，App 預設收合） */
  explanationEn: string;
  /** 對應的文法速成課程 id（g1–g8），可省略 */
  lessonId?: string;
}

export const PART5: Part5Question[] = [
  {
    id: "p5-01",
    level: 550,
    topic: "vocab",
    grammarRule: "看意思：週五前要把東西「交出去」",
    stem: "All employees must ____ their time sheets to the office by Friday.",
    stemZh: "所有員工必須在週五前把工時表交到辦公室。",
    options: {
      A: "follow",
      B: "borrow",
      C: "submit",
      D: "cancel"
    },
    answer: "C",
    explanation: "週五前把工時表**交出去** → **submit（繳交）**。",
    whyNot: "follow 跟著／borrow 借／cancel 取消，放進去意思都不合。",
    explanationEn: "The sentence is about handing in time sheets by Friday. \"Submit\" means hand in."
  },
  {
    id: "p5-02",
    level: 550,
    topic: "vocab",
    grammarRule: "看意思：公司「找新經理」",
    stem: "The company will ____ a new marketing manager next month.",
    stemZh: "公司下個月將僱用一位新的行銷經理。",
    options: {
      A: "rent",
      B: "delay",
      C: "hire",
      D: "repair"
    },
    answer: "C",
    explanation: "公司下個月要**找一位新經理來上班**，所以選 **hire（僱用）**。",
    whyNot: "rent 租／delay 延後／repair 修理，都不能用在「人」身上。",
    explanationEn: "A company gets a new manager by hiring one. \"Hire\" means give someone a job."
  },
  {
    id: "p5-03",
    level: 550,
    topic: "vocab",
    grammarRule: "看意思：買東西的「證明」",
    stem: "Please keep your ____ as proof of purchase.",
    stemZh: "請保留你的收據作為購買證明。",
    options: {
      A: "agenda",
      B: "receipt",
      C: "luggage",
      D: "schedule"
    },
    answer: "B",
    explanation: "能證明你買過東西的那張紙就是 **receipt（收據）**。",
    whyNot: "agenda 議程／luggage 行李／schedule 行程，都不是證明。",
    explanationEn: "Proof that you bought something is a receipt."
  },
  {
    id: "p5-04",
    level: 550,
    topic: "vocab",
    grammarRule: "看意思：貨「被」暴風雨耽誤",
    stem: "The shipment was ____ because of the storm.",
    stemZh: "這批貨因為暴風雨而延誤了。",
    options: {
      A: "delayed",
      B: "hired",
      C: "approved",
      D: "attended"
    },
    answer: "A",
    explanation: "貨**被暴風雨耽誤**了 → **delayed（延誤）**。",
    whyNot: "hired／approved／attended，都跟暴風雨無關。",
    explanationEn: "A storm makes a shipment late. \"Was delayed\" means it arrived late."
  },
  {
    id: "p5-05",
    level: 550,
    topic: "vocab",
    grammarRule: "看意思：退貨後拿回「錢」",
    stem: "Customers can get a full ____ if they return the item within 30 days.",
    stemZh: "顧客如果在三十天內退回商品，可以獲得全額退款。",
    options: {
      A: "repair",
      B: "reminder",
      C: "reserve",
      D: "refund"
    },
    answer: "D",
    explanation: "退貨拿回**全部的錢** → **refund（退款）**。",
    whyNot: "repair 修理／reminder 提醒／reserve 預訂，都不對。",
    explanationEn: "When you return an item, you get your money back: a full refund."
  },
  {
    id: "p5-06",
    level: 550,
    topic: "vocab",
    grammarRule: "看意思：去「參加」會議",
    stem: "Mr. Lee will ____ the conference in Seoul next week.",
    stemZh: "李先生下週將參加在首爾舉行的研討會。",
    options: {
      A: "attend",
      B: "wait",
      C: "stay",
      D: "arrive"
    },
    answer: "A",
    explanation: "去研討會**參加** → **attend**，後面直接接活動。",
    whyNot: "wait、stay、arrive 都要先加 for / at 才能接。",
    explanationEn: "You attend a conference. The other verbs need another little word before \"the conference\"."
  },
  {
    id: "p5-07",
    level: 550,
    topic: "vocab",
    grammarRule: "看意思：報告「最晚」什麼時候交",
    stem: "The ____ for the report is Friday, so we must work fast.",
    stemZh: "報告的截止日是週五，所以我們必須加快腳步。",
    options: {
      A: "warranty",
      B: "deadline",
      C: "fare",
      D: "passport"
    },
    answer: "B",
    explanation: "報告**最晚交的那天** → **deadline（截止日）**。",
    whyNot: "warranty 保固／fare 車資／passport 護照，都無關。",
    explanationEn: "The last day to finish a report is the deadline."
  },
  {
    id: "p5-08",
    level: 550,
    topic: "vocab",
    grammarRule: "看意思：買印表機附「一年保固」",
    stem: "This printer comes with a one-year ____.",
    stemZh: "這台印表機附一年保固。",
    options: {
      A: "interview",
      B: "platform",
      C: "vacation",
      D: "warranty"
    },
    answer: "D",
    explanation: "新機器附**一年保固** → **warranty**。",
    whyNot: "interview／platform／vacation，都不是附的東西。",
    explanationEn: "New machines often come with a one-year warranty."
  },
  {
    id: "p5-09",
    level: 550,
    topic: "pos",
    grammarRule: "後面是東西 → 放「怎樣的」",
    stem: "The manager gave us ____ instructions.",
    stemZh: "經理給了我們清楚的指示。",
    options: {
      A: "clearly",
      B: "clear",
      C: "clarify",
      D: "clarity"
    },
    answer: "B",
    explanation: "東西前面放「**清楚的**」→ **clear**。",
    whyNot: "clearly 是「……地」／clarify、clarity 不是「怎樣的」。",
    explanationEn: "\"Instructions\" is a thing, so we need a describing word before it: clear.",
    lessonId: "g2"
  },
  {
    id: "p5-10",
    level: 550,
    topic: "pos",
    grammarRule: "句子講完了 → 補「怎麼做的」",
    stem: "Our team completed the project ____.",
    stemZh: "我們團隊成功完成了這個專案。",
    options: {
      A: "succeed",
      B: "successful",
      C: "success",
      D: "successfully"
    },
    answer: "D",
    explanation: "句子已完整，補「**成功地**」→ **successfully**。",
    whyNot: "succeed、success、successful 都不是「……地」。",
    explanationEn: "The sentence is already complete. We add an -ly word to say how they did it: successfully.",
    lessonId: "g2"
  },
  {
    id: "p5-11",
    level: 550,
    topic: "pos",
    grammarRule: "the 後面 → 放「一個東西」",
    stem: "Please read the ____ before you use this machine.",
    stemZh: "使用這台機器前，請先閱讀說明。",
    options: {
      A: "instruct",
      B: "instructive",
      C: "instructions",
      D: "instructively"
    },
    answer: "C",
    explanation: "the 後面接東西：「**說明書**」→ **instructions**。",
    whyNot: "instruct 是動作／另外兩個都不是東西。",
    explanationEn: "After \"the\" we need a thing: the instructions.",
    lessonId: "g2"
  },
  {
    id: "p5-12",
    level: 550,
    topic: "pos",
    grammarRule: "東西前面 → 放「怎樣的」",
    stem: "Mr. Kim is a very ____ employee.",
    stemZh: "金先生是一位非常可靠的員工。",
    options: {
      A: "reliable",
      B: "rely",
      C: "reliability",
      D: "reliably"
    },
    answer: "A",
    explanation: "員工前面放「**可靠的**」→ **reliable**。",
    whyNot: "rely 動作／reliability 東西／reliably「……地」。",
    explanationEn: "\"Employee\" is a person, so we need a describing word: a very reliable employee.",
    lessonId: "g2"
  },
  {
    id: "p5-13",
    level: 550,
    topic: "pos",
    grammarRule: "「很」容易 → 放「……地」",
    stem: "The new software is ____ easy to use.",
    stemZh: "這套新軟體非常好用。",
    options: {
      A: "extremes",
      B: "extremely",
      C: "extreme",
      D: "extremity"
    },
    answer: "B",
    explanation: "「**非常**容易」，加強 easy 用 **extremely**。",
    whyNot: "extreme、extremes、extremity 都不能加強 easy。",
    explanationEn: "We need a word that makes \"easy\" stronger: extremely easy.",
    lessonId: "g2"
  },
  {
    id: "p5-14",
    level: 550,
    topic: "pos",
    grammarRule: "your 後面 → 放「一個東西」",
    stem: "We need your ____ before we can ship the order.",
    stemZh: "在我們出貨前，需要你的核准。",
    options: {
      A: "approve",
      B: "approving",
      C: "approved",
      D: "approval"
    },
    answer: "D",
    explanation: "your 後面接東西：「你的**核准**」→ **approval**。",
    whyNot: "approve、approving、approved 都不是東西。",
    explanationEn: "After \"your\" we need a thing: your approval.",
    lessonId: "g7"
  },
  {
    id: "p5-15",
    level: 550,
    topic: "pos",
    grammarRule: "說話「怎麼說」→ 放「……地」",
    stem: "Ms. Chen speaks ____ at meetings.",
    stemZh: "陳小姐在會議上說話很有自信。",
    options: {
      A: "confidently",
      B: "confidence",
      C: "confident",
      D: "confide"
    },
    answer: "A",
    explanation: "「**很有自信地**」說話 → **confidently**。",
    whyNot: "confidence 東西／confident「……的」／confide 動作。",
    explanationEn: "It describes how she speaks, so we need an -ly word: confidently.",
    lessonId: "g2"
  },
  {
    id: "p5-16",
    level: 550,
    topic: "pos",
    grammarRule: "are very 後面 → 放「怎樣的」",
    stem: "The hotel staff are very ____.",
    stemZh: "飯店的員工非常樂於協助。",
    options: {
      A: "help",
      B: "helpfully",
      C: "helpful",
      D: "helping"
    },
    answer: "C",
    explanation: "員工「很**樂於助人**」→ **helpful（……的）**。",
    whyNot: "help、helping 不是個性／helpfully 是「……地」。",
    explanationEn: "After \"are very\" we describe the staff: very helpful.",
    lessonId: "g2"
  },
  {
    id: "p5-17",
    level: 550,
    topic: "tense",
    grammarRule: "時間字 last year → 加 -ed",
    stem: "The company ____ a new office last year.",
    stemZh: "公司去年開了一間新辦公室。",
    options: {
      A: "opened",
      B: "open",
      C: "will open",
      D: "opens"
    },
    answer: "A",
    explanation: "**last year（去年）** → 加 -ed：**opened**。",
    whyNot: "open、opens 是平常／will open 是未來。",
    explanationEn: "\"Last year\" is in the past, so add -ed: opened.",
    lessonId: "g3"
  },
  {
    id: "p5-18",
    level: 550,
    topic: "tense",
    grammarRule: "時間字 later today → will",
    stem: "I ____ you the file by email later today.",
    stemZh: "我今天稍晚會用電子郵件把檔案寄給你。",
    options: {
      A: "sending",
      B: "sent",
      C: "have sent",
      D: "will send"
    },
    answer: "D",
    explanation: "「今天**稍後**會寄給你」→ 還沒發生 → **will send**。",
    whyNot: "sending 不能單獨用／sent、have sent 是寄過了。",
    explanationEn: "\"Later today\" is in the future, so use \"will send\".",
    lessonId: "g3"
  },
  {
    id: "p5-19",
    level: 550,
    topic: "tense",
    grammarRule: "since 2020 → have + -ed",
    stem: "We ____ for this company since 2020.",
    stemZh: "我們從 2020 年起就在這家公司工作。",
    options: {
      A: "have worked",
      B: "work",
      C: "worked",
      D: "will work"
    },
    answer: "A",
    explanation: "**since 2020** 到現在 → **have worked**。",
    whyNot: "work 是平常／worked 沒到現在／will work 是未來。",
    explanationEn: "\"Since 2020\" means from 2020 until now, so use \"have worked\".",
    lessonId: "g3"
  },
  {
    id: "p5-20",
    level: 550,
    topic: "tense",
    grammarRule: "when 後面 → 用平常的樣子",
    stem: "Please call me when the package ____.",
    stemZh: "包裹到的時候請打給我。",
    options: {
      A: "will arrive",
      B: "arrives",
      C: "arriving",
      D: "arrived"
    },
    answer: "B",
    explanation: "**when** 後面講未來也用平常樣子 → **arrives**。",
    whyNot: "will arrive 不能放 when 後面／arrived 是已到。",
    explanationEn: "After \"when\", English uses the simple present even for the future: when the package arrives.",
    lessonId: "g3"
  },
  {
    id: "p5-21",
    level: 550,
    topic: "tense",
    grammarRule: "right now → is + -ing",
    stem: "Mr. Park ____ on the phone right now.",
    stemZh: "朴先生現在正在講電話。",
    options: {
      A: "talks",
      B: "talked",
      C: "will talk",
      D: "is talking"
    },
    answer: "D",
    explanation: "**right now（此刻）** → **is talking**。",
    whyNot: "talks 平常／talked 過去／will talk 未來。",
    explanationEn: "\"Right now\" means this moment, so use \"is talking\".",
    lessonId: "g3"
  },
  {
    id: "p5-22",
    level: 550,
    topic: "tense",
    grammarRule: "every day + 她 → 加 -s",
    stem: "She ____ the office at 6 P.M. every day.",
    stemZh: "她每天下午六點離開辦公室。",
    options: {
      A: "leaves",
      B: "left",
      C: "leave",
      D: "leaving"
    },
    answer: "A",
    explanation: "**every day** ＋她一個人 → 加 -s：**leaves**。",
    whyNot: "left 是過去／leave 少了 -s／leaving 不能單獨當動作。",
    explanationEn: "\"Every day\" is a habit, and \"she\" is one person, so add -s: leaves.",
    lessonId: "g3"
  },
  {
    id: "p5-23",
    level: 550,
    topic: "tense",
    grammarRule: "時間字 last week → 加 -ed",
    stem: "Last week, our staff ____ a training session.",
    stemZh: "上週我們的員工參加了一場訓練課程。",
    options: {
      A: "attend",
      B: "attending",
      C: "attended",
      D: "attends"
    },
    answer: "C",
    explanation: "**last week（上週）** → **attended**。",
    whyNot: "attend／attends 是現在／attending 不能單獨當動作。",
    explanationEn: "\"Last week\" is in the past, so add -ed: attended.",
    lessonId: "g3"
  },
  {
    id: "p5-24",
    level: 550,
    topic: "prep",
    grammarRule: "幾點鐘 → at",
    stem: "The meeting will begin ____ 2:00 P.M.",
    stemZh: "會議將在下午兩點開始。",
    options: {
      A: "for",
      B: "in",
      C: "on",
      D: "at"
    },
    answer: "D",
    explanation: "2:00 P.M. 是一個時間點 → **at**。",
    whyNot: "on 用在星期幾／in 用在月份年份／for 是「持續多久」。",
    explanationEn: "2:00 P.M. is a clock time, so use \"at\".",
    lessonId: "g5"
  },
  {
    id: "p5-25",
    level: 550,
    topic: "prep",
    grammarRule: "星期幾 → on",
    stem: "The workshop is ____ Friday.",
    stemZh: "工作坊在週五舉行。",
    options: {
      A: "in",
      B: "on",
      C: "of",
      D: "at"
    },
    answer: "B",
    explanation: "Friday 是「一天」→ 中間的圈 **on**。",
    whyNot: "in 用在月份年份／at 用在幾點鐘／of 是「……的」，都不配星期幾。",
    explanationEn: "Friday is a day, so use \"on\".",
    lessonId: "g5"
  },
  {
    id: "p5-26",
    level: 550,
    topic: "prep",
    grammarRule: "樓層 → on",
    stem: "Our office is ____ the third floor.",
    stemZh: "我們的辦公室在三樓。",
    options: {
      A: "by",
      B: "in",
      C: "on",
      D: "to"
    },
    answer: "C",
    explanation: "**樓層**像一塊地板，站在上面 → **on**。",
    whyNot: "by 在旁邊／in 在裡面／to 往某處去，都不是講「在幾樓」。",
    explanationEn: "We stand on a floor, so we say \"on the third floor\".",
    lessonId: "g5"
  },
  {
    id: "p5-27",
    level: 550,
    topic: "prep",
    grammarRule: "截止日 → by",
    stem: "Please submit the form ____ May 10.",
    stemZh: "請在五月十日前繳交表格。",
    options: {
      A: "in",
      B: "by",
      C: "at",
      D: "from"
    },
    answer: "B",
    explanation: "「**最晚** 5 月 10 日前交表格」是截止日 → **by**。",
    whyNot: "in 用在整個月／at 用在幾點鐘／from 是「從……開始」，都不是截止日。",
    explanationEn: "\"By May 10\" means no later than May 10.",
    lessonId: "g5"
  },
  {
    id: "p5-28",
    level: 550,
    topic: "prep",
    grammarRule: "一段時間 → for",
    stem: "She has worked here ____ five years.",
    stemZh: "她在這裡工作五年了。",
    options: {
      A: "during",
      B: "since",
      C: "for",
      D: "at"
    },
    answer: "C",
    explanation: "five years 是「**一段時間**」→ **for**（持續多久）。",
    whyNot: "since 接起點／during 接期間／at 接時間點。",
    explanationEn: "\"Five years\" is a length of time, so use \"for\".",
    lessonId: "g5"
  },
  {
    id: "p5-29",
    level: 550,
    topic: "prep",
    grammarRule: "後面只有東西 → during",
    stem: "The store will be closed ____ the holiday.",
    stemZh: "這家店假期期間不營業。",
    options: {
      A: "since",
      B: "during",
      C: "between",
      D: "while"
    },
    answer: "B",
    explanation: "「**在假期期間**」→ **during**。",
    whyNot: "since 從…起／between 要配 and／while 接一整句。",
    explanationEn: "\"The holiday\" is just a thing, so use \"during\" (in that time).",
    lessonId: "g6"
  },
  {
    id: "p5-30",
    level: 550,
    topic: "prep",
    grammarRule: "月份 → in",
    stem: "We will move to a new office ____ June.",
    stemZh: "我們六月將搬到新辦公室。",
    options: {
      A: "in",
      B: "on",
      C: "at",
      D: "to"
    },
    answer: "A",
    explanation: "June（六月）是一整段時間 → 最大的圈 **in**。",
    whyNot: "on 用在某一天／at 用在幾點鐘／to 是「往……去」。",
    explanationEn: "June is a month, so use \"in\".",
    lessonId: "g5"
  },
  {
    id: "p5-31",
    level: 750,
    topic: "tense",
    grammarRule: "報告「會被」寄出 → will be + -ed",
    stem: "The quarterly report ____ to all managers by Monday.",
    stemZh: "季報將在週一前寄給所有經理。",
    options: {
      A: "sending",
      B: "will be sent",
      C: "will send",
      D: "sends"
    },
    answer: "B",
    explanation: "報告**會被**寄給經理 → **will be sent**。",
    whyNot: "sending、sends、will send：報告不會自己寄。",
    explanationEn: "A report cannot send itself. It \"will be sent\" to the managers.",
    lessonId: "g4"
  },
  {
    id: "p5-32",
    level: 750,
    topic: "conj",
    grammarRule: "後面只有東西 → despite",
    stem: "____ the delay in shipping, the client was satisfied with our service.",
    stemZh: "儘管出貨延誤，客戶仍對我們的服務感到滿意。",
    options: {
      A: "Although",
      B: "Because",
      C: "Despite",
      D: "However"
    },
    answer: "C",
    explanation: "後面只有 the delay（東西）→ **Despite**。",
    whyNot: "Although、Because 要接一整句／However 是「不過」。",
    explanationEn: "\"The delay\" is just a thing, and the meaning is \"even with the delay\", so use \"Despite\".",
    lessonId: "g6"
  },
  {
    id: "p5-33",
    level: 750,
    topic: "vocab",
    grammarRule: "看意思：請「看一下」合約",
    stem: "Please ____ the attached contract and let us know if you have any questions.",
    stemZh: "請審閱附件合約，如有任何問題請告訴我們。",
    options: {
      A: "retire",
      B: "respond",
      C: "remind",
      D: "review"
    },
    answer: "D",
    explanation: "「請**仔細看過**合約」→ **review**。",
    whyNot: "retire 退休／respond 回覆／remind 提醒，都不對。",
    explanationEn: "We ask someone to read a contract carefully: review the contract."
  },
  {
    id: "p5-34",
    level: 900,
    topic: "conj",
    grammarRule: "前後是「要做到…，不然…」→ otherwise",
    stem: "Applicants must submit all documents by Friday; ____, their applications will not be considered.",
    stemZh: "應徵者必須在週五前繳交所有文件，否則申請將不予受理。",
    options: {
      A: "otherwise",
      B: "therefore",
      C: "moreover",
      D: "despite"
    },
    answer: "A",
    explanation: "「準時交，**不然**不考慮」→ **otherwise**。",
    whyNot: "therefore 所以／moreover 而且／despite 儘管。",
    explanationEn: "\"Submit by Friday, or else you will not be considered.\" \"Otherwise\" means \"or else\".",
    lessonId: "g6"
  },
  {
    id: "p5-35",
    level: 900,
    topic: "cond",
    grammarRule: "Had…＝「要是當初…」→ would have + -ed",
    stem: "Had the shipment arrived on time, we ____ the order to the customer yesterday.",
    stemZh: "如果貨物準時抵達，我們昨天就已經把訂單送到客戶手上了。",
    options: {
      A: "would deliver",
      B: "would have delivered",
      C: "delivered",
      D: "will deliver"
    },
    answer: "B",
    explanation: "要是**當初** → **would have delivered**。",
    whyNot: "其他三個都沒有「要是當初」的意思。",
    explanationEn: "\"Had the shipment arrived\" means \"if it had arrived (but it did not)\". So we say \"would have delivered\"."
  }
];
