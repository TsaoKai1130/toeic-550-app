import type { Level } from './levels';

// 文法速成 20 課（550×8、750×6、900×6）：零術語「3 秒大白話」版
// 寫法原則：先用中文直覺講懂，再給「英文 ↔ 中文」逐字對照，最後才放英文解說（預設收合）。
// 文字裡用 **粗體** 標出重點，App 會自動加粗。

export interface WordPair {
  en: string;
  zh: string;
  /** 重點字（會用藍色標出） */
  key?: boolean;
}

export interface VisualPair {
  /** 這一組在示範什麼（白話） */
  caption: string;
  parts: WordPair[];
}

export interface GrammarExample {
  en: string;
  zh: string;
  /** 例句裡要標出來的重點字 */
  highlight: string;
}

export interface DailyExample {
  en: string;
  zh: string;
  scene: string;
}

export interface GrammarLesson {
  id: string;
  /** 550 基礎／750 進階／900 金色：切換等級時依這個顯示 */
  level: Level;
  /** Ionicons 圖示名稱 */
  icon: string;
  /** 白話課名 */
  titleZh: string;
  titleEn: string;
  /** 課本上的正式名稱（給想對照課本的人看，放在小字） */
  textbookName: string;
  /** 一句話口訣 */
  hook: string;
  /** 3 秒大白話（可用 **粗體**） */
  plain: string;
  /** 小抄：2–5 條超短規則 */
  tips: string[];
  /** 中文直覺對照塊：英文逐字對上中文 */
  visualPairs: VisualPair[];
  /** 多益例句 */
  examples: GrammarExample[];
  /** 日常生活例句 */
  dailyExamples: DailyExample[];
  /** ❌／✅ 一眼對比 */
  compare: { wrong: string; right: string; whyZh: string };
  /** 英文版解說（App 預設收合） */
  summaryEn: string;
  /** 5 步驟互動流程 */
  steps: LessonSteps;
  quickCheck: {
    question: string;
    questionZh: string;
    options: string[];
    /** 正確選項的索引（0 開始） */
    answer: number;
    explanationZh: string;
    explanationEn: string;
  };
}

const BASE: Omit<GrammarLesson, 'steps'>[] = [
  {
    id: 'g1',
    level: 550,
    icon: 'git-commit-outline',
    titleZh: '一句話的骨架：誰＋做了什麼',
    titleEn: 'Who + Does What',
    textbookName: '課本叫：基本句型（主詞＋動詞＋受詞）',
    hook: '先找「誰」，再找「做了什麼」。一句話只放一個主要動作。',
    plain:
      '英文句子跟中文一樣，一定要有**「誰」**跟**「做了什麼」**：「經理**核准了**預算」。\n看到空格先問自己：這句話**已經有動作了嗎？**\n沒有 → 空格就是**動作**；已經有 → 空格就**不是動作**。',
    tips: [
      '先圈「誰」：The manager、Ms. Chen、Our team',
      '再找「做了什麼」：approved、checks、will send',
      '一句話只能有一個主要動作，不能兩個動作擠在一起',
    ],
    visualPairs: [
      {
        caption: '誰 → 做了什麼 → 什麼東西',
        parts: [
          { en: 'The manager', zh: '經理' },
          { en: 'approved', zh: '核准了', key: true },
          { en: 'the budget.', zh: '預算' },
        ],
      },
      {
        caption: '有「誰」、缺動作 → 空格填動作',
        parts: [
          { en: 'Ms. Chen', zh: '陳小姐' },
          { en: 'checks', zh: '檢查', key: true },
          { en: 'the report', zh: '報告' },
          { en: 'every Friday.', zh: '每週五' },
        ],
      },
    ],
    examples: [
      { en: 'The manager approved the budget.', zh: '經理核准了預算。', highlight: 'approved' },
      { en: 'Our team will send the invoice tomorrow.', zh: '我們團隊明天會寄出請款單。', highlight: 'will send' },
      { en: 'The new printer works well.', zh: '新的印表機很好用。', highlight: 'works' },
    ],
    dailyExamples: [
      { en: 'I drink coffee every morning.', zh: '我每天早上都喝咖啡。', scene: '日常習慣' },
      { en: 'My mom cooks dinner on weekends.', zh: '我媽週末會煮晚餐。', scene: '家人聊天' },
    ],
    compare: {
      wrong: 'The manager approval the budget.',
      right: 'The manager approved the budget.',
      whyZh: 'approval 是「一份核准」，像一個東西，不是動作。句子少了動作，要用 approved（核准了）。',
    },
    summaryEn:
      'Every sentence needs a "who" and a "does what". First find the person or thing, then find the action. If the action is missing, the blank is the action.',
    quickCheck: {
      question: 'Ms. Chen ____ the sales report every Friday.',
      questionZh: '陳小姐每週五檢查業績報告。',
      options: ['checks', 'checking', 'to check'],
      answer: 0,
      explanationZh: '句子有「誰」（Ms. Chen），卻還沒有動作 → 空格放動作 checks（檢查）。她一個人、每週都做，動作加 -s。',
      explanationEn: 'The sentence has a "who" (Ms. Chen) but no action yet. "Checks" is the action. One person + every week → add -s.',
    },
  },
  {
    id: 'g2',
    level: 550,
    icon: 'shapes-outline',
    titleZh: '看懂字的長相：哪裡放什麼字',
    titleEn: 'Where Each Word Goes',
    textbookName: '課本叫：詞性（名詞、形容詞、副詞）',
    hook: '東西前面放「怎樣的」，動作後面放「怎麼做的」，看到 -ly 就是「……地」。',
    plain:
      '不用背詞性！英文跟中文一樣：\n**東西前面放「怎樣的」**：一個**清楚的**計畫 = a **clear** plan。\n**動作後面放「怎麼做的」**：看到 **-ly** 就想成中文的「**……地**」，像「很快**地**」= **quickly**。',
    tips: [
      'a / the / your 後面 → 放「一個東西」（plan、approval、instructions）',
      '東西前面 → 放「怎樣的」（clear、reliable、helpful）',
      '動作旁邊 → 放「……地」（quickly、clearly，多半 -ly 結尾）',
      'is / are 後面 → 放「怎樣的」（is helpful 很有幫助）',
    ],
    visualPairs: [
      {
        caption: '東西前面放「怎樣的」',
        parts: [
          { en: 'a', zh: '一個' },
          { en: 'clear', zh: '清楚的', key: true },
          { en: 'plan', zh: '計畫' },
        ],
      },
      {
        caption: '動作後面放「……地」',
        parts: [
          { en: 'finish', zh: '完成' },
          { en: 'quickly', zh: '很快地', key: true },
        ],
      },
      {
        caption: 'is 後面放「怎樣的」',
        parts: [
          { en: 'The staff', zh: '員工' },
          { en: 'are', zh: '很' },
          { en: 'helpful', zh: '有幫助的', key: true },
        ],
      },
    ],
    examples: [
      { en: 'Ms. Lin gave a clear presentation.', zh: '林小姐做了一場清楚的簡報。', highlight: 'clear' },
      { en: 'The team finished the project quickly.', zh: '團隊很快地完成了專案。', highlight: 'quickly' },
      { en: 'We need your approval before Friday.', zh: '週五前我們需要你的核准。', highlight: 'approval' },
    ],
    dailyExamples: [
      { en: 'This cake is really delicious.', zh: '這個蛋糕真的很好吃。', scene: '點餐聊天' },
      { en: 'Please drive slowly.', zh: '請慢慢地開。', scene: '搭車' },
    ],
    compare: {
      wrong: 'She gave a very clearly presentation.',
      right: 'She gave a very clear presentation.',
      whyZh: '後面是「簡報」這個東西，要用「清楚的」clear；clearly 是「清楚地」，用來形容動作。',
    },
    summaryEn:
      'Look at the word right after the blank. Before a thing, use a describing word (clear plan). Next to an action, use an -ly word (finish quickly).',
    quickCheck: {
      question: 'The hotel offers ____ service to all guests.',
      questionZh: '這家飯店為所有住客提供優質的服務。',
      options: ['excellent', 'excellently', 'excel', 'excellence'],
      answer: 0,
      explanationZh: '後面是 service（服務）這個東西 → 前面放「怎樣的」：excellent（很棒的）服務。',
      explanationEn: '"Service" is a thing, so we need a describing word before it: excellent service.',
    },
  },
  {
    id: 'g3',
    level: 550,
    icon: 'time-outline',
    titleZh: '看時間字，秒選動詞長相',
    titleEn: 'Time Words Pick the Verb',
    textbookName: '課本叫：時態（過去式、未來式、完成式…）',
    hook: '先找時間字：昨天加 -ed，明天放 will，現在正在用 -ing。',
    plain:
      '不用背五大時態名稱！先找句子裡的**時間字**：\n**昨天（yesterday）／上週（last week）** → 動詞加 **-ed**。\n**明天（tomorrow）／下週（next week）** → 前面加 **will**。',
    tips: [
      '昨天、上週、去年（yesterday、last…）→ 加 -ed：opened',
      '明天、下週（tomorrow、next…）→ will + 動作：will open',
      '每天、每週（every day）→ 動作本身；他／她一個人要加 -s：opens',
      '現在正在（now、right now）→ is / are + -ing：is talking',
      '從某時到現在（since 2020、for 5 years）→ have + -ed：have worked',
    ],
    visualPairs: [
      {
        caption: '過去的時間字 → 加 -ed',
        parts: [
          { en: 'We', zh: '我們' },
          { en: 'opened', zh: '開了', key: true },
          { en: 'a store', zh: '一間店' },
          { en: 'last year.', zh: '去年', key: true },
        ],
      },
      {
        caption: '未來的時間字 → will',
        parts: [
          { en: 'I', zh: '我' },
          { en: 'will call', zh: '會打給', key: true },
          { en: 'you', zh: '你' },
          { en: 'tomorrow.', zh: '明天', key: true },
        ],
      },
      {
        caption: '從以前到現在 → have + -ed',
        parts: [
          { en: 'I', zh: '我' },
          { en: 'have lived', zh: '一直住', key: true },
          { en: 'here', zh: '在這裡' },
          { en: 'since 2019.', zh: '從 2019 年起', key: true },
        ],
      },
    ],
    examples: [
      { en: 'Mr. Wang joined the company last year.', zh: '王先生去年加入公司。', highlight: 'joined' },
      { en: 'We will announce the results next Monday.', zh: '我們下週一會公布結果。', highlight: 'will announce' },
      { en: 'She has worked here since 2021.', zh: '她從 2021 年起就在這裡工作。', highlight: 'has worked' },
    ],
    dailyExamples: [
      { en: "I'm watching a drama right now.", zh: '我現在正在追劇。', scene: '朋友聊天' },
      { en: 'I have lived in Taichung since 2019.', zh: '我從 2019 年就住在台中。', scene: '自我介紹' },
    ],
    compare: {
      wrong: 'The package arrive yesterday.',
      right: 'The package arrived yesterday.',
      whyZh: '看到 yesterday（昨天）→ 已經發生了，動詞要加 -ed：arrived。',
    },
    summaryEn:
      'Find the time word first. Yesterday / last week → add -ed. Tomorrow / next week → use will. Right now → is / are + -ing.',
    quickCheck: {
      question: 'The company ____ a new branch in Kaohsiung next month.',
      questionZh: '公司下個月將在高雄開設新分店。',
      options: ['opened', 'will open', 'has opened', 'opening'],
      answer: 1,
      explanationZh: '時間字是 next month（下個月）→ 還沒發生，用 will open（將會開）。',
      explanationEn: '"Next month" is in the future, so use "will open".',
    },
  },
  {
    id: 'g4',
    level: 550,
    icon: 'cube-outline',
    titleZh: '東西「被」怎樣了',
    titleEn: 'Things Get Done',
    textbookName: '課本叫：被動語態（be 動詞＋過去分詞）',
    hook: '包裹不會自己寄出去 → 看到 is / was + -ed，就翻成「被……」。',
    plain:
      '人可以「做」動作，但**包裹、信件、會議不會自己動**，只能「**被**寄出、**被**取消」。\n只要看到 **is / was + 動詞-ed**，翻成「**被……**」就對了！',
    tips: [
      'is / are + -ed → 現在被…：is checked 被檢查',
      'was / were + -ed → 之前被…：was canceled 被取消了',
      'will be + -ed → 之後會被…：will be sent 會被寄出',
      '前面是東西（package、report、meeting）→ 先想「被」',
    ],
    visualPairs: [
      {
        caption: '東西不會自己動 → 「被」寄出',
        parts: [
          { en: 'The package', zh: '包裹' },
          { en: 'was shipped', zh: '被寄出了', key: true },
          { en: 'yesterday.', zh: '昨天' },
        ],
      },
      {
        caption: '會議「被」取消',
        parts: [
          { en: 'The meeting', zh: '會議' },
          { en: 'was canceled.', zh: '被取消了', key: true },
        ],
      },
      {
        caption: '之後「會被」寄出',
        parts: [
          { en: 'The report', zh: '報告' },
          { en: 'will be sent', zh: '會被寄出', key: true },
          { en: 'on Monday.', zh: '週一' },
        ],
      },
    ],
    examples: [
      { en: 'The meeting was postponed until Friday.', zh: '會議被延到週五了。', highlight: 'was postponed' },
      { en: 'Your order has been shipped.', zh: '您的訂單已經被寄出了。', highlight: 'has been shipped' },
      { en: 'All reports must be submitted by noon.', zh: '所有報告必須在中午前被交出。', highlight: 'be submitted' },
    ],
    dailyExamples: [
      { en: 'My bike was stolen last night!', zh: '我的腳踏車昨晚被偷了！', scene: '生活小事' },
      { en: 'This photo was taken in Kenting.', zh: '這張照片是在墾丁被拍的。', scene: '旅行分享' },
    ],
    compare: {
      wrong: 'The package was deliver yesterday.',
      right: 'The package was delivered yesterday.',
      whyZh: '「被送達」要用 was + -ed 的長相：delivered，不能只有 deliver。',
    },
    summaryEn:
      'Packages, letters, and meetings cannot act by themselves. Something happens to them. Use is / was + -ed and read it as "was done".',
    quickCheck: {
      question: 'The new products ____ at the trade show last week.',
      questionZh: '新產品上週在商展中被發表。',
      options: ['introduced', 'were introduced', 'introducing', 'introduce'],
      answer: 1,
      explanationZh: '產品不會自己發表，是「被」發表 → were + -ed：were introduced。last week 是過去，所以用 were。',
      explanationEn: 'Products cannot introduce themselves. They "were introduced". Last week → past, so "were".',
    },
  },
  {
    id: 'g5',
    level: 550,
    icon: 'location-outline',
    titleZh: 'at、on、in：從小到大',
    titleEn: 'At, On, In: Small to Big',
    textbookName: '課本叫：時間與地點介系詞',
    hook: 'at 一個點、on 一天、in 一大段；by 是「最晚」，for 是「持續多久」。',
    plain:
      '想像**從小到大**三個圈：\n**at** 最小 → 一個點（**3 點**、某個地址）。\n**on** 中間 → 一天、一層樓（**星期五**、**五樓**）。\n**in** 最大 → 一大段（**六月**、**2026 年**、台北）。',
    tips: [
      'at + 幾點：at 3 P.M.',
      'on + 星期幾／幾月幾號／樓層：on Friday、on the 5th floor',
      'in + 月份／年份／城市：in June、in Taipei',
      'by + 時間 = 最晚在那之前（截止日）：by Friday',
      'for + 一段時間 = 持續多久：for five years',
    ],
    visualPairs: [
      {
        caption: '最小的點：幾點鐘',
        parts: [
          { en: 'at', zh: '在', key: true },
          { en: '3 P.M.', zh: '下午三點' },
        ],
      },
      {
        caption: '中間：一天',
        parts: [
          { en: 'on', zh: '在', key: true },
          { en: 'Friday', zh: '星期五' },
        ],
      },
      {
        caption: '最大：一整個月',
        parts: [
          { en: 'in', zh: '在', key: true },
          { en: 'June', zh: '六月' },
        ],
      },
      {
        caption: '截止日：最晚在…之前',
        parts: [
          { en: 'by', zh: '最晚在', key: true },
          { en: 'Friday', zh: '星期五之前' },
        ],
      },
    ],
    examples: [
      { en: 'The meeting starts at 2 P.M.', zh: '會議下午兩點開始。', highlight: 'at 2 P.M.' },
      { en: 'Please return the form by Friday.', zh: '請最晚在週五前交回表格。', highlight: 'by Friday' },
      { en: 'The office is on the fifth floor.', zh: '辦公室在五樓。', highlight: 'on the fifth floor' },
    ],
    dailyExamples: [
      { en: "Let's meet at seven on Saturday.", zh: '我們星期六七點見。', scene: '約朋友' },
      { en: 'My birthday is in May.', zh: '我的生日在五月。', scene: '聊天' },
    ],
    compare: {
      wrong: 'Please submit the report until Friday.',
      right: 'Please submit the report by Friday.',
      whyZh: '「最晚週五要交」是截止日 → 用 by。until 是「一直持續到」，像「營業到週五」。',
    },
    summaryEn:
      'Think small to big: at for a clock time, on for a day, in for a month or year. "By" means "no later than". "For" means "how long".',
    quickCheck: {
      question: 'The seminar will start ____ 10:30 A.M.',
      questionZh: '研討會將在上午十點半開始。',
      options: ['on', 'in', 'at', 'during'],
      answer: 2,
      explanationZh: '10:30 是一個時間點（幾點鐘）→ 最小的圈 at。',
      explanationEn: '10:30 is a clock time, so use "at".',
    },
  },
  {
    id: 'g6',
    level: 550,
    icon: 'swap-horizontal-outline',
    titleZh: 'although 還是 despite？看後面有沒有動作',
    titleEn: 'Full Sentence or Just a Thing?',
    textbookName: '課本叫：連接詞 vs. 介系詞',
    hook: '後面有「誰＋做了什麼」→ although / because；後面只有一個東西 → despite / because of。',
    plain:
      '「雖然」跟「因為」各有兩個字，**意思一樣、只是後面接的東西不同**：\n後面是**一整句話**（有動作）→ **although**、**because**。\n後面只有**一個東西**（沒有動作）→ **despite**、**because of**。\n解題：看空格到逗號前，**有沒有動作**就好！',
    tips: [
      '接一整句（有動作）：although、because、while、when',
      '接一個東西（沒動作）：despite、because of、during',
      'otherwise = 不然的話；however = 不過',
    ],
    visualPairs: [
      {
        caption: '後面有動作 → although',
        parts: [
          { en: 'Although', zh: '雖然', key: true },
          { en: 'it', zh: '天氣' },
          { en: 'rained,', zh: '下雨了' },
          { en: 'we went out.', zh: '我們還是出門' },
        ],
      },
      {
        caption: '後面只有東西 → despite',
        parts: [
          { en: 'Despite', zh: '儘管', key: true },
          { en: 'the rain,', zh: '這場雨' },
          { en: 'we went out.', zh: '我們還是出門' },
        ],
      },
    ],
    examples: [
      { en: 'The flight was delayed because of the heavy rain.', zh: '班機因為大雨而延誤。', highlight: 'because of' },
      { en: 'Although the price was high, we bought the machine.', zh: '雖然價格很高，我們還是買了那台機器。', highlight: 'Although' },
      { en: 'Despite the bad weather, the event was a success.', zh: '儘管天氣不好，活動還是很成功。', highlight: 'Despite' },
    ],
    dailyExamples: [
      { en: "I'm tired because I worked late.", zh: '我很累，因為我工作到很晚。', scene: '下班聊天' },
      { en: 'We stayed home because of the typhoon.', zh: '因為颱風，我們待在家。', scene: '生活小事' },
    ],
    compare: {
      wrong: 'We stayed home because the storm.',
      right: 'We stayed home because of the storm.',
      whyZh: 'the storm（暴風雨）只是一個東西、沒有動作 → 要用 because of。',
    },
    summaryEn:
      'Look after the blank. If there is a full sentence with an action, use although or because. If there is only a thing, use despite or because of.',
    quickCheck: {
      question: '____ the heavy traffic, Mr. Lee arrived on time.',
      questionZh: '儘管交通壅塞，李先生還是準時抵達。',
      options: ['Although', 'Despite', 'Because', 'While'],
      answer: 1,
      explanationZh: '空格後只有 the heavy traffic（塞車）這個東西、沒有動作；意思是「儘管」→ Despite。',
      explanationEn: '"The heavy traffic" is just a thing with no action, and the meaning is "even with", so use "Despite".',
    },
  },
  {
    id: 'g7',
    level: 550,
    icon: 'people-outline',
    titleZh: '她、她的、她自己：看位置換字',
    titleEn: 'She, Her, Herself',
    textbookName: '課本叫：代名詞與所有格',
    hook: '後面緊接著一個東西 → 用「誰的」：my、your、his、her、our、their。',
    plain:
      '中文只要加「的」，英文要**換一個字**：\n**她** she → **她的** her → **她自己** herself。\n看到空格後面緊接著**一個東西**（assistant 助理、desk 桌子）→ 用「**誰的**」。',
    tips: [
      '我 I → 我的 my → 給我 me',
      '他 he → 他的 his → 給他 him',
      '她 she → 她的 her → 給她 her',
      '我們 we → 我們的 our → 給我們 us',
      '他們 they → 他們的 their → 給他們 them',
    ],
    visualPairs: [
      {
        caption: '後面是東西 → 「誰的」',
        parts: [
          { en: 'She', zh: '她' },
          { en: 'called', zh: '打給' },
          { en: 'her', zh: '她的', key: true },
          { en: 'assistant.', zh: '助理' },
        ],
      },
      {
        caption: '自己一個人做 → 「自己」',
        parts: [
          { en: 'He', zh: '他' },
          { en: 'did it', zh: '做完了' },
          { en: 'by himself.', zh: '靠他自己', key: true },
        ],
      },
    ],
    examples: [
      { en: 'Please send us your resume.', zh: '請把你的履歷寄給我們。', highlight: 'your' },
      { en: 'Mr. Ito finished the report by himself.', zh: '伊藤先生靠自己完成了報告。', highlight: 'by himself' },
      { en: 'The employees moved their desks to the new office.', zh: '員工們把他們的桌子搬到新辦公室。', highlight: 'their' },
    ],
    dailyExamples: [
      { en: 'Can you help me with this?', zh: '你可以幫我弄一下這個嗎？', scene: '請人幫忙' },
      { en: 'Is this your phone?', zh: '這是你的手機嗎？', scene: '朋友聊天' },
    ],
    compare: {
      wrong: 'Please give the files to she.',
      right: 'Please give the files to her.',
      whyZh: '「給她」要用 her。she 只能放在句子最前面當「誰」。',
    },
    summaryEn:
      'English changes the word instead of adding "的". If a thing comes right after the blank, use my / your / his / her / our / their.',
    quickCheck: {
      question: 'Ms. Ortiz asked ____ assistant to book a hotel room.',
      questionZh: 'Ortiz 小姐請她的助理預訂一間飯店房間。',
      options: ['she', 'her', 'hers', 'herself'],
      answer: 1,
      explanationZh: '後面緊接著 assistant（助理）這個東西 → 用「她的」her。',
      explanationEn: '"Assistant" comes right after the blank, so we need "her" (她的).',
    },
  },
  {
    id: 'g8',
    level: 550,
    icon: 'bar-chart-outline',
    titleZh: '比一比：-er、more、the most',
    titleEn: 'Comparing Things',
    textbookName: '課本叫：比較級與最高級',
    hook: '兩個比 → -er / more + than；選第一名 → the -est / the most。',
    plain:
      '**兩個比較** → 字尾加 **-er**，或前面放 **more**，後面常跟 **than（比）**。\n**三個以上選第一名** → **the -est** 或 **the most**。\n短的字（cheap、fast）加 -er；長的字（comfortable、expensive）用 more。',
    tips: [
      '看到 than → 一定是「比較…」：cheaper than、more useful than',
      '看到 the ___ in / of → 選「最…」：the cheapest、the most popular',
      'good → better → the best（不規則，直接背）',
      '-er 和 more 不能一起用：more cheaper ✗',
    ],
    visualPairs: [
      {
        caption: '兩個比 → -er + than',
        parts: [
          { en: 'This one', zh: '這個' },
          { en: 'is cheaper', zh: '比較便宜', key: true },
          { en: 'than that one.', zh: '比那個' },
        ],
      },
      {
        caption: '長的字 → more',
        parts: [
          { en: 'more comfortable', zh: '比較舒服', key: true },
          { en: 'than before', zh: '比以前' },
        ],
      },
      {
        caption: '選第一名 → the most',
        parts: [
          { en: 'the most popular', zh: '最受歡迎的', key: true },
          { en: 'item', zh: '商品' },
        ],
      },
    ],
    examples: [
      { en: 'The new model is lighter than the old one.', zh: '新款比舊款輕。', highlight: 'lighter than' },
      { en: 'This is the most popular product in our store.', zh: '這是我們店裡最受歡迎的商品。', highlight: 'the most popular' },
      { en: 'Our sales this year are better than last year.', zh: '我們今年的業績比去年好。', highlight: 'better than' },
    ],
    dailyExamples: [
      { en: 'This bubble tea is sweeter than that one.', zh: '這杯珍奶比那杯甜。', scene: '點飲料' },
      { en: 'Taipei 101 is the tallest building in Taiwan.', zh: '台北 101 是台灣最高的建築。', scene: '旅行介紹' },
    ],
    compare: {
      wrong: 'This laptop is more cheaper than that one.',
      right: 'This laptop is cheaper than that one.',
      whyZh: 'cheap 是短字，加 -er 就好；-er 和 more 只能選一個。',
    },
    summaryEn:
      'Comparing two things: add -er or use more, often with "than". Picking number one: use the -est or the most.',
    quickCheck: {
      question: 'The second hotel was ____ than the first one.',
      questionZh: '第二間飯店比第一間舒適。',
      options: ['comfortable', 'more comfortable', 'most comfortable', 'comfortably'],
      answer: 1,
      explanationZh: '看到 than（比）→ 兩個在比；comfortable 是長字 → more comfortable。',
      explanationEn: '"Than" means we compare two things. "Comfortable" is a long word, so use "more comfortable".',
    },
  },
  {
    "id": "g9",
    "level": 750,
    "icon": "hourglass-outline",
    "titleZh": "從過去到現在：已經做了／一直做",
    "titleEn": "Have + Done",
    "textbookName": "課本叫：現在完成式",
    "hook": "「已經做完」或「從以前到現在一直做」→ have / has + -ed",
    "plain": "想說「**已經**做完了」，或「**從以前一直到現在**」，就用 **have / has + 動詞-ed**。\n只講「昨天」這種**過去的那一刻**，就只用 -ed，不加 have。",
    "tips": [
      "already（已經）、since 2020、for 3 years → have + -ed",
      "yesterday、last week 這種「那一刻」→ 只用 -ed",
      "他／她／一個人 → has；我、你、我們 → have"
    ],
    "visualPairs": [
      {
        "caption": "已經做完了",
        "parts": [
          {
            "en": "I",
            "zh": "我"
          },
          {
            "en": "have finished",
            "zh": "已經完成了",
            "key": true
          },
          {
            "en": "the report",
            "zh": "報告"
          }
        ]
      },
      {
        "caption": "一直到現在",
        "parts": [
          {
            "en": "She",
            "zh": "她"
          },
          {
            "en": "has worked",
            "zh": "一直在工作",
            "key": true
          },
          {
            "en": "here",
            "zh": "這裡"
          },
          {
            "en": "since 2020",
            "zh": "從 2020 年起"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "We have finished the report.",
        "zh": "我們已經完成報告了。",
        "highlight": "have finished"
      },
      {
        "en": "She has worked here since 2020.",
        "zh": "她從 2020 年到現在都在這裡工作。",
        "highlight": "has worked"
      }
    ],
    "dailyExamples": [
      {
        "en": "I have lived here for five years.",
        "zh": "我住在這裡五年了。",
        "scene": "自我介紹"
      },
      {
        "en": "Have you eaten lunch?",
        "zh": "你吃午餐了嗎？",
        "scene": "打招呼"
      }
    ],
    "compare": {
      "wrong": "I have finished it yesterday.",
      "right": "I finished it yesterday.",
      "whyZh": "yesterday 是過去的那一刻，不能加 have；只用 finished。"
    },
    "summaryEn": "Use have / has + -ed for something finished already, or something that started in the past and continues now. For one exact past moment (yesterday), use only -ed.",
    "quickCheck": {
      "question": "We ____ the report already.",
      "questionZh": "我們已經完成報告了。",
      "options": [
        "have finished",
        "finishing",
        "to finish"
      ],
      "answer": 0,
      "explanationZh": "already（已經）→ have + finished（完成了）。",
      "explanationEn": "\"Already\" tells us it is done by now, so use have + finished."
    }
  },
  {
    "id": "g10",
    "level": 750,
    "icon": "swap-horizontal-outline",
    "titleZh": "接 to 做 還是 做-ing？",
    "titleEn": "To Do or Doing",
    "textbookName": "課本叫：不定詞與動名詞",
    "hook": "想要、打算 → to 做；享受、完成 → 做-ing",
    "plain": "有些動作字，後面要接「**to ＋ 動作**」；有些要接「**動作-ing**」。記幾個常見的就夠：\n**想要、打算、決定** → **to 做**：want **to go**\n**享受、完成、避免** → **做-ing**：enjoy **working**",
    "tips": [
      "want / plan / decide + to 做",
      "enjoy / finish / avoid + 做-ing",
      "整組一起背：want to go、enjoy working"
    ],
    "visualPairs": [
      {
        "caption": "想要 → to 做",
        "parts": [
          {
            "en": "I",
            "zh": "我"
          },
          {
            "en": "want",
            "zh": "想要"
          },
          {
            "en": "to go",
            "zh": "去",
            "key": true
          },
          {
            "en": "home",
            "zh": "回家"
          }
        ]
      },
      {
        "caption": "享受 → 做-ing",
        "parts": [
          {
            "en": "She",
            "zh": "她"
          },
          {
            "en": "enjoys",
            "zh": "喜歡"
          },
          {
            "en": "working",
            "zh": "工作",
            "key": true
          },
          {
            "en": "here",
            "zh": "在這裡"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "We plan to open a new store.",
        "zh": "我們打算開一家新店。",
        "highlight": "to open"
      },
      {
        "en": "He finished writing the report.",
        "zh": "他寫完了報告。",
        "highlight": "writing"
      }
    ],
    "dailyExamples": [
      {
        "en": "I want to go home.",
        "zh": "我想回家。",
        "scene": "下班"
      },
      {
        "en": "I enjoy cooking.",
        "zh": "我喜歡煮菜。",
        "scene": "聊興趣"
      }
    ],
    "compare": {
      "wrong": "I enjoy to work here.",
      "right": "I enjoy working here.",
      "whyZh": "enjoy（享受）後面要接做-ing，不接 to。"
    },
    "summaryEn": "Some verbs take \"to + verb\" (want to go, plan to open). Others take \"verb + -ing\" (enjoy working, finish writing). Learn them in pairs.",
    "quickCheck": {
      "question": "She decided ____ a new job.",
      "questionZh": "她決定找一份新工作。",
      "options": [
        "to find",
        "finding",
        "find"
      ],
      "answer": 0,
      "explanationZh": "decided（決定）→ to 做：to find（去找）。",
      "explanationEn": "\"Decide\" is followed by \"to + verb\": decided to find."
    }
  },
  {
    "id": "g11",
    "level": 750,
    "icon": "people-outline",
    "titleZh": "用 who / which 多補充一句",
    "titleEn": "Who and Which",
    "textbookName": "課本叫：關係代名詞",
    "hook": "補充說明「人」用 who，說明「東西」用 which",
    "plain": "想**多補充一句**，說明剛提到的人或東西，就接 **who / which**：\n**人** → **who**：the man **who** called（打電話來的那個人）\n**東西** → **which**：the report **which** I wrote（我寫的那份報告）",
    "tips": [
      "人 → who",
      "東西 → which",
      "先說人或東西，馬上接 who / which 補充"
    ],
    "visualPairs": [
      {
        "caption": "人 → who",
        "parts": [
          {
            "en": "the man",
            "zh": "那位男士"
          },
          {
            "en": "who",
            "zh": "（人）",
            "key": true
          },
          {
            "en": "called",
            "zh": "打來"
          }
        ]
      },
      {
        "caption": "東西 → which",
        "parts": [
          {
            "en": "the report",
            "zh": "那份報告"
          },
          {
            "en": "which",
            "zh": "（東西）",
            "key": true
          },
          {
            "en": "I wrote",
            "zh": "我寫的"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "The woman who called is my boss.",
        "zh": "剛打來的女士是我老闆。",
        "highlight": "who"
      },
      {
        "en": "The report which I sent is ready.",
        "zh": "我寄的那份報告好了。",
        "highlight": "which"
      }
    ],
    "dailyExamples": [
      {
        "en": "I know a man who fixes phones.",
        "zh": "我認識一個修手機的人。",
        "scene": "朋友聊天"
      },
      {
        "en": "This is the cake which I made.",
        "zh": "這是我做的蛋糕。",
        "scene": "分享"
      }
    ],
    "compare": {
      "wrong": "The man which called is here.",
      "right": "The man who called is here.",
      "whyZh": "那位男士是「人」，要用 who，不用 which。"
    },
    "summaryEn": "Use \"who\" after a person and \"which\" after a thing, to add a little more information.",
    "quickCheck": {
      "question": "The manager ____ hired me is here.",
      "questionZh": "僱用我的經理在這裡。",
      "options": [
        "who",
        "which",
        "what"
      ],
      "answer": 0,
      "explanationZh": "manager（經理）是人 → who。",
      "explanationEn": "\"Manager\" is a person, so use \"who\"."
    }
  },
  {
    "id": "g12",
    "level": 750,
    "icon": "chatbubble-outline",
    "titleZh": "禮貌開口：could / would / should",
    "titleEn": "Polite Asking",
    "textbookName": "課本叫：助動詞（情態動詞）",
    "hook": "客氣請求 Could you…？邀請 Would you like…？建議 should",
    "plain": "想**客氣地請別人幫忙**，就把 can 換成 **could**：Could you send it?\n問對方**要不要**，用 **Would you like…?**\n給人**建議**，用 **should**（應該）。",
    "tips": [
      "Could you + 動作？＝ 可以請你……嗎？",
      "Would you like + 東西？＝ 你要……嗎？",
      "should + 動作 ＝ 應該……",
      "could / would 後面直接放動作，不加 to"
    ],
    "visualPairs": [
      {
        "caption": "客氣請求",
        "parts": [
          {
            "en": "Could you",
            "zh": "可以請你",
            "key": true
          },
          {
            "en": "send",
            "zh": "寄"
          },
          {
            "en": "me",
            "zh": "給我"
          },
          {
            "en": "the file",
            "zh": "檔案"
          }
        ]
      },
      {
        "caption": "客氣邀請",
        "parts": [
          {
            "en": "Would you like",
            "zh": "你要不要",
            "key": true
          },
          {
            "en": "some tea",
            "zh": "一些茶"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "Could you send me the file?",
        "zh": "可以請你把檔案寄給我嗎？",
        "highlight": "Could you"
      },
      {
        "en": "Would you like some coffee?",
        "zh": "你要喝咖啡嗎？",
        "highlight": "Would you like"
      },
      {
        "en": "You should call the client today.",
        "zh": "你今天應該打給客戶。",
        "highlight": "should"
      }
    ],
    "dailyExamples": [
      {
        "en": "Could you help me, please?",
        "zh": "可以請你幫我嗎？",
        "scene": "問路"
      },
      {
        "en": "Would you like some tea?",
        "zh": "要喝茶嗎？",
        "scene": "招待客人"
      }
    ],
    "compare": {
      "wrong": "Could you to send me the file?",
      "right": "Could you send me the file?",
      "whyZh": "Could you 後面直接放動作，不加 to。"
    },
    "summaryEn": "Use \"Could you…?\" to ask politely, \"Would you like…?\" to offer something, and \"should\" to give advice. After could, would and should, use the plain verb.",
    "quickCheck": {
      "question": "____ you like some coffee?",
      "questionZh": "你要不要喝點咖啡？",
      "options": [
        "Would",
        "Should",
        "Could"
      ],
      "answer": 0,
      "explanationZh": "問對方「要不要」→ Would you like…？",
      "explanationEn": "\"Would you like…?\" is the polite way to offer something."
    }
  },
  {
    "id": "g13",
    "level": 750,
    "icon": "git-branch-outline",
    "titleZh": "「如果……就會……」怎麼說",
    "titleEn": "If … Will …",
    "textbookName": "課本叫：條件句（第一類）",
    "hook": "if 後面用平常的樣子，「就會」那半句才放 will",
    "plain": "想說「**如果**……**就會**……」，用 **if** 開頭：\n**if 後面**放平常的樣子，**不加 will**\n**結果**那一半才放 **will**\nIf it rains, we **will** stay home.",
    "tips": [
      "if 後面不放 will",
      "「就會」那半句才放 will",
      "If you call, I will answer.（你一打來，我就接）"
    ],
    "visualPairs": [
      {
        "caption": "如果（平常的樣子）",
        "parts": [
          {
            "en": "If",
            "zh": "如果"
          },
          {
            "en": "it rains",
            "zh": "下雨",
            "key": true
          }
        ]
      },
      {
        "caption": "就會（放 will）",
        "parts": [
          {
            "en": "we",
            "zh": "我們"
          },
          {
            "en": "will stay",
            "zh": "就會待著",
            "key": true
          },
          {
            "en": "home",
            "zh": "在家"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "If you need help, I will call you.",
        "zh": "如果你需要幫忙，我會打給你。",
        "highlight": "will call"
      },
      {
        "en": "If the shipment arrives, we will tell you.",
        "zh": "如果貨到了，我們會通知你。",
        "highlight": "will tell"
      }
    ],
    "dailyExamples": [
      {
        "en": "If it rains, I will stay home.",
        "zh": "如果下雨，我就待在家。",
        "scene": "週末計畫"
      },
      {
        "en": "If you are free, call me.",
        "zh": "如果你有空，打給我。",
        "scene": "約朋友"
      }
    ],
    "compare": {
      "wrong": "If it will rain, we will stay.",
      "right": "If it rains, we will stay.",
      "whyZh": "if 後面不放 will，下雨那一半用平常的樣子 rains。"
    },
    "summaryEn": "After \"if\", use the simple present (no will). Put \"will\" only in the result part: If it rains, we will stay home.",
    "quickCheck": {
      "question": "If you ____ the form, we will start.",
      "questionZh": "如果你簽了表格，我們就開始。",
      "options": [
        "sign",
        "will sign",
        "signing"
      ],
      "answer": 0,
      "explanationZh": "if 後面用平常的樣子：sign，不放 will。",
      "explanationEn": "After \"if\", use \"sign\", not \"will sign\"."
    }
  },
  {
    "id": "g14",
    "level": 750,
    "icon": "happy-outline",
    "titleZh": "「讓人興奮」還是「自己很興奮」？",
    "titleEn": "Exciting or Excited",
    "textbookName": "課本叫：現在分詞與過去分詞當形容詞",
    "hook": "東西「讓人覺得」用 -ing，人「自己覺得」用 -ed",
    "plain": "同一個字有兩種長相：\n**-ing** → 東西「**讓人**覺得……」：an **exciting** trip（讓人興奮的旅行）\n**-ed** → 人「**自己**覺得……」：I am **excited**（我很興奮）",
    "tips": [
      "東西讓人覺得 → -ing",
      "人自己覺得 → -ed",
      "boring 無聊的／bored 覺得無聊",
      "exciting 刺激的／excited 興奮的"
    ],
    "visualPairs": [
      {
        "caption": "東西 → -ing",
        "parts": [
          {
            "en": "The movie",
            "zh": "電影"
          },
          {
            "en": "is",
            "zh": "很"
          },
          {
            "en": "boring",
            "zh": "無聊的",
            "key": true
          }
        ]
      },
      {
        "caption": "人 → -ed",
        "parts": [
          {
            "en": "I",
            "zh": "我"
          },
          {
            "en": "am",
            "zh": "覺得"
          },
          {
            "en": "bored",
            "zh": "無聊",
            "key": true
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "The meeting was boring.",
        "zh": "會議很無聊。",
        "highlight": "boring"
      },
      {
        "en": "The staff were excited about the news.",
        "zh": "員工對這個消息很興奮。",
        "highlight": "excited"
      },
      {
        "en": "It is an exciting offer.",
        "zh": "這是一個令人興奮的優惠。",
        "highlight": "exciting"
      }
    ],
    "dailyExamples": [
      {
        "en": "This movie is boring.",
        "zh": "這部電影很無聊。",
        "scene": "看電影"
      },
      {
        "en": "I am excited about the trip.",
        "zh": "我對這趟旅行很興奮。",
        "scene": "聊旅行"
      }
    ],
    "compare": {
      "wrong": "I am boring.",
      "right": "I am bored.",
      "whyZh": "「我覺得無聊」是人自己的感覺，用 bored。（I am boring ＝ 我這個人很無聊）"
    },
    "summaryEn": "Use -ing for the thing that causes the feeling (a boring movie). Use -ed for the person who feels it (I am bored).",
    "quickCheck": {
      "question": "The new plan is very ____.",
      "questionZh": "新計畫非常令人興奮。",
      "options": [
        "exciting",
        "excited",
        "excite"
      ],
      "answer": 0,
      "explanationZh": "計畫是東西，「讓人興奮」→ exciting。",
      "explanationEn": "The plan causes the feeling, so use -ing: exciting."
    }
  },
  {
    "id": "g15",
    "level": 900,
    "icon": "cloudy-night-outline",
    "titleZh": "如果當初……（跟事實相反的假設）",
    "titleEn": "If I Were / Would Have",
    "textbookName": "課本叫：假設語氣（與事實相反）",
    "hook": "「其實不是」→ If I were…, I would…；「其實沒發生」→ would have",
    "plain": "想說跟事實**相反**的「**如果**」：\n**現在其實不是** → If I **were** you, I **would** go.（如果我是你，我會去）\n**以前其實沒發生** → If I **had known**, I **would have** come.（早知道我就來了）",
    "tips": [
      "現在相反：If I were …, I would …",
      "以前相反：If I had + -ed, I would have + -ed",
      "都是「其實沒有」的事，所以不放 will",
      "were 可以配 I / he / she"
    ],
    "visualPairs": [
      {
        "caption": "現在相反",
        "parts": [
          {
            "en": "If I",
            "zh": "如果我"
          },
          {
            "en": "were",
            "zh": "是",
            "key": true
          },
          {
            "en": "you",
            "zh": "你"
          },
          {
            "en": "I would go",
            "zh": "我會去"
          }
        ]
      },
      {
        "caption": "以前相反",
        "parts": [
          {
            "en": "If I",
            "zh": "如果我"
          },
          {
            "en": "had known",
            "zh": "早知道",
            "key": true
          },
          {
            "en": "I would have",
            "zh": "我就會",
            "key": true
          },
          {
            "en": "come",
            "zh": "來"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "If I were you, I would accept the offer.",
        "zh": "如果我是你，我會接受這個邀約。",
        "highlight": "were"
      },
      {
        "en": "If we had left earlier, we would have caught the train.",
        "zh": "如果我們早點出發，就趕上火車了。",
        "highlight": "would have caught"
      }
    ],
    "dailyExamples": [
      {
        "en": "If I were you, I would go.",
        "zh": "如果我是你，我會去。",
        "scene": "給朋友建議"
      },
      {
        "en": "If I had known, I would have come.",
        "zh": "早知道我就來了。",
        "scene": "遺憾的事"
      }
    ],
    "compare": {
      "wrong": "If I was you, I will go.",
      "right": "If I were you, I would go.",
      "whyZh": "這是「其實不是」的假設，用 were 和 would，不用 will。"
    },
    "summaryEn": "To talk about things that are not true now, use \"If I were…, I would…\". For things that did not happen in the past, use \"If I had + -ed, I would have + -ed\".",
    "quickCheck": {
      "question": "If I ____ you, I would call him.",
      "questionZh": "如果我是你，我會打給他。",
      "options": [
        "were",
        "am",
        "will be"
      ],
      "answer": 0,
      "explanationZh": "其實不是你 → If I were…",
      "explanationEn": "It is not true, so use \"were\": If I were you."
    }
  },
  {
    "id": "g16",
    "level": 900,
    "icon": "cut-outline",
    "titleZh": "長句子變短：省掉重複的字",
    "titleEn": "Shorter Sentences",
    "textbookName": "課本叫：分詞構句／後位修飾",
    "hook": "把「which was」拿掉，句子就變短，意思不變",
    "plain": "想說「**被寄出的**報告」，不用說很長：\nthe report **which was sent** yesterday\n→ 把 **which was** 拿掉 →\nthe report **sent** yesterday\n意思一樣，只是更短，商業信件很愛用。",
    "tips": [
      "which was / who was 可以直接拿掉",
      "留下「做完的樣子」：sent、signed、attached",
      "信件常見：the file attached（附上的檔案）"
    ],
    "visualPairs": [
      {
        "caption": "長的說法",
        "parts": [
          {
            "en": "the report",
            "zh": "那份報告"
          },
          {
            "en": "which was",
            "zh": "（可省）"
          },
          {
            "en": "sent",
            "zh": "寄出",
            "key": true
          },
          {
            "en": "yesterday",
            "zh": "昨天"
          }
        ]
      },
      {
        "caption": "短的說法",
        "parts": [
          {
            "en": "the report",
            "zh": "那份報告"
          },
          {
            "en": "sent",
            "zh": "寄出的",
            "key": true
          },
          {
            "en": "yesterday",
            "zh": "昨天"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "The report sent yesterday is ready.",
        "zh": "昨天寄出的報告好了。",
        "highlight": "sent"
      },
      {
        "en": "Please read the file attached to this email.",
        "zh": "請看這封信附上的檔案。",
        "highlight": "attached"
      },
      {
        "en": "The items ordered last week have arrived.",
        "zh": "上週訂的商品到了。",
        "highlight": "ordered"
      }
    ],
    "dailyExamples": [
      {
        "en": "The cake made by Mom is great.",
        "zh": "媽媽做的蛋糕很棒。",
        "scene": "家常聊天"
      },
      {
        "en": "The phone left on the desk is mine.",
        "zh": "放在桌上的手機是我的。",
        "scene": "找東西"
      }
    ],
    "compare": {
      "wrong": "The report sending yesterday is ready.",
      "right": "The report sent yesterday is ready.",
      "whyZh": "報告是「被寄出」的，留下 sent，不用 sending。"
    },
    "summaryEn": "You can drop \"which was / who was\" and keep the rest: \"the report which was sent yesterday\" becomes \"the report sent yesterday\".",
    "quickCheck": {
      "question": "The items ____ last week have arrived.",
      "questionZh": "上週訂的商品到了。",
      "options": [
        "ordered",
        "ordering",
        "order"
      ],
      "answer": 0,
      "explanationZh": "商品是「被訂的」→ 留下 ordered。",
      "explanationEn": "The items were ordered, so keep \"ordered\"."
    }
  },
  {
    "id": "g17",
    "level": 900,
    "icon": "git-compare-outline",
    "titleZh": "成對的好搭檔：not only…but also / either…or",
    "titleEn": "Pairs",
    "textbookName": "課本叫：相關連接詞",
    "hook": "兩個字一組成對說，A 和 B 要放同一種東西",
    "plain": "有些字是**一對好搭檔**，要成對說：\n**not only A but also B** ＝ 不只 A，**還有** B\n**either A or B** ＝ A **或** B，二選一\nA 跟 B 要放**同一種東西**（兩個都是動作，或兩個都是東西）。",
    "tips": [
      "not only … but also …（不只……還……）",
      "either … or …（二選一）",
      "neither … nor …（兩個都不）",
      "A、B 要放同一種東西"
    ],
    "visualPairs": [
      {
        "caption": "不只……還……",
        "parts": [
          {
            "en": "not only",
            "zh": "不只",
            "key": true
          },
          {
            "en": "clean",
            "zh": "乾淨"
          },
          {
            "en": "but also",
            "zh": "還",
            "key": true
          },
          {
            "en": "cheap",
            "zh": "便宜"
          }
        ]
      },
      {
        "caption": "二選一",
        "parts": [
          {
            "en": "either",
            "zh": "要嘛",
            "key": true
          },
          {
            "en": "Monday",
            "zh": "週一"
          },
          {
            "en": "or",
            "zh": "或",
            "key": true
          },
          {
            "en": "Tuesday",
            "zh": "週二"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "The hotel is not only clean but also cheap.",
        "zh": "飯店不只乾淨，還很便宜。",
        "highlight": "not only"
      },
      {
        "en": "You can either call or email us.",
        "zh": "你可以打電話或寄信給我們。",
        "highlight": "either"
      },
      {
        "en": "Neither the manager nor the staff knew.",
        "zh": "經理和員工都不知道。",
        "highlight": "Neither"
      }
    ],
    "dailyExamples": [
      {
        "en": "She speaks not only English but also French.",
        "zh": "她不只說英文，還說法文。",
        "scene": "介紹朋友"
      },
      {
        "en": "Either tea or coffee is fine.",
        "zh": "茶或咖啡都可以。",
        "scene": "點飲料"
      }
    ],
    "compare": {
      "wrong": "The room is not only clean but cheap.",
      "right": "The room is not only clean but also cheap.",
      "whyZh": "not only 要搭 but also 成對，少了 also 就不完整。"
    },
    "summaryEn": "Some words work in pairs: not only … but also …, either … or …, neither … nor …. Put the same kind of word after each half.",
    "quickCheck": {
      "question": "She is not only smart but ____ kind.",
      "questionZh": "她不只聰明，還很善良。",
      "options": [
        "also",
        "too",
        "and"
      ],
      "answer": 0,
      "explanationZh": "not only 要搭 but also。",
      "explanationEn": "\"Not only\" goes with \"but also\"."
    }
  },
  {
    "id": "g18",
    "level": 900,
    "icon": "flash-outline",
    "titleZh": "「一……就……／只要……就……」",
    "titleEn": "As Soon As",
    "textbookName": "課本叫：時間與條件連接詞",
    "hook": "as soon as 一……就；as long as 只要；once 一旦",
    "plain": "三個字，後面都接**一整句話**：\n**as soon as** ＝ **一……就……**：As soon as I arrive, I will call you.\n**as long as** ＝ **只要……就……**\n**once** ＝ **一旦……就……**\n前半句跟 if 一樣，**不放 will**。",
    "tips": [
      "as soon as ＝ 一……就……",
      "as long as ＝ 只要……就……",
      "once ＝ 一旦……就……",
      "三個後面都不放 will"
    ],
    "visualPairs": [
      {
        "caption": "一……就……",
        "parts": [
          {
            "en": "As soon as",
            "zh": "一……就",
            "key": true
          },
          {
            "en": "I arrive",
            "zh": "我到"
          },
          {
            "en": "I will call",
            "zh": "我就打給你"
          }
        ]
      },
      {
        "caption": "只要……就……",
        "parts": [
          {
            "en": "As long as",
            "zh": "只要",
            "key": true
          },
          {
            "en": "you pay",
            "zh": "你付款"
          },
          {
            "en": "we will ship",
            "zh": "我們就寄"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "As soon as the file arrives, I will send it.",
        "zh": "檔案一到，我就寄出。",
        "highlight": "As soon as"
      },
      {
        "en": "You can go as long as you finish the work.",
        "zh": "只要做完工作你就可以走。",
        "highlight": "as long as"
      },
      {
        "en": "Once you sign, we will start.",
        "zh": "你一簽名，我們就開始。",
        "highlight": "Once"
      }
    ],
    "dailyExamples": [
      {
        "en": "Call me as soon as you get home.",
        "zh": "一到家就打給我。",
        "scene": "叮嚀家人"
      },
      {
        "en": "You can stay as long as you like.",
        "zh": "你想待多久都行。",
        "scene": "招待朋友"
      }
    ],
    "compare": {
      "wrong": "As soon as I will arrive, I call you.",
      "right": "As soon as I arrive, I will call you.",
      "whyZh": "「一……就」的前半句不放 will，will 留給後半句。"
    },
    "summaryEn": "As soon as, as long as and once are followed by a full sentence. Like \"if\", do not use \"will\" in that first half.",
    "quickCheck": {
      "question": "I will call you ____ I arrive.",
      "questionZh": "我一到就打給你。",
      "options": [
        "as soon as",
        "because of",
        "despite"
      ],
      "answer": 0,
      "explanationZh": "「一……就」→ as soon as。",
      "explanationEn": "\"As soon as\" means \"the moment that\"."
    }
  },
  {
    "id": "g19",
    "level": 900,
    "icon": "layers-outline",
    "titleZh": "數量多少怎麼搭：much / many / a few / a little",
    "titleEn": "Much or Many",
    "textbookName": "課本叫：可數與不可數名詞的數量詞",
    "hook": "數得出來用 many / a few；數不出來用 much / a little",
    "plain": "先問自己：**數得出來嗎？**\n**數得出來**（3 本書、5 個人）→ **many / a few**\n**數不出來**（水、時間、錢）→ **much / a little**",
    "tips": [
      "數得出來：many books、a few people",
      "數不出來：much time、a little water",
      "a few / a little ＝ 有一些（夠用）",
      "a lot of 兩種都可以用"
    ],
    "visualPairs": [
      {
        "caption": "數得出來",
        "parts": [
          {
            "en": "many",
            "zh": "很多",
            "key": true
          },
          {
            "en": "books",
            "zh": "書"
          }
        ]
      },
      {
        "caption": "數不出來",
        "parts": [
          {
            "en": "much",
            "zh": "很多",
            "key": true
          },
          {
            "en": "time",
            "zh": "時間"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "We have a few questions.",
        "zh": "我們有幾個問題。",
        "highlight": "a few"
      },
      {
        "en": "There is not much time left.",
        "zh": "剩下的時間不多了。",
        "highlight": "much"
      },
      {
        "en": "How many copies do you need?",
        "zh": "你需要幾份？",
        "highlight": "many"
      }
    ],
    "dailyExamples": [
      {
        "en": "I need a little water.",
        "zh": "我需要一點水。",
        "scene": "口渴"
      },
      {
        "en": "I have a few friends here.",
        "zh": "我在這裡有幾個朋友。",
        "scene": "聊近況"
      }
    ],
    "compare": {
      "wrong": "How much files do you need?",
      "right": "How many files do you need?",
      "whyZh": "files 數得出來（1 份、2 份），要用 many。"
    },
    "summaryEn": "Use many / a few with things you can count (books, files). Use much / a little with things you cannot count (time, water).",
    "quickCheck": {
      "question": "We don't have ____ time.",
      "questionZh": "我們沒有太多時間。",
      "options": [
        "much",
        "many",
        "few"
      ],
      "answer": 0,
      "explanationZh": "time（時間）數不出來 → much。",
      "explanationEn": "\"Time\" cannot be counted, so use \"much\"."
    }
  },
  {
    "id": "g20",
    "level": 900,
    "icon": "mail-outline",
    "titleZh": "商務信件高分句型：Should you…（如果您需要……）",
    "titleEn": "Should You…",
    "textbookName": "課本叫：倒裝條件句",
    "hook": "Should you have… ＝ If you have…，更正式的「如果」",
    "plain": "商務信件結尾，常見一句很有質感的話：\n**Should you have any questions**, please call us.\n意思就是 **If you have any questions**（如果您有任何問題）。\n只是把 **should** 搬到最前面、**拿掉 if**，聽起來更正式。",
    "tips": [
      "Should you + 動作 ＝ If you + 動作",
      "開頭放了 Should，就不再放 if",
      "信件結尾最常用",
      "you 後面直接放動作，不加 to"
    ],
    "visualPairs": [
      {
        "caption": "平常的寫法",
        "parts": [
          {
            "en": "If you",
            "zh": "如果您",
            "key": true
          },
          {
            "en": "have",
            "zh": "有"
          },
          {
            "en": "questions",
            "zh": "問題"
          }
        ]
      },
      {
        "caption": "更正式的寫法",
        "parts": [
          {
            "en": "Should you",
            "zh": "如果您",
            "key": true
          },
          {
            "en": "have",
            "zh": "有"
          },
          {
            "en": "questions",
            "zh": "問題"
          }
        ]
      }
    ],
    "examples": [
      {
        "en": "Should you have any questions, please call us.",
        "zh": "如果您有任何問題，請來電。",
        "highlight": "Should you have"
      },
      {
        "en": "Should you need help, contact our team.",
        "zh": "如果您需要協助，請聯絡我們團隊。",
        "highlight": "Should you need"
      },
      {
        "en": "Should you need a refund, please reply to this email.",
        "zh": "如果您需要退款，請回覆這封信。",
        "highlight": "Should you need"
      }
    ],
    "dailyExamples": [
      {
        "en": "Should you need me, I am here.",
        "zh": "如果你需要我，我在這裡。",
        "scene": "對同事說"
      },
      {
        "en": "Should you be late, please text me.",
        "zh": "如果你會晚到，請傳訊息給我。",
        "scene": "約見面"
      }
    ],
    "compare": {
      "wrong": "If should you have questions, call us.",
      "right": "Should you have questions, call us.",
      "whyZh": "Should 放最前面就代表「如果」，不要再加 if。"
    },
    "summaryEn": "Starting with \"Should you…\" is a formal way to say \"If you…\". Do not add \"if\" before it.",
    "quickCheck": {
      "question": "____ you have any questions, please call us.",
      "questionZh": "如果您有任何問題，請來電。",
      "options": [
        "Should",
        "Do",
        "Are"
      ],
      "answer": 0,
      "explanationZh": "正式的「如果您……」→ Should you…",
      "explanationEn": "\"Should you have…\" means \"If you have…\"."
    }
  },
];

// ---------------- 5 步驟互動流程（一格一格點著學） ----------------
// 每一步字數都很少，一個畫面就放得下，不用捲動。
// core / daily 裡用 **字** 標出重點（App 會標成藍色）。

export interface StepWord {
  en: string;
  zh: string;
  /** 重點字（藍色） */
  key?: boolean;
}

export interface LessonSteps {
  /** Step 1 一眼看懂：最多 2 行對照，用 **x** 標重點 */
  core: { rows: { en: string; zh: string }[]; note: string; noteEn: string };
  /** Step 2 看例子：2 個超短片語，每個字下面都有中文 */
  mapping: StepWord[][];
  /** Step 3 生活中這樣說：1 句日常句＋錯／對小提示 */
  daily: { en: string; zh: string; wrong: string; right: string };
  /** Step 4 熱身二選一 */
  warmup: { zh: string; before: string; after: string; options: [string, string]; answer: 0 | 1; right: string; wrong: string };
  /** Step 5 實戰一題（2–3 個選項） */
  final: { stem: string; zh: string; options: string[]; answer: number; right: string; wrong: string };
}

const STEPS: Record<string, LessonSteps> = {
  g1: {
    core: {
      rows: [
        { en: 'approv**ed**', zh: '核准**了**（動作）' },
        { en: 'approv**al**', zh: '一份核准（東西）' },
      ],
      note: '句子缺動作，就填動作',
      noteEn: 'Every sentence needs an action. If the action is missing, the blank is the action.',
    },
    mapping: [
      [{ en: 'The manager', zh: '經理' }, { en: 'approved', zh: '核准了', key: true }, { en: 'the plan', zh: '計畫' }],
      [{ en: 'I', zh: '我' }, { en: 'drink', zh: '喝', key: true }, { en: 'coffee', zh: '咖啡' }],
    ],
    daily: { en: 'I **drink** coffee every morning.', zh: '我每天早上都喝咖啡。', wrong: 'I coffee every morning.', right: 'I drink coffee every morning.' },
    warmup: { zh: '經理**核准了**計畫', before: 'The manager', after: 'the plan.', options: ['approved', 'approval'], answer: 0, right: '答對了！缺動作，選 approved。', wrong: '這句缺動作，要選 approved。' },
    final: { stem: 'Ms. Chen ____ the report every Friday.', zh: '陳小姐每週五檢查報告。', options: ['checks', 'checking', 'to check'], answer: 0, right: '答對了！缺動作，選 checks。', wrong: '這句缺動作，要選 checks。' },
  },
  g2: {
    core: {
      rows: [
        { en: 'clear', zh: '清楚**的**' },
        { en: 'clear**ly**', zh: '清楚**地**' },
      ],
      note: '看到 -ly 就翻成「……地」',
      noteEn: 'Before a thing, use "clear". Next to an action, use "clearly" (-ly).',
    },
    mapping: [
      [{ en: 'a', zh: '一個' }, { en: 'clear', zh: '清楚的', key: true }, { en: 'plan', zh: '計畫' }],
      [{ en: 'speak', zh: '說' }, { en: 'clearly', zh: '清楚地', key: true }],
    ],
    daily: { en: 'Please speak **clearly**.', zh: '請說清楚一點。', wrong: 'speak clear', right: 'speak clearly' },
    warmup: { zh: '一個清楚**的**計畫', before: 'a', after: 'plan', options: ['clear', 'clearly'], answer: 0, right: '答對了！「清楚的」選 clear。', wrong: '「清楚的」要選 clear。' },
    final: { stem: 'Mr. Lee finished the report ____.', zh: '李先生很快地完成了報告。', options: ['quick', 'quickly'], answer: 1, right: '答對了！「很快地」選 quickly。', wrong: '「很快地」要選 quickly。' },
  },
  g3: {
    core: {
      rows: [
        { en: '**yesterday** → work**ed**', zh: '昨天 → 加 **-ed**' },
        { en: '**tomorrow** → **will** work', zh: '明天 → 放 **will**' },
      ],
      note: '先找時間字，再選動詞',
      noteEn: 'Find the time word first. Past time → -ed. Future time → will.',
    },
    mapping: [
      [{ en: 'I', zh: '我' }, { en: 'called', zh: '打給了', key: true }, { en: 'her', zh: '她' }, { en: 'yesterday', zh: '昨天' }],
      [{ en: 'I', zh: '我' }, { en: 'will call', zh: '會打給', key: true }, { en: 'her', zh: '她' }, { en: 'tomorrow', zh: '明天' }],
    ],
    daily: { en: 'I **watched** a movie last night.', zh: '我昨晚看了一部電影。', wrong: 'I watch a movie last night.', right: 'I watched a movie last night.' },
    warmup: { zh: '我**昨天**打給她', before: 'I', after: 'her yesterday.', options: ['called', 'will call'], answer: 0, right: '答對了！昨天 → 加 -ed。', wrong: '昨天 → 要選 called。' },
    final: { stem: 'We ____ to a new office next month.', zh: '我們下個月會搬到新辦公室。', options: ['moved', 'will move', 'moving'], answer: 1, right: '答對了！下個月 → 用 will。', wrong: '下個月 → 要選 will move。' },
  },
  g4: {
    core: {
      rows: [
        { en: 'The box **was sent**', zh: '箱子**被寄出**了' },
        { en: 'I **sent** the box', zh: '我**寄出**箱子' },
      ],
      note: '東西不會自己做 → 被',
      noteEn: 'A box cannot send itself. Use "was / is + -ed" to say something was done to it.',
    },
    mapping: [
      [{ en: 'The package', zh: '包裹' }, { en: 'was shipped', zh: '被寄出了', key: true }],
      [{ en: 'We', zh: '我們' }, { en: 'shipped', zh: '寄出了', key: true }, { en: 'the package', zh: '包裹' }],
    ],
    daily: { en: 'My phone **was stolen**.', zh: '我的手機被偷了。', wrong: 'My phone stole.', right: 'My phone was stolen.' },
    warmup: { zh: '會議**被取消**了', before: 'The meeting was', after: '.', options: ['canceled', 'canceling'], answer: 0, right: '答對了！「被取消」選 canceled。', wrong: '「被取消」要選 canceled。' },
    final: { stem: 'The order was ____ yesterday.', zh: '訂單昨天被寄出了。', options: ['shipped', 'shipping', 'ship'], answer: 0, right: '答對了！was + -ed ＝「被」。', wrong: 'was + -ed 才是「被」。' },
  },
  g5: {
    core: {
      rows: [
        { en: '**at** 3 p.m.', zh: '**一個點**：幾點' },
        { en: '**on** Monday', zh: '**一天**：星期幾、幾號' },
      ],
      note: 'at 點、on 天、in 月年',
      noteEn: 'Use "at" for a time, "on" for a day, and "in" for a month or year.',
    },
    mapping: [
      [{ en: 'See you', zh: '見' }, { en: 'at', zh: '在', key: true }, { en: '3 p.m.', zh: '下午三點' }],
      [{ en: 'The sale', zh: '特賣' }, { en: 'starts', zh: '開始' }, { en: 'in', zh: '在', key: true }, { en: 'May', zh: '五月' }],
    ],
    daily: { en: 'See you **on** Friday!', zh: '星期五見！', wrong: 'See you in Friday!', right: 'See you on Friday!' },
    warmup: { zh: '**下午三點**見', before: 'See you', after: '3 p.m.', options: ['at', 'in'], answer: 0, right: '答對了！幾點 → 用 at。', wrong: '幾點是一個點，要用 at。' },
    final: { stem: 'The store opens ____ May 1.', zh: '這家店 5 月 1 日開幕。', options: ['at', 'on', 'in'], answer: 1, right: '答對了！某一天 → 用 on。', wrong: '某一天要用 on。' },
  },
  g6: {
    core: {
      rows: [
        { en: '**although** it rained', zh: '雖然**下雨了**（有動作）' },
        { en: '**despite** the rain', zh: '儘管**這場雨**（只有東西）' },
      ],
      note: '有動作 → although',
      noteEn: 'If a full sentence follows, use "although". If only a thing follows, use "despite".',
    },
    mapping: [
      [{ en: 'although', zh: '雖然', key: true }, { en: 'it', zh: '天' }, { en: 'rained', zh: '下雨了' }],
      [{ en: 'despite', zh: '儘管', key: true }, { en: 'the rain', zh: '這場雨' }],
    ],
    daily: { en: '**Although** I was tired, I went to work.', zh: '雖然很累，我還是去上班。', wrong: 'Despite I was tired…', right: 'Although I was tired…' },
    warmup: { zh: '**儘管**這場雨', before: '', after: 'the rain', options: ['although', 'despite'], answer: 1, right: '答對了！只有東西 → despite。', wrong: '只有東西 → 選 despite。' },
    final: { stem: '____ the delay, the team finished on time.', zh: '儘管有延誤，團隊還是準時完成。', options: ['Although', 'Despite'], answer: 1, right: '答對了！the delay 是東西。', wrong: '只有東西 → 選 Despite。' },
  },
  g7: {
    core: {
      rows: [
        { en: '**her** bag', zh: '**她的**包包' },
        { en: 'by **herself**', zh: '**她自己**' },
      ],
      note: '後面接東西 → 用「誰的」',
      noteEn: 'Before a thing, use my / your / her. "-self" means "by myself / by herself".',
    },
    mapping: [
      [{ en: 'This is', zh: '這是' }, { en: 'her', zh: '她的', key: true }, { en: 'bag', zh: '包包' }],
      [{ en: 'I', zh: '我' }, { en: 'did it', zh: '做的' }, { en: 'myself', zh: '自己', key: true }],
    ],
    daily: { en: 'I did it **myself**.', zh: '這是我自己做的。', wrong: 'I did it me.', right: 'I did it myself.' },
    warmup: { zh: '這是**我的**手機', before: 'This is', after: 'phone.', options: ['my', 'me'], answer: 0, right: '答對了！後面接東西 → my。', wrong: '後面接東西，要用 my。' },
    final: { stem: 'Please send the file to ____ manager.', zh: '請把檔案寄給你的經理。', options: ['you', 'your', 'yourself'], answer: 1, right: '答對了！接東西 → your。', wrong: '後面是 manager，選 your。' },
  },
  g8: {
    core: {
      rows: [
        { en: 'fast**er** than', zh: '比……**更**快' },
        { en: 'the fast**est**', zh: '**最**快的' },
      ],
      note: '兩個比 -er，最 -est',
      noteEn: 'Compare two things with -er + than. Pick the number one with the -est.',
    },
    mapping: [
      [{ en: 'Tom is', zh: '湯姆' }, { en: 'taller', zh: '比較高', key: true }, { en: 'than me', zh: '比我' }],
      [{ en: 'the cheapest', zh: '最便宜的', key: true }, { en: 'hotel', zh: '飯店' }],
    ],
    daily: { en: 'This one is **cheaper**.', zh: '這個比較便宜。', wrong: 'more cheaper', right: 'cheaper' },
    warmup: { zh: '我們**最大的**客戶', before: 'our', after: 'client', options: ['biggest', 'bigger'], answer: 0, right: '答對了！「最」→ 用 -est。', wrong: '「最大的」要選 biggest。' },
    final: { stem: 'The new laptop is ____ than the old one.', zh: '新筆電比舊的更輕。', options: ['lighter', 'lightest', 'light'], answer: 0, right: '答對了！有 than → 用 -er。', wrong: '有 than，要選 lighter。' },
  },
  g9: {
    "core": {
      "rows": [
        {
          "en": "I **have** finished",
          "zh": "我**已經**做完了"
        },
        {
          "en": "I finished **yesterday**",
          "zh": "我**昨天**做完了"
        }
      ],
      "note": "已經 → have + -ed",
      "noteEn": "Use have + -ed for \"already done\". Use only -ed for one past moment like yesterday."
    },
    "mapping": [
      [
        {
          "en": "I",
          "zh": "我"
        },
        {
          "en": "have finished",
          "zh": "已經做完",
          "key": true
        },
        {
          "en": "it",
          "zh": "它"
        }
      ],
      [
        {
          "en": "She",
          "zh": "她"
        },
        {
          "en": "has worked",
          "zh": "一直在做",
          "key": true
        },
        {
          "en": "here",
          "zh": "這裡"
        }
      ]
    ],
    "daily": {
      "en": "I **have lived** here for 5 years.",
      "zh": "我住這裡五年了。",
      "wrong": "I live here for 5 years.",
      "right": "I have lived here for 5 years."
    },
    "warmup": {
      "zh": "她**一直**在這工作",
      "before": "She",
      "after": "here since 2020.",
      "options": [
        "has worked",
        "worked"
      ],
      "answer": 0,
      "right": "答對了！到現在 → has。",
      "wrong": "「到現在」要選 has worked。"
    },
    "final": {
      "stem": "They ____ in Taipei since 2019.",
      "zh": "他們從 2019 年起就住在台北。",
      "options": [
        "have lived",
        "lived",
        "will live"
      ],
      "answer": 0,
      "right": "答對了！since → have。",
      "wrong": "since 要選 have lived。"
    }
  },
  g10: {
    "core": {
      "rows": [
        {
          "en": "want **to go**",
          "zh": "想要 → **to 做**"
        },
        {
          "en": "enjoy **working**",
          "zh": "享受 → **做-ing**"
        }
      ],
      "note": "想要 to，享受 -ing",
      "noteEn": "Want, plan and decide use \"to + verb\". Enjoy and finish use \"verb + -ing\"."
    },
    "mapping": [
      [
        {
          "en": "I",
          "zh": "我"
        },
        {
          "en": "want",
          "zh": "想要"
        },
        {
          "en": "to go",
          "zh": "要去",
          "key": true
        }
      ],
      [
        {
          "en": "I",
          "zh": "我"
        },
        {
          "en": "enjoy",
          "zh": "喜歡"
        },
        {
          "en": "working",
          "zh": "工作",
          "key": true
        }
      ]
    ],
    "daily": {
      "en": "I enjoy **working** here.",
      "zh": "我喜歡在這裡工作。",
      "wrong": "I enjoy to work here.",
      "right": "I enjoy working here."
    },
    "warmup": {
      "zh": "我**想要**回家",
      "before": "I want",
      "after": "home.",
      "options": [
        "to go",
        "going"
      ],
      "answer": 0,
      "right": "答對了！想要 → to 做。",
      "wrong": "想要要接 to go。"
    },
    "final": {
      "stem": "We plan ____ a new office.",
      "zh": "我們打算開一間新辦公室。",
      "options": [
        "to open",
        "opening"
      ],
      "answer": 0,
      "right": "答對了！打算 → to 做。",
      "wrong": "打算要接 to open。"
    }
  },
  g11: {
    "core": {
      "rows": [
        {
          "en": "the man **who**",
          "zh": "**人**用 who"
        },
        {
          "en": "the file **which**",
          "zh": "**東西**用 which"
        }
      ],
      "note": "人 who，東西 which",
      "noteEn": "A person gets \"who\". A thing gets \"which\"."
    },
    "mapping": [
      [
        {
          "en": "the man",
          "zh": "那位男士"
        },
        {
          "en": "who",
          "zh": "人",
          "key": true
        },
        {
          "en": "called",
          "zh": "打來"
        }
      ],
      [
        {
          "en": "the file",
          "zh": "那個檔案"
        },
        {
          "en": "which",
          "zh": "東西",
          "key": true
        },
        {
          "en": "I sent",
          "zh": "我寄的"
        }
      ]
    ],
    "daily": {
      "en": "The man **who** called is Tom.",
      "zh": "打來的人是湯姆。",
      "wrong": "The man which called is Tom.",
      "right": "The man who called is Tom."
    },
    "warmup": {
      "zh": "打電話的**人**",
      "before": "the man",
      "after": "called.",
      "options": [
        "who",
        "which"
      ],
      "answer": 0,
      "right": "答對了！人 → who。",
      "wrong": "人要用 who。"
    },
    "final": {
      "stem": "The report ____ I sent is ready.",
      "zh": "我寄的報告好了。",
      "options": [
        "who",
        "which"
      ],
      "answer": 1,
      "right": "答對了！東西 → which。",
      "wrong": "報告是東西，選 which。"
    }
  },
  g12: {
    "core": {
      "rows": [
        {
          "en": "**Could** you help?",
          "zh": "**可以請你**幫忙嗎"
        },
        {
          "en": "**Would** you like tea?",
          "zh": "**你要不要**喝茶"
        }
      ],
      "note": "客氣請求用 Could",
      "noteEn": "Use \"Could you…?\" to ask for help politely. Use \"Would you like…?\" to offer something."
    },
    "mapping": [
      [
        {
          "en": "Could you",
          "zh": "可以請你",
          "key": true
        },
        {
          "en": "send",
          "zh": "寄給"
        },
        {
          "en": "me",
          "zh": "我"
        },
        {
          "en": "the file",
          "zh": "檔案"
        }
      ],
      [
        {
          "en": "Would you like",
          "zh": "你要不要",
          "key": true
        },
        {
          "en": "some tea",
          "zh": "茶"
        }
      ]
    ],
    "daily": {
      "en": "**Could** you help me?",
      "zh": "可以請你幫我嗎？",
      "wrong": "Can you to help me?",
      "right": "Could you help me?"
    },
    "warmup": {
      "zh": "你**要不要**喝茶？",
      "before": "",
      "after": "you like tea?",
      "options": [
        "Would",
        "Could"
      ],
      "answer": 0,
      "right": "答對了！邀請用 Would。",
      "wrong": "邀請要用 Would like。"
    },
    "final": {
      "stem": "You ____ call the client today.",
      "zh": "你今天應該打給客戶。",
      "options": [
        "should",
        "would like",
        "are"
      ],
      "answer": 0,
      "right": "答對了！建議 → should。",
      "wrong": "給建議要用 should。"
    }
  },
  g13: {
    "core": {
      "rows": [
        {
          "en": "If it **rains**",
          "zh": "如果下雨（**不放** will）"
        },
        {
          "en": "we **will** stay",
          "zh": "就會待著（**放** will）"
        }
      ],
      "note": "if 後面不放 will",
      "noteEn": "No \"will\" after if. Put \"will\" only in the result part."
    },
    "mapping": [
      [
        {
          "en": "If",
          "zh": "如果"
        },
        {
          "en": "it rains",
          "zh": "下雨",
          "key": true
        }
      ],
      [
        {
          "en": "we",
          "zh": "我們"
        },
        {
          "en": "will stay",
          "zh": "就會待著",
          "key": true
        },
        {
          "en": "home",
          "zh": "在家"
        }
      ]
    ],
    "daily": {
      "en": "If it rains, I **will** stay home.",
      "zh": "如果下雨，我就待在家。",
      "wrong": "If it will rain, I stay home.",
      "right": "If it rains, I will stay home."
    },
    "warmup": {
      "zh": "如果**下雨**",
      "before": "If it",
      "after": ", we will stay.",
      "options": [
        "rains",
        "will rain"
      ],
      "answer": 0,
      "right": "答對了！if 後面不放 will。",
      "wrong": "if 後面不放 will。"
    },
    "final": {
      "stem": "If the client ____ the plan, we will start.",
      "zh": "如果客戶同意計畫，我們就開始。",
      "options": [
        "approves",
        "will approve"
      ],
      "answer": 0,
      "right": "答對了！if 後面不放 will。",
      "wrong": "if 後面要選 approves。"
    }
  },
  g14: {
    "core": {
      "rows": [
        {
          "en": "The movie is bor**ing**",
          "zh": "電影**讓人**覺得無聊"
        },
        {
          "en": "I am bor**ed**",
          "zh": "**我自己**覺得無聊"
        }
      ],
      "note": "東西 -ing，人 -ed",
      "noteEn": "The thing that causes the feeling gets -ing. The person who feels it gets -ed."
    },
    "mapping": [
      [
        {
          "en": "The movie",
          "zh": "電影"
        },
        {
          "en": "is",
          "zh": "很"
        },
        {
          "en": "boring",
          "zh": "無聊的",
          "key": true
        }
      ],
      [
        {
          "en": "I",
          "zh": "我"
        },
        {
          "en": "am",
          "zh": "覺得"
        },
        {
          "en": "bored",
          "zh": "無聊",
          "key": true
        }
      ]
    ],
    "daily": {
      "en": "The movie was **boring**.",
      "zh": "那部電影很無聊。",
      "wrong": "The movie was bored.",
      "right": "The movie was boring."
    },
    "warmup": {
      "zh": "我覺得**無聊**",
      "before": "I am",
      "after": ".",
      "options": [
        "bored",
        "boring"
      ],
      "answer": 0,
      "right": "答對了！人自己覺得 → -ed。",
      "wrong": "人自己覺得要用 -ed。"
    },
    "final": {
      "stem": "The new project is very ____.",
      "zh": "新專案非常令人興奮。",
      "options": [
        "exciting",
        "excited"
      ],
      "answer": 0,
      "right": "答對了！東西 → -ing。",
      "wrong": "東西要用 -ing。"
    }
  },
  g15: {
    "core": {
      "rows": [
        {
          "en": "If I **were** you",
          "zh": "如果我**是**你（其實不是）"
        },
        {
          "en": "I **would have** come",
          "zh": "我**早就**來了（其實沒來）"
        }
      ],
      "note": "其實沒有 → would",
      "noteEn": "Use \"were\" and \"would\" for things that are not true now. Use \"would have\" for things that did not happen."
    },
    "mapping": [
      [
        {
          "en": "If I",
          "zh": "如果我"
        },
        {
          "en": "were",
          "zh": "是",
          "key": true
        },
        {
          "en": "you",
          "zh": "你"
        }
      ],
      [
        {
          "en": "I",
          "zh": "我"
        },
        {
          "en": "would have",
          "zh": "早就會",
          "key": true
        },
        {
          "en": "come",
          "zh": "來"
        }
      ]
    ],
    "daily": {
      "en": "**If I were** you, I would go.",
      "zh": "如果我是你，我會去。",
      "wrong": "If I was you, I will go.",
      "right": "If I were you, I would go."
    },
    "warmup": {
      "zh": "如果我**是**你",
      "before": "If I",
      "after": "you, I would go.",
      "options": [
        "were",
        "am"
      ],
      "answer": 0,
      "right": "答對了！其實不是 → were。",
      "wrong": "其實不是，要用 were。"
    },
    "final": {
      "stem": "If we had left earlier, we ____ the train.",
      "zh": "早點走，我們就趕上火車了。",
      "options": [
        "would have caught",
        "will catch",
        "caught"
      ],
      "answer": 0,
      "right": "答對了！早就會 → would。",
      "wrong": "選 would have。"
    }
  },
  g16: {
    "core": {
      "rows": [
        {
          "en": "the report which was sent",
          "zh": "長：被寄出的報告"
        },
        {
          "en": "the report **sent**",
          "zh": "短：**拿掉** which was"
        }
      ],
      "note": "省掉 which was",
      "noteEn": "You can drop \"which was\" and keep the rest. The meaning stays the same."
    },
    "mapping": [
      [
        {
          "en": "the report",
          "zh": "那份報告"
        },
        {
          "en": "sent",
          "zh": "寄出的",
          "key": true
        },
        {
          "en": "yesterday",
          "zh": "昨天"
        }
      ],
      [
        {
          "en": "the file",
          "zh": "那個檔案"
        },
        {
          "en": "attached",
          "zh": "附上的",
          "key": true
        }
      ]
    ],
    "daily": {
      "en": "The cake **made** by Mom is great.",
      "zh": "媽媽做的蛋糕很棒。",
      "wrong": "The cake making by Mom is great.",
      "right": "The cake made by Mom is great."
    },
    "warmup": {
      "zh": "昨天**寄出**的",
      "before": "the report",
      "after": "yesterday",
      "options": [
        "sent",
        "sending"
      ],
      "answer": 0,
      "right": "答對了！被寄出 → sent。",
      "wrong": "被寄出要用 sent。"
    },
    "final": {
      "stem": "Please read the file ____ below.",
      "zh": "請看下面附上的檔案。",
      "options": [
        "attached",
        "attaching"
      ],
      "answer": 0,
      "right": "答對了！被附上 → attached。",
      "wrong": "被附上要用 attached。"
    }
  },
  g17: {
    "core": {
      "rows": [
        {
          "en": "**not only** A **but also** B",
          "zh": "**不只** A，**還有** B"
        },
        {
          "en": "**either** A **or** B",
          "zh": "A **或** B，二選一"
        }
      ],
      "note": "要成對說，缺一不可",
      "noteEn": "These words come in pairs. Say both halves."
    },
    "mapping": [
      [
        {
          "en": "not only",
          "zh": "不只",
          "key": true
        },
        {
          "en": "clean",
          "zh": "乾淨"
        },
        {
          "en": "but also",
          "zh": "還",
          "key": true
        },
        {
          "en": "cheap",
          "zh": "便宜"
        }
      ],
      [
        {
          "en": "either",
          "zh": "要嘛",
          "key": true
        },
        {
          "en": "call",
          "zh": "打電話"
        },
        {
          "en": "or",
          "zh": "或",
          "key": true
        },
        {
          "en": "email",
          "zh": "寄信"
        }
      ]
    ],
    "daily": {
      "en": "Either tea **or** coffee is fine.",
      "zh": "茶或咖啡都可以。",
      "wrong": "Either tea and coffee is fine.",
      "right": "Either tea or coffee is fine."
    },
    "warmup": {
      "zh": "週一**或**週二都行",
      "before": "Either Monday",
      "after": "Tuesday is fine.",
      "options": [
        "or",
        "and"
      ],
      "answer": 0,
      "right": "答對了！either 搭 or。",
      "wrong": "either 要搭 or。"
    },
    "final": {
      "stem": "You can ____ call us or email us.",
      "zh": "你可以打給我們或寄信。",
      "options": [
        "either",
        "both",
        "neither"
      ],
      "answer": 0,
      "right": "答對了！either … or。",
      "wrong": "要選 either。"
    }
  },
  g18: {
    "core": {
      "rows": [
        {
          "en": "**as soon as** I arrive",
          "zh": "我**一**到，**就**……"
        },
        {
          "en": "**as long as** you pay",
          "zh": "**只要**你付款，**就**……"
        }
      ],
      "note": "三個後面都不放 will",
      "noteEn": "As soon as, as long as and once are followed by a full sentence without \"will\"."
    },
    "mapping": [
      [
        {
          "en": "as soon as",
          "zh": "一……就",
          "key": true
        },
        {
          "en": "I arrive",
          "zh": "我到"
        }
      ],
      [
        {
          "en": "as long as",
          "zh": "只要",
          "key": true
        },
        {
          "en": "you pay",
          "zh": "你付款"
        }
      ]
    ],
    "daily": {
      "en": "Call me **as soon as** you can.",
      "zh": "儘快打給我。",
      "wrong": "Call me as soon you can.",
      "right": "Call me as soon as you can."
    },
    "warmup": {
      "zh": "我**一**到**就**打給你",
      "before": "",
      "after": "I arrive, I will call you.",
      "options": [
        "As soon as",
        "As long as"
      ],
      "answer": 0,
      "right": "答對了！一…就 → as soon as",
      "wrong": "「一……就」→ as soon as"
    },
    "final": {
      "stem": "You can use it ____ you return it.",
      "zh": "只要你歸還，就可以用。",
      "options": [
        "as long as",
        "because of"
      ],
      "answer": 0,
      "right": "答對了！只要 → as long as。",
      "wrong": "「只要」→ as long as。"
    }
  },
  g19: {
    "core": {
      "rows": [
        {
          "en": "**many** books",
          "zh": "數得出來 → **many**"
        },
        {
          "en": "**much** time",
          "zh": "數不出來 → **much**"
        }
      ],
      "note": "先問：數得出來嗎？",
      "noteEn": "Things you can count use many / a few. Things you cannot count use much / a little."
    },
    "mapping": [
      [
        {
          "en": "many",
          "zh": "很多",
          "key": true
        },
        {
          "en": "books",
          "zh": "書"
        }
      ],
      [
        {
          "en": "much",
          "zh": "很多",
          "key": true
        },
        {
          "en": "time",
          "zh": "時間"
        }
      ]
    ],
    "daily": {
      "en": "I need **a little** water.",
      "zh": "我需要一點水。",
      "wrong": "I need a few water.",
      "right": "I need a little water."
    },
    "warmup": {
      "zh": "我有很多**書**",
      "before": "I have",
      "after": "books.",
      "options": [
        "many",
        "much"
      ],
      "answer": 0,
      "right": "答對了！書數得出來。",
      "wrong": "書數得出來 → many。"
    },
    "final": {
      "stem": "We have only ____ time left.",
      "zh": "我們只剩一點時間了。",
      "options": [
        "a little",
        "a few"
      ],
      "answer": 0,
      "right": "答對了！時間數不出來。",
      "wrong": "時間數不出來 → a little。"
    }
  },
  g20: {
    "core": {
      "rows": [
        {
          "en": "**If** you have questions",
          "zh": "**如果**您有問題"
        },
        {
          "en": "**Should** you have questions",
          "zh": "**如果**您有問題（更正式）"
        }
      ],
      "note": "Should 放前面 ＝ 如果",
      "noteEn": "\"Should you have…\" means \"If you have…\". It sounds more formal."
    },
    "mapping": [
      [
        {
          "en": "If you",
          "zh": "如果您",
          "key": true
        },
        {
          "en": "have",
          "zh": "有"
        },
        {
          "en": "questions",
          "zh": "問題"
        }
      ],
      [
        {
          "en": "Should you",
          "zh": "如果您",
          "key": true
        },
        {
          "en": "have",
          "zh": "有"
        },
        {
          "en": "questions",
          "zh": "問題"
        }
      ]
    ],
    "daily": {
      "en": "**Should** you need help, call us.",
      "zh": "需要幫忙的話，請打給我們。",
      "wrong": "Should you needs help, call us.",
      "right": "Should you need help, call us."
    },
    "warmup": {
      "zh": "**如果**您有問題",
      "before": "",
      "after": "you have questions, call us.",
      "options": [
        "Should",
        "Are"
      ],
      "answer": 0,
      "right": "答對了！正式的「如果」→ Should。",
      "wrong": "正式的「如果」→ Should。"
    },
    "final": {
      "stem": "Should you ____ any questions, call us.",
      "zh": "如果您有任何問題，請來電。",
      "options": [
        "have",
        "having",
        "to have"
      ],
      "answer": 0,
      "right": "答對了！後面放 have。",
      "wrong": "Should you 後放 have。"
    }
  },
};

export const GRAMMAR: GrammarLesson[] = BASE.map((l) => ({ ...l, steps: STEPS[l.id] }));
