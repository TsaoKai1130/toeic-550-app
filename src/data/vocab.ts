import type { Level } from './levels';

// 單字庫：550 基礎 120 字（6 主題 × 20），另有 750 進階、900 金色單字
// 想新增單字：照格式複製一筆，id 不可重複，category 必須是 CATEGORIES 的 key，level 是 550 / 750 / 900。

export type CategoryKey = 'office' | 'meeting' | 'logistics' | 'service' | 'hr' | 'travel';

export interface VocabWord {
  id: string;
  /** 難度：550 基礎／750 進階／900 金色 */
  level: Level;
  word: string;
  /** 詞性，例如 v.、n.、adj. */
  pos: string;
  /** 繁體中文意思 */
  zh: string;
  /** 職場／多益例句 */
  example: string;
  exampleZh: string;
  /** 日常生活例句 */
  dailyExample: string;
  dailyExampleZh: string;
  /** 字根字首／聯想記憶 */
  memoryHook: string;
  /** 高頻搭配片語（1–2 個） */
  phrases: { en: string; zh: string }[];
  category: CategoryKey;
  /** 用法小提醒 */
  tip: string;
}

export const CATEGORIES: { key: CategoryKey; label: string; emoji: string }[] = [
  {
    key: "office",
    label: "辦公室日常",
    emoji: "🏢"
  },
  {
    key: "meeting",
    label: "會議與行程",
    emoji: "📅"
  },
  {
    key: "logistics",
    label: "物流與貿易",
    emoji: "📦"
  },
  {
    key: "service",
    label: "客戶服務",
    emoji: "🎧"
  },
  {
    key: "hr",
    label: "人事與財務",
    emoji: "💼"
  },
  {
    key: "travel",
    label: "旅遊與交通",
    emoji: "✈️"
  }
];

export const VOCAB: VocabWord[] = [
  {
    id: "v001",
    level: 550,
    word: "attach",
    pos: "v.",
    zh: "附上、附加",
    example: "I attached the file to this email.",
    exampleZh: "我把檔案附在這封電子郵件裡了。",
    dailyExample: "I attached a photo of my cat to the message.",
    dailyExampleZh: "我在訊息裡附上了我家貓的照片。",
    memoryHook: "at-(到) + tach(釘) → 釘上去＝附上",
    phrases: [
      {
        en: "attach a file",
        zh: "附上檔案"
      },
      {
        en: "attached document",
        zh: "附件文件"
      }
    ],
    category: "office",
    tip: "名詞是 attachment（附件），信件裡超常見。"
  },
  {
    id: "v002",
    level: 550,
    word: "submit",
    pos: "v.",
    zh: "提交、繳交",
    example: "Please submit your report by Friday.",
    exampleZh: "請在週五前繳交你的報告。",
    dailyExample: "Don't forget to submit your homework tonight.",
    dailyExampleZh: "別忘了今晚要交作業。",
    memoryHook: "sub-(往下/交給) + mit(送) → 送交上去＝提交",
    phrases: [
      {
        en: "submit a report",
        zh: "提交報告"
      },
      {
        en: "submit an application",
        zh: "送出申請"
      }
    ],
    category: "office",
    tip: "submit … by + 時間，是「在…之前交」。"
  },
  {
    id: "v003",
    level: 550,
    word: "complete",
    pos: "v.",
    zh: "完成；填寫",
    example: "Please complete the form below.",
    exampleZh: "請填寫下方的表格。",
    dailyExample: "I completed my 10,000 steps today!",
    dailyExampleZh: "我今天走完一萬步了！",
    memoryHook: "com-(完全) + plete(填滿) → 全部填滿＝完成、填寫",
    phrases: [
      {
        en: "complete a form",
        zh: "填寫表格"
      },
      {
        en: "complete the project",
        zh: "完成專案"
      }
    ],
    category: "office",
    tip: "看到 form（表格）搭配 complete，就是「填寫」。"
  },
  {
    id: "v004",
    level: 550,
    word: "document",
    pos: "n.",
    zh: "文件",
    example: "Please sign the document and return it.",
    exampleZh: "請在文件上簽名並寄回。",
    dailyExample: "Keep your important documents in a safe place.",
    dailyExampleZh: "把重要文件放在安全的地方。",
    memoryHook: "doc(教) + ument → 用來說明事情的紙＝文件",
    phrases: [
      {
        en: "sign a document",
        zh: "簽文件"
      },
      {
        en: "official document",
        zh: "正式文件"
      }
    ],
    category: "office",
    tip: "辦公室最基本的字，常和 sign、attach 一起出現。"
  },
  {
    id: "v005",
    level: 550,
    word: "supervisor",
    pos: "n.",
    zh: "主管、上司",
    example: "My supervisor approved my vacation request.",
    exampleZh: "我的主管核准了我的休假申請。",
    dailyExample: "My supervisor let me leave early today.",
    dailyExampleZh: "我主管今天讓我早點下班。",
    memoryHook: "super-(在上面) + vis(看) + or(人) → 在上面看著的人＝主管",
    phrases: [
      {
        en: "report to a supervisor",
        zh: "向主管報告"
      },
      {
        en: "my direct supervisor",
        zh: "我的直屬主管"
      }
    ],
    category: "office",
    tip: "super 有「在上面」的感覺，supervisor＝在上面看著你的人。"
  },
  {
    id: "v006",
    level: 550,
    word: "colleague",
    pos: "n.",
    zh: "同事",
    example: "I had lunch with a colleague today.",
    exampleZh: "我今天和一位同事吃午餐。",
    dailyExample: "I'm going to a movie with some colleagues tonight.",
    dailyExampleZh: "我今晚要和幾個同事去看電影。",
    memoryHook: "col-(一起) + league(聯盟) → 同一個聯盟的人＝同事",
    phrases: [
      {
        en: "a former colleague",
        zh: "以前的同事"
      },
      {
        en: "colleagues at work",
        zh: "公司同事"
      }
    ],
    category: "office",
    tip: "意思和 coworker 一樣，聽到時要能反應是「同事」。"
  },
  {
    id: "v007",
    level: 550,
    word: "deadline",
    pos: "n.",
    zh: "截止日期",
    example: "The deadline for the project is next Monday.",
    exampleZh: "這個專案的截止日是下週一。",
    dailyExample: "The deadline for the concert tickets is Sunday.",
    dailyExampleZh: "演唱會門票的截止日是星期天。",
    memoryHook: "dead(死) + line(線) → 一超過就「死」的線＝截止日期",
    phrases: [
      {
        en: "meet a deadline",
        zh: "趕上截止日"
      },
      {
        en: "miss a deadline",
        zh: "錯過截止日"
      }
    ],
    category: "office",
    tip: "dead（死）+ line（線）＝不能超過的那條線。"
  },
  {
    id: "v008",
    level: 550,
    word: "appointment",
    pos: "n.",
    zh: "預約、約定",
    example: "I have a dentist appointment at 3 P.M.",
    exampleZh: "我下午三點有牙醫的預約。",
    dailyExample: "I made a haircut appointment for Saturday.",
    dailyExampleZh: "我預約了星期六剪頭髮。",
    memoryHook: "appoint(指定) + ment → 指定好的時間＝預約",
    phrases: [
      {
        en: "make an appointment",
        zh: "預約"
      },
      {
        en: "cancel an appointment",
        zh: "取消預約"
      }
    ],
    category: "office",
    tip: "看醫生、見客戶都用 appointment，make an appointment＝預約。"
  },
  {
    id: "v009",
    level: 550,
    word: "reply",
    pos: "v.",
    zh: "回覆",
    example: "Please reply to this email by noon.",
    exampleZh: "請在中午前回覆這封電子郵件。",
    dailyExample: "Sorry I didn't reply to your text last night.",
    dailyExampleZh: "抱歉我昨晚沒回你訊息。",
    memoryHook: "re-(回) + ply(折、送) → 送回去＝回覆",
    phrases: [
      {
        en: "reply to an email",
        zh: "回覆電子郵件"
      },
      {
        en: "a quick reply",
        zh: "快速回覆"
      }
    ],
    category: "office",
    tip: "reply to + 人／信，記得要加 to。"
  },
  {
    id: "v010",
    level: 550,
    word: "available",
    pos: "adj.",
    zh: "有空的；買得到的",
    example: "Ms. Wu is not available this afternoon.",
    exampleZh: "吳小姐今天下午沒空。",
    dailyExample: "Are you available for dinner on Friday?",
    dailyExampleZh: "你星期五有空吃晚餐嗎？",
    memoryHook: "a + vail(價值、用) + able(可以) → 可以用的＝有空的、有貨的",
    phrases: [
      {
        en: "be available for a meeting",
        zh: "有空開會"
      },
      {
        en: "available online",
        zh: "網路上買得到"
      }
    ],
    category: "office",
    tip: "人 available＝有空；商品 available＝有現貨。"
  },
  {
    id: "v011",
    level: 550,
    word: "receive",
    pos: "v.",
    zh: "收到",
    example: "We received your message this morning.",
    exampleZh: "我們今天早上收到了你的訊息。",
    dailyExample: "I received a birthday card from my aunt.",
    dailyExampleZh: "我收到阿姨寄來的生日卡。",
    memoryHook: "re-(回) + ceive(拿) → 拿回來＝收到",
    phrases: [
      {
        en: "receive an email",
        zh: "收到電子郵件"
      },
      {
        en: "receive a package",
        zh: "收到包裹"
      }
    ],
    category: "office",
    tip: "拼字口訣：i 在 e 前面，但在 c 後面要反過來（receive）。"
  },
  {
    id: "v012",
    level: 550,
    word: "supplies",
    pos: "n.",
    zh: "辦公用品；補給品",
    example: "We need to order more office supplies.",
    exampleZh: "我們需要再訂購一些辦公用品。",
    dailyExample: "We need to buy school supplies for my son.",
    dailyExampleZh: "我們需要幫兒子買文具。",
    memoryHook: "supply(供應) 的複數 → 供應給你用的東西＝用品",
    phrases: [
      {
        en: "office supplies",
        zh: "辦公用品"
      },
      {
        en: "run out of supplies",
        zh: "用品用完了"
      }
    ],
    category: "office",
    tip: "通常用複數 supplies，office supplies＝辦公文具用品。"
  },
  {
    id: "v013",
    level: 550,
    word: "copy",
    pos: "v.",
    zh: "影印；複製",
    example: "Could you copy these pages for me?",
    exampleZh: "可以幫我影印這幾頁嗎？",
    dailyExample: "Can I copy your notes from class?",
    dailyExampleZh: "我可以抄你上課的筆記嗎？",
    memoryHook: "聯想「拷貝」→ copy＝複製、影印",
    phrases: [
      {
        en: "make a copy",
        zh: "影印一份"
      },
      {
        en: "a hard copy",
        zh: "紙本"
      }
    ],
    category: "office",
    tip: "名詞也是 copy（影本），make a copy＝印一份。"
  },
  {
    id: "v014",
    level: 550,
    word: "repair",
    pos: "v.",
    zh: "修理",
    example: "A technician will repair the printer today.",
    exampleZh: "技師今天會來修理印表機。",
    dailyExample: "I need to get my phone screen repaired.",
    dailyExampleZh: "我需要把手機螢幕送修。",
    memoryHook: "re-(再) + pair(準備好) → 再弄好＝修理",
    phrases: [
      {
        en: "repair a machine",
        zh: "修理機器"
      },
      {
        en: "under repair",
        zh: "維修中"
      }
    ],
    category: "office",
    tip: "名詞也是 repair；fix 是口語，repair 比較正式。"
  },
  {
    id: "v015",
    level: 550,
    word: "update",
    pos: "v.",
    zh: "更新",
    example: "Please update your contact information.",
    exampleZh: "請更新你的聯絡資料。",
    dailyExample: "My phone is updating, so wait a minute.",
    dailyExampleZh: "我手機在更新，等我一下。",
    memoryHook: "up(往上) + date(日期) → 弄到最新日期＝更新",
    phrases: [
      {
        en: "update the information",
        zh: "更新資料"
      },
      {
        en: "a software update",
        zh: "軟體更新"
      }
    ],
    category: "office",
    tip: "手機「更新」App 就是 update，名詞也一樣。"
  },
  {
    id: "v016",
    level: 550,
    word: "notice",
    pos: "n.",
    zh: "通知；公告",
    example: "A notice was posted on the front door.",
    exampleZh: "前門貼了一張公告。",
    dailyExample: "Did you notice my new haircut?",
    dailyExampleZh: "你有注意到我剪新髮型了嗎？",
    memoryHook: "not(知道) + ice → 讓大家知道的東西＝通知；注意到",
    phrases: [
      {
        en: "post a notice",
        zh: "張貼公告"
      },
      {
        en: "until further notice",
        zh: "在另行通知前"
      }
    ],
    category: "office",
    tip: "Part 7 常見題型「notice」＝公告；當動詞則是「注意到」。"
  },
  {
    id: "v017",
    level: 550,
    word: "assist",
    pos: "v.",
    zh: "協助",
    example: "Our staff will assist you with the forms.",
    exampleZh: "我們的員工會協助你填寫表格。",
    dailyExample: "Can you assist me with these heavy bags?",
    dailyExampleZh: "你可以幫我拿這些重的袋子嗎？",
    memoryHook: "as-(在旁邊) + sist(站) → 站在旁邊幫忙＝協助",
    phrases: [
      {
        en: "assist customers",
        zh: "協助顧客"
      },
      {
        en: "assist with a task",
        zh: "協助一項工作"
      }
    ],
    category: "office",
    tip: "assist＝help 的正式說法，名詞 assistant 是「助理」。"
  },
  {
    id: "v018",
    level: 550,
    word: "request",
    pos: "n.",
    zh: "要求、請求",
    example: "I sent a request to the manager yesterday.",
    exampleZh: "我昨天向經理提出了一項請求。",
    dailyExample: "The singer played my request at the concert!",
    dailyExampleZh: "歌手在演唱會上唱了我點的歌！",
    memoryHook: "re-(再) + quest(尋求) → 再三尋求＝要求",
    phrases: [
      {
        en: "make a request",
        zh: "提出要求"
      },
      {
        en: "upon request",
        zh: "經要求時"
      }
    ],
    category: "office",
    tip: "動詞也是 request；upon request＝經要求時。"
  },
  {
    id: "v019",
    level: 550,
    word: "reminder",
    pos: "n.",
    zh: "提醒",
    example: "This is a reminder about tomorrow's meeting.",
    exampleZh: "這是關於明天會議的提醒。",
    dailyExample: "I set a reminder to call my mom tonight.",
    dailyExampleZh: "我設了提醒，今晚要打給媽媽。",
    memoryHook: "re-(再) + mind(腦袋) + er → 再次放進腦袋的東西＝提醒",
    phrases: [
      {
        en: "send a reminder",
        zh: "寄出提醒"
      },
      {
        en: "a friendly reminder",
        zh: "溫馨提醒"
      }
    ],
    category: "office",
    tip: "remind（提醒）+ er，信件開頭常出現 This is a reminder…。"
  },
  {
    id: "v020",
    level: 550,
    word: "prepare",
    pos: "v.",
    zh: "準備",
    example: "She is preparing the documents for the meeting.",
    exampleZh: "她正在為會議準備文件。",
    dailyExample: "My dad is preparing dinner in the kitchen.",
    dailyExampleZh: "我爸正在廚房準備晚餐。",
    memoryHook: "pre-(事先) + pare(準備) → 事先準備好",
    phrases: [
      {
        en: "prepare for a meeting",
        zh: "為會議做準備"
      },
      {
        en: "prepare a report",
        zh: "準備報告"
      }
    ],
    category: "office",
    tip: "名詞是 preparation；prepare for＝為…做準備。"
  },
  {
    id: "v021",
    level: 550,
    word: "meeting",
    pos: "n.",
    zh: "會議",
    example: "The meeting starts at ten o'clock.",
    exampleZh: "會議十點開始。",
    dailyExample: "We have a family meeting about our trip.",
    dailyExampleZh: "我們開家庭會議討論旅行。",
    memoryHook: "meet(見面) + ing → 大家見面的事＝會議",
    phrases: [
      {
        en: "hold a meeting",
        zh: "舉行會議"
      },
      {
        en: "attend a meeting",
        zh: "參加會議"
      }
    ],
    category: "meeting",
    tip: "開會的動詞用 hold、attend、have 都可以。"
  },
  {
    id: "v022",
    level: 550,
    word: "agenda",
    pos: "n.",
    zh: "議程",
    example: "The agenda is attached to this email.",
    exampleZh: "議程附在這封電子郵件裡。",
    dailyExample: "What's on the agenda for this weekend?",
    dailyExampleZh: "這週末有什麼安排？",
    memoryHook: "拉丁文「該做的事」→ 會議中該做的事＝議程",
    phrases: [
      {
        en: "on the agenda",
        zh: "在議程上"
      },
      {
        en: "set the agenda",
        zh: "擬定議程"
      }
    ],
    category: "meeting",
    tip: "會議前會先發 agenda，就是「今天要談哪些事」的清單。"
  },
  {
    id: "v023",
    level: 550,
    word: "schedule",
    pos: "v.",
    zh: "安排（時間）",
    example: "Let's schedule a meeting for Tuesday.",
    exampleZh: "我們把會議安排在週二吧。",
    dailyExample: "Let's schedule a time to have coffee.",
    dailyExampleZh: "我們約個時間喝咖啡吧。",
    memoryHook: "想成「時刻表」：排上去＝安排；看表＝時間表",
    phrases: [
      {
        en: "on schedule",
        zh: "準時"
      },
      {
        en: "behind schedule",
        zh: "進度落後"
      }
    ],
    category: "meeting",
    tip: "schedule 當名詞是「時間表」，當動詞是「排進時間表」。"
  },
  {
    id: "v024",
    level: 550,
    word: "postpone",
    pos: "v.",
    zh: "延期",
    example: "The meeting was postponed until Friday.",
    exampleZh: "會議延到週五了。",
    dailyExample: "The baseball game was postponed because of rain.",
    dailyExampleZh: "棒球比賽因為下雨延期了。",
    memoryHook: "post-(之後) + pone(放) → 放到之後＝延期",
    phrases: [
      {
        en: "postpone a meeting",
        zh: "把會議延期"
      },
      {
        en: "postpone until next week",
        zh: "延到下週"
      }
    ],
    category: "meeting",
    tip: "post- 有「之後」的感覺，postpone until＝延到…。"
  },
  {
    id: "v025",
    level: 550,
    word: "cancel",
    pos: "v.",
    zh: "取消",
    example: "They canceled the meeting this morning.",
    exampleZh: "他們今天早上取消了會議。",
    dailyExample: "I had to cancel my plans because I was sick.",
    dailyExampleZh: "我生病了，只好取消計畫。",
    memoryHook: "聯想「劃掉」→ 把行程劃掉＝取消",
    phrases: [
      {
        en: "cancel an order",
        zh: "取消訂單"
      },
      {
        en: "cancel a flight",
        zh: "取消航班"
      }
    ],
    category: "meeting",
    tip: "美式拼法 canceled，英式 cancelled，兩種都對。"
  },
  {
    id: "v026",
    level: 550,
    word: "confirm",
    pos: "v.",
    zh: "確認",
    example: "Please confirm the time of the meeting.",
    exampleZh: "請確認會議的時間。",
    dailyExample: "Can you confirm what time the movie starts?",
    dailyExampleZh: "你可以確認一下電影幾點開始嗎？",
    memoryHook: "con-(一起) + firm(穩固) → 一起敲定＝確認",
    phrases: [
      {
        en: "confirm a reservation",
        zh: "確認預約"
      },
      {
        en: "confirm the schedule",
        zh: "確認行程"
      }
    ],
    category: "meeting",
    tip: "名詞 confirmation＝確認信，訂位、訂房後常收到。"
  },
  {
    id: "v027",
    level: 550,
    word: "attend",
    pos: "v.",
    zh: "參加",
    example: "Over fifty people will attend the event.",
    exampleZh: "將有五十多人參加這場活動。",
    dailyExample: "I'm going to attend my friend's wedding.",
    dailyExampleZh: "我要去參加朋友的婚禮。",
    memoryHook: "at-(朝向) + tend(伸展) → 把身體伸過去＝出席參加",
    phrases: [
      {
        en: "attend a meeting",
        zh: "參加會議"
      },
      {
        en: "attend a workshop",
        zh: "參加工作坊"
      }
    ],
    category: "meeting",
    tip: "attend 後面直接接地點或活動，不加 to。"
  },
  {
    id: "v028",
    level: 550,
    word: "presentation",
    pos: "n.",
    zh: "簡報",
    example: "Ms. Lin gave a short presentation.",
    exampleZh: "林小姐做了一場簡短的簡報。",
    dailyExample: "My son gave a presentation about dinosaurs at school.",
    dailyExampleZh: "我兒子在學校做了一個恐龍的報告。",
    memoryHook: "present(呈現) + ation → 把東西呈現出來＝簡報",
    phrases: [
      {
        en: "give a presentation",
        zh: "做簡報"
      },
      {
        en: "a sales presentation",
        zh: "業務簡報"
      }
    ],
    category: "meeting",
    tip: "give a presentation＝做簡報；動詞是 present。"
  },
  {
    id: "v029",
    level: 550,
    word: "discuss",
    pos: "v.",
    zh: "討論",
    example: "We will discuss the budget tomorrow.",
    exampleZh: "我們明天會討論預算。",
    dailyExample: "Let's discuss where to go for dinner.",
    dailyExampleZh: "我們來討論晚餐去哪裡吃吧。",
    memoryHook: "dis-(分開) + cuss(敲打) → 把問題拆開敲一敲＝討論",
    phrases: [
      {
        en: "discuss a plan",
        zh: "討論計畫"
      },
      {
        en: "discuss the details",
        zh: "討論細節"
      }
    ],
    category: "meeting",
    tip: "discuss 後面直接接內容，不加 about。"
  },
  {
    id: "v030",
    level: 550,
    word: "propose",
    pos: "v.",
    zh: "提議",
    example: "Mr. Kim proposed a new schedule.",
    exampleZh: "金先生提出了一份新的時程。",
    dailyExample: "He proposed to his girlfriend at the beach.",
    dailyExampleZh: "他在海邊向女朋友求婚。",
    memoryHook: "pro-(向前) + pose(放) → 把想法放到前面＝提議；也有「求婚」",
    phrases: [
      {
        en: "propose a plan",
        zh: "提出計畫"
      },
      {
        en: "propose a change",
        zh: "提議修改"
      }
    ],
    category: "meeting",
    tip: "名詞 proposal＝提案。"
  },
  {
    id: "v031",
    level: 550,
    word: "approve",
    pos: "v.",
    zh: "核准、同意",
    example: "The manager approved the plan.",
    exampleZh: "經理核准了這個計畫。",
    dailyExample: "My parents approved my plan to study abroad.",
    dailyExampleZh: "我爸媽同意我出國讀書的計畫。",
    memoryHook: "ap-(加強) + prove(證明) → 證明它可以＝核准",
    phrases: [
      {
        en: "approve a request",
        zh: "核准申請"
      },
      {
        en: "approve the budget",
        zh: "核准預算"
      }
    ],
    category: "meeting",
    tip: "名詞 approval；主管「簽核」都用它。"
  },
  {
    id: "v032",
    level: 550,
    word: "conference",
    pos: "n.",
    zh: "研討會",
    example: "She will attend a conference in Tokyo.",
    exampleZh: "她將參加在東京舉辦的一場研討會。",
    dailyExample: "My teacher is at a conference in Japan this week.",
    dailyExampleZh: "我的老師這週在日本參加研討會。",
    memoryHook: "con-(一起) + fer(帶來) + ence → 大家帶著意見聚在一起＝研討會",
    phrases: [
      {
        en: "attend a conference",
        zh: "參加研討會"
      },
      {
        en: "conference room",
        zh: "會議室"
      }
    ],
    category: "meeting",
    tip: "conference room＝會議室，也常出現。"
  },
  {
    id: "v033",
    level: 550,
    word: "reschedule",
    pos: "v.",
    zh: "改期",
    example: "Can we reschedule for next week?",
    exampleZh: "我們可以改到下週嗎？",
    dailyExample: "Can we reschedule our lunch to Thursday?",
    dailyExampleZh: "我們的午餐可以改到星期四嗎？",
    memoryHook: "re-(重新) + schedule(安排) → 重新安排時間＝改期",
    phrases: [
      {
        en: "reschedule a meeting",
        zh: "會議改期"
      },
      {
        en: "reschedule an appointment",
        zh: "預約改期"
      }
    ],
    category: "meeting",
    tip: "re-（重新）+ schedule＝重新排時間。"
  },
  {
    id: "v034",
    level: 550,
    word: "participant",
    pos: "n.",
    zh: "參加者",
    example: "Each participant will receive a name tag.",
    exampleZh: "每位參加者都會拿到一張名牌。",
    dailyExample: "Each participant got a free T-shirt at the race.",
    dailyExampleZh: "每位跑者都拿到一件免費 T 恤。",
    memoryHook: "parti(部分) + cip(拿) + ant(人) → 拿一部分參與的人＝參加者",
    phrases: [
      {
        en: "workshop participants",
        zh: "工作坊學員"
      },
      {
        en: "each participant",
        zh: "每位參加者"
      }
    ],
    category: "meeting",
    tip: "participate（參與）的人；-ant 常表示「…的人」。"
  },
  {
    id: "v035",
    level: 550,
    word: "announce",
    pos: "v.",
    zh: "宣布",
    example: "The company announced a new product.",
    exampleZh: "公司宣布了一項新產品。",
    dailyExample: "They announced their wedding date on Facebook.",
    dailyExampleZh: "他們在臉書上公布了婚期。",
    memoryHook: "an-(向) + nounce(報告) → 向大家報告＝宣布",
    phrases: [
      {
        en: "announce a decision",
        zh: "宣布決定"
      },
      {
        en: "announce a new product",
        zh: "發表新產品"
      }
    ],
    category: "meeting",
    tip: "名詞 announcement＝公告、宣布。"
  },
  {
    id: "v036",
    level: 550,
    word: "review",
    pos: "v.",
    zh: "檢閱、審查",
    example: "Please review the contract before signing.",
    exampleZh: "簽名前請先審閱合約。",
    dailyExample: "I always read the reviews before I buy something.",
    dailyExampleZh: "我買東西前一定會先看評論。",
    memoryHook: "re-(再) + view(看) → 再看一次＝檢閱、複習",
    phrases: [
      {
        en: "review a document",
        zh: "審閱文件"
      },
      {
        en: "customer reviews",
        zh: "顧客評論"
      }
    ],
    category: "meeting",
    tip: "也可以當名詞，「評論、審查」。"
  },
  {
    id: "v037",
    level: 550,
    word: "decision",
    pos: "n.",
    zh: "決定",
    example: "We will make a decision on Monday.",
    exampleZh: "我們週一會做出決定。",
    dailyExample: "Choosing a restaurant is a hard decision for me!",
    dailyExampleZh: "選餐廳對我來說是很難的決定！",
    memoryHook: "decide(決定) 的名詞 → de-(切) + cide(切) → 一刀切下去＝決定",
    phrases: [
      {
        en: "make a decision",
        zh: "做決定"
      },
      {
        en: "a final decision",
        zh: "最後決定"
      }
    ],
    category: "meeting",
    tip: "make a decision＝做決定，動詞是 decide。"
  },
  {
    id: "v038",
    level: 550,
    word: "session",
    pos: "n.",
    zh: "一場（課程、活動）、時段",
    example: "The training session lasts one hour.",
    exampleZh: "這堂訓練課程為時一小時。",
    dailyExample: "I have a yoga session at seven.",
    dailyExampleZh: "我七點有一堂瑜伽課。",
    memoryHook: "sess(坐) + ion → 大家坐下來的一段時間＝一場、一節",
    phrases: [
      {
        en: "a training session",
        zh: "一堂訓練課"
      },
      {
        en: "a Q&A session",
        zh: "問答時間"
      }
    ],
    category: "meeting",
    tip: "morning session＝上午場次。"
  },
  {
    id: "v039",
    level: 550,
    word: "handout",
    pos: "n.",
    zh: "講義、發給大家的資料",
    example: "Please take a handout as you enter.",
    exampleZh: "進場時請拿一份講義。",
    dailyExample: "The teacher gave us a handout with new words.",
    dailyExampleZh: "老師發了一張有新單字的講義。",
    memoryHook: "hand(手) + out(出去) → 用手發出去的紙＝講義",
    phrases: [
      {
        en: "hand out materials",
        zh: "發資料"
      },
      {
        en: "a class handout",
        zh: "上課講義"
      }
    ],
    category: "meeting",
    tip: "hand（手）+ out（出去）＝發出去的資料。"
  },
  {
    id: "v040",
    level: 550,
    word: "arrange",
    pos: "v.",
    zh: "安排、籌備",
    example: "I will arrange a taxi for you.",
    exampleZh: "我會幫你安排一輛計程車。",
    dailyExample: "I'll arrange a surprise party for her.",
    dailyExampleZh: "我會幫她安排一個驚喜派對。",
    memoryHook: "ar-(加強) + range(排列) → 排列好＝安排",
    phrases: [
      {
        en: "arrange a meeting",
        zh: "安排會議"
      },
      {
        en: "arrange transportation",
        zh: "安排交通"
      }
    ],
    category: "meeting",
    tip: "arrange 的範圍比 schedule 廣，車、房間、行程都能安排。"
  },
  {
    id: "v041",
    level: 550,
    word: "shipment",
    pos: "n.",
    zh: "出貨；貨物",
    example: "The shipment will arrive on Monday.",
    exampleZh: "這批貨會在週一抵達。",
    dailyExample: "My online shopping shipment is finally here!",
    dailyExampleZh: "我網購的東西終於到了！",
    memoryHook: "ship(運送) + ment(名詞) → 運送的東西＝貨物、出貨",
    phrases: [
      {
        en: "a large shipment",
        zh: "一大批貨"
      },
      {
        en: "track a shipment",
        zh: "追蹤貨物"
      }
    ],
    category: "logistics",
    tip: "ship（運送）+ ment（名詞）；一整批貨都叫 shipment。"
  },
  {
    id: "v042",
    level: 550,
    word: "deliver",
    pos: "v.",
    zh: "遞送",
    example: "We deliver to all areas in Taiwan.",
    exampleZh: "我們送貨到台灣所有地區。",
    dailyExample: "Can you deliver the pizza to my office?",
    dailyExampleZh: "披薩可以送到我辦公室嗎？",
    memoryHook: "de-(離開) + liver(自由) → 把東西放出去送走＝遞送",
    phrases: [
      {
        en: "deliver a package",
        zh: "送包裹"
      },
      {
        en: "deliver on time",
        zh: "準時送達"
      }
    ],
    category: "logistics",
    tip: "名詞是 delivery；deliver to + 地點。"
  },
  {
    id: "v043",
    level: 550,
    word: "delivery",
    pos: "n.",
    zh: "送貨、遞送",
    example: "Delivery takes three to five days.",
    exampleZh: "送貨需要三到五天。",
    dailyExample: "Let's order food delivery tonight.",
    dailyExampleZh: "我們今晚叫外送吧。",
    memoryHook: "deliver(送) + y(名詞) → 送貨",
    phrases: [
      {
        en: "free delivery",
        zh: "免運送貨"
      },
      {
        en: "delivery date",
        zh: "送貨日期"
      }
    ],
    category: "logistics",
    tip: "free delivery＝免運費送貨。"
  },
  {
    id: "v044",
    level: 550,
    word: "order",
    pos: "n.",
    zh: "訂單；訂購",
    example: "Your order has been shipped.",
    exampleZh: "你的訂單已經出貨了。",
    dailyExample: "Are you ready to order?",
    dailyExampleZh: "您準備好點餐了嗎？",
    memoryHook: "一個字兩用：「點餐、訂購」都叫 order",
    phrases: [
      {
        en: "place an order",
        zh: "下訂單"
      },
      {
        en: "in order to",
        zh: "為了"
      }
    ],
    category: "logistics",
    tip: "place an order＝下訂單；也可以當動詞「訂購」。"
  },
  {
    id: "v045",
    level: 550,
    word: "invoice",
    pos: "n.",
    zh: "發票；請款單",
    example: "I will send you the invoice tomorrow.",
    exampleZh: "我明天會寄請款單給你。",
    dailyExample: "The plumber gave me an invoice after fixing the sink.",
    dailyExampleZh: "水電工修好水槽後給了我一張請款單。",
    memoryHook: "in-(進入) + voice(送出) → 送進來要你付錢的單子＝請款單",
    phrases: [
      {
        en: "send an invoice",
        zh: "寄請款單"
      },
      {
        en: "pay an invoice",
        zh: "支付請款單"
      }
    ],
    category: "logistics",
    tip: "invoice 是賣方開給買方的請款單，和 receipt（收據）不同。"
  },
  {
    id: "v046",
    level: 550,
    word: "warehouse",
    pos: "n.",
    zh: "倉庫",
    example: "The goods are stored in the warehouse.",
    exampleZh: "貨物存放在倉庫裡。",
    dailyExample: "That furniture store looks like a big warehouse.",
    dailyExampleZh: "那家家具店看起來像一個大倉庫。",
    memoryHook: "ware(商品) + house(房子) → 放商品的房子＝倉庫",
    phrases: [
      {
        en: "warehouse staff",
        zh: "倉庫人員"
      },
      {
        en: "in the warehouse",
        zh: "在倉庫裡"
      }
    ],
    category: "logistics",
    tip: "ware（商品）+ house（房子）＝放商品的房子。"
  },
  {
    id: "v047",
    level: 550,
    word: "inventory",
    pos: "n.",
    zh: "庫存",
    example: "We check our inventory every month.",
    exampleZh: "我們每個月盤點庫存。",
    dailyExample: "I took an inventory of my fridge before shopping.",
    dailyExampleZh: "去買菜前我先看了冰箱裡還有什麼。",
    memoryHook: "in-(進入) + vent(來) + ory → 進來的東西清單＝庫存",
    phrases: [
      {
        en: "check inventory",
        zh: "檢查庫存"
      },
      {
        en: "take inventory",
        zh: "盤點庫存"
      }
    ],
    category: "logistics",
    tip: "盤點庫存叫 take inventory。"
  },
  {
    id: "v048",
    level: 550,
    word: "customs",
    pos: "n.",
    zh: "海關",
    example: "The package is still at customs.",
    exampleZh: "包裹還在海關。",
    dailyExample: "We waited at customs for an hour.",
    dailyExampleZh: "我們在海關等了一個小時。",
    memoryHook: "custom(習慣) + s → 國家「慣例」收稅的地方＝海關",
    phrases: [
      {
        en: "go through customs",
        zh: "通過海關"
      },
      {
        en: "customs fees",
        zh: "關稅費用"
      }
    ],
    category: "logistics",
    tip: "當「海關」時一定要加 s。"
  },
  {
    id: "v049",
    level: 550,
    word: "package",
    pos: "n.",
    zh: "包裹",
    example: "A package arrived for you this morning.",
    exampleZh: "今天早上有一個你的包裹送到。",
    dailyExample: "There's a package for you at the front door.",
    dailyExampleZh: "門口有你的包裹。",
    memoryHook: "pack(打包) + age(東西) → 打包好的東西＝包裹",
    phrases: [
      {
        en: "send a package",
        zh: "寄包裹"
      },
      {
        en: "a travel package",
        zh: "旅遊套裝行程"
      }
    ],
    category: "logistics",
    tip: "也可以說 parcel；package 也能指「套裝方案」。"
  },
  {
    id: "v050",
    level: 550,
    word: "quantity",
    pos: "n.",
    zh: "數量",
    example: "Please check the quantity before you sign.",
    exampleZh: "簽收前請先確認數量。",
    dailyExample: "This restaurant cares about quality, not quantity.",
    dailyExampleZh: "這家餐廳重質不重量。",
    memoryHook: "quant(多少) + ity → 有多少＝數量（quality 是品質，別搞混）",
    phrases: [
      {
        en: "a large quantity",
        zh: "大量"
      },
      {
        en: "order quantity",
        zh: "訂購數量"
      }
    ],
    category: "logistics",
    tip: "訂單上的 Qty 就是 quantity 的縮寫。"
  },
  {
    id: "v051",
    level: 550,
    word: "supplier",
    pos: "n.",
    zh: "供應商",
    example: "Our supplier is located in Vietnam.",
    exampleZh: "我們的供應商位於越南。",
    dailyExample: "Our school changed its lunch supplier.",
    dailyExampleZh: "我們學校換了營養午餐的供應商。",
    memoryHook: "supply(供應) + er(者) → 供應的人＝供應商",
    phrases: [
      {
        en: "a reliable supplier",
        zh: "可靠的供應商"
      },
      {
        en: "contact the supplier",
        zh: "聯絡供應商"
      }
    ],
    category: "logistics",
    tip: "supply（供應）+ er（…的人／公司）。"
  },
  {
    id: "v052",
    level: 550,
    word: "damaged",
    pos: "adj.",
    zh: "損壞的",
    example: "The box arrived damaged.",
    exampleZh: "箱子送到時已經破損了。",
    dailyExample: "My suitcase was damaged on the flight.",
    dailyExampleZh: "我的行李箱在飛行途中被弄壞了。",
    memoryHook: "damage(損害) + d → 被損害的",
    phrases: [
      {
        en: "damaged goods",
        zh: "受損貨品"
      },
      {
        en: "arrive damaged",
        zh: "送達時已損壞"
      }
    ],
    category: "logistics",
    tip: "damage 當名詞是「損害」，damaged 是「受損的」。"
  },
  {
    id: "v053",
    level: 550,
    word: "ship",
    pos: "v.",
    zh: "運送、出貨",
    example: "We ship orders within two days.",
    exampleZh: "我們會在兩天內出貨。",
    dailyExample: "Do you ship to Taiwan?",
    dailyExampleZh: "你們有寄到台灣嗎？",
    memoryHook: "船是 ship → 以前都用船運，所以運送＝ship",
    phrases: [
      {
        en: "ship an order",
        zh: "出貨"
      },
      {
        en: "ship overseas",
        zh: "寄到海外"
      }
    ],
    category: "logistics",
    tip: "ship 不只是船運，空運、陸運也都用 ship。"
  },
  {
    id: "v054",
    level: 550,
    word: "tracking number",
    pos: "n.",
    zh: "追蹤編號",
    example: "Please enter the tracking number below.",
    exampleZh: "請在下方輸入追蹤編號。",
    dailyExample: "Can you send me the tracking number for my order?",
    dailyExampleZh: "可以把我訂單的追蹤編號傳給我嗎？",
    memoryHook: "track(足跡) + number(號碼) → 追足跡的號碼＝追蹤編號",
    phrases: [
      {
        en: "enter a tracking number",
        zh: "輸入追蹤編號"
      },
      {
        en: "track a package",
        zh: "追蹤包裹"
      }
    ],
    category: "logistics",
    tip: "想查包裹到哪裡了，就要用 tracking number。"
  },
  {
    id: "v055",
    level: 550,
    word: "estimated",
    pos: "adj.",
    zh: "預計的",
    example: "The estimated delivery date is May 5.",
    exampleZh: "預計送達日期是五月五日。",
    dailyExample: "The estimated wait time is 20 minutes.",
    dailyExampleZh: "預計要等二十分鐘。",
    memoryHook: "estimate(估計) + d → 被估計出來的＝預計的",
    phrases: [
      {
        en: "estimated time",
        zh: "預計時間"
      },
      {
        en: "estimated cost",
        zh: "預估費用"
      }
    ],
    category: "logistics",
    tip: "estimated＝大概的，不一定準，常見 estimated arrival time。"
  },
  {
    id: "v056",
    level: 550,
    word: "import",
    pos: "v.",
    zh: "進口",
    example: "The company imports coffee from Brazil.",
    exampleZh: "這間公司從巴西進口咖啡。",
    dailyExample: "This chocolate is imported from Belgium.",
    dailyExampleZh: "這個巧克力是從比利時進口的。",
    memoryHook: "im-(進入) + port(港口) → 運進港口＝進口",
    phrases: [
      {
        en: "import goods",
        zh: "進口商品"
      },
      {
        en: "imported food",
        zh: "進口食品"
      }
    ],
    category: "logistics",
    tip: "import 是進來、export 是出去；im- 有「進入」的意思。"
  },
  {
    id: "v057",
    level: 550,
    word: "export",
    pos: "v.",
    zh: "出口",
    example: "Taiwan exports many electronic products.",
    exampleZh: "台灣出口許多電子產品。",
    dailyExample: "Taiwan exports a lot of bubble tea now!",
    dailyExampleZh: "台灣現在出口很多珍珠奶茶！",
    memoryHook: "ex-(出去) + port(港口) → 運出港口＝出口",
    phrases: [
      {
        en: "export products",
        zh: "出口產品"
      },
      {
        en: "export market",
        zh: "出口市場"
      }
    ],
    category: "logistics",
    tip: "ex- 有「出去」的意思，exit（出口）也一樣。"
  },
  {
    id: "v058",
    level: 550,
    word: "contract",
    pos: "n.",
    zh: "合約",
    example: "Both sides signed the contract.",
    exampleZh: "雙方都簽了合約。",
    dailyExample: "I signed a two-year contract for my phone.",
    dailyExampleZh: "我的手機簽了兩年的約。",
    memoryHook: "con-(一起) + tract(拉) → 兩方被拉在一起的約定＝合約",
    phrases: [
      {
        en: "sign a contract",
        zh: "簽約"
      },
      {
        en: "renew a contract",
        zh: "續約"
      }
    ],
    category: "logistics",
    tip: "sign a contract＝簽約，超高頻搭配。"
  },
  {
    id: "v059",
    level: 550,
    word: "stock",
    pos: "n.",
    zh: "庫存；存貨",
    example: "The item is out of stock.",
    exampleZh: "這項商品缺貨。",
    dailyExample: "Sorry, this size is out of stock.",
    dailyExampleZh: "抱歉，這個尺寸缺貨。",
    memoryHook: "想成「架上的貨」→ 有貨 in stock、沒貨 out of stock",
    phrases: [
      {
        en: "in stock",
        zh: "有現貨"
      },
      {
        en: "out of stock",
        zh: "缺貨"
      }
    ],
    category: "logistics",
    tip: "in stock＝有現貨，out of stock＝缺貨。"
  },
  {
    id: "v060",
    level: 550,
    word: "fragile",
    pos: "adj.",
    zh: "易碎的",
    example: "Please handle this box with care. It is fragile.",
    exampleZh: "請小心搬運這個箱子，裡面是易碎品。",
    dailyExample: "Be careful—these glasses are fragile.",
    dailyExampleZh: "小心，這些玻璃杯很容易碎。",
    memoryHook: "frag(碎) + ile(易…的) → 容易碎的",
    phrases: [
      {
        en: "fragile items",
        zh: "易碎品"
      },
      {
        en: "handle with care",
        zh: "小心輕放"
      }
    ],
    category: "logistics",
    tip: "箱子上貼 FRAGILE 就是「小心輕放」。"
  },
  {
    id: "v061",
    level: 550,
    word: "customer",
    pos: "n.",
    zh: "顧客",
    example: "Every customer receives a free gift.",
    exampleZh: "每位顧客都會收到一份免費禮物。",
    dailyExample: "I'm a regular customer at this coffee shop.",
    dailyExampleZh: "我是這家咖啡店的常客。",
    memoryHook: "custom(習慣) + er → 習慣來買的人＝顧客",
    phrases: [
      {
        en: "customer service",
        zh: "客服"
      },
      {
        en: "a regular customer",
        zh: "常客"
      }
    ],
    category: "service",
    tip: "customer 是買東西的人，client 通常是接受專業服務的客戶。"
  },
  {
    id: "v062",
    level: 550,
    word: "complaint",
    pos: "n.",
    zh: "抱怨、投訴",
    example: "We received a complaint about the service.",
    exampleZh: "我們收到一則關於服務的投訴。",
    dailyExample: "My neighbor made a complaint about the noise.",
    dailyExampleZh: "我的鄰居投訴了噪音問題。",
    memoryHook: "complain(抱怨) + t → 抱怨的內容＝投訴",
    phrases: [
      {
        en: "make a complaint",
        zh: "提出投訴"
      },
      {
        en: "handle a complaint",
        zh: "處理投訴"
      }
    ],
    category: "service",
    tip: "file a complaint＝提出投訴；動詞是 complain。"
  },
  {
    id: "v063",
    level: 550,
    word: "refund",
    pos: "n.",
    zh: "退款",
    example: "You can get a full refund within 30 days.",
    exampleZh: "三十天內你可以獲得全額退款。",
    dailyExample: "I asked for a refund because the shoes were too small.",
    dailyExampleZh: "鞋子太小，所以我要求退款。",
    memoryHook: "re-(回) + fund(資金) → 把錢退回＝退款",
    phrases: [
      {
        en: "a full refund",
        zh: "全額退款"
      },
      {
        en: "ask for a refund",
        zh: "要求退款"
      }
    ],
    category: "service",
    tip: "re（回）+ fund（錢）＝錢退回去；full refund＝全額退款。"
  },
  {
    id: "v064",
    level: 550,
    word: "exchange",
    pos: "v.",
    zh: "更換、交換",
    example: "Can I exchange this shirt for a larger size?",
    exampleZh: "我可以把這件襯衫換成大一點的尺寸嗎？",
    dailyExample: "Can I exchange this for a bigger size?",
    dailyExampleZh: "我可以換大一號的嗎？",
    memoryHook: "ex-(出去) + change(換) → 換出去＝交換、更換",
    phrases: [
      {
        en: "exchange A for B",
        zh: "用 A 換 B"
      },
      {
        en: "exchange rate",
        zh: "匯率"
      }
    ],
    category: "service",
    tip: "exchange A for B＝用 A 換 B。"
  },
  {
    id: "v065",
    level: 550,
    word: "receipt",
    pos: "n.",
    zh: "收據",
    example: "Please keep your receipt for returns.",
    exampleZh: "退貨時請保留收據。",
    dailyExample: "Do you need a receipt?",
    dailyExampleZh: "您需要收據嗎？",
    memoryHook: "receive(收到) 的名詞 → 收到錢的證明＝收據（p 不發音）",
    phrases: [
      {
        en: "keep the receipt",
        zh: "保留收據"
      },
      {
        en: "a gift receipt",
        zh: "禮物收據"
      }
    ],
    category: "service",
    tip: "字中的 p 不發音，唸起來像「ri-SEET」。"
  },
  {
    id: "v066",
    level: 550,
    word: "warranty",
    pos: "n.",
    zh: "保固",
    example: "The laptop comes with a two-year warranty.",
    exampleZh: "這台筆電附兩年保固。",
    dailyExample: "My headphones broke, but they're still under warranty.",
    dailyExampleZh: "我的耳機壞了，但還在保固期內。",
    memoryHook: "warrant(保證) + y → 保證會修＝保固",
    phrases: [
      {
        en: "under warranty",
        zh: "在保固期內"
      },
      {
        en: "a one-year warranty",
        zh: "一年保固"
      }
    ],
    category: "service",
    tip: "under warranty＝還在保固期內。"
  },
  {
    id: "v067",
    level: 550,
    word: "apologize",
    pos: "v.",
    zh: "道歉",
    example: "We apologize for the delay.",
    exampleZh: "我們為延誤致歉。",
    dailyExample: "I apologize for being late.",
    dailyExampleZh: "我很抱歉遲到了。",
    memoryHook: "apology(道歉) 的動詞 → apo-(離開) + log(說) → 說話讓錯離開＝道歉",
    phrases: [
      {
        en: "apologize for the delay",
        zh: "為延誤道歉"
      },
      {
        en: "apologize to someone",
        zh: "向某人道歉"
      }
    ],
    category: "service",
    tip: "apologize for + 事情；名詞是 apology。"
  },
  {
    id: "v068",
    level: 550,
    word: "inquiry",
    pos: "n.",
    zh: "詢問",
    example: "Thank you for your inquiry about our products.",
    exampleZh: "感謝您詢問我們的產品。",
    dailyExample: "I sent an inquiry about the apartment for rent.",
    dailyExampleZh: "我詢問了那間出租公寓的資訊。",
    memoryHook: "in-(進入) + quir(問) + y → 進一步問＝詢問",
    phrases: [
      {
        en: "make an inquiry",
        zh: "提出詢問"
      },
      {
        en: "customer inquiries",
        zh: "顧客詢問"
      }
    ],
    category: "service",
    tip: "客服信件開頭常出現 Thank you for your inquiry。"
  },
  {
    id: "v069",
    level: 550,
    word: "satisfied",
    pos: "adj.",
    zh: "滿意的",
    example: "Are you satisfied with our service?",
    exampleZh: "你對我們的服務滿意嗎？",
    dailyExample: "I'm very satisfied with my new haircut.",
    dailyExampleZh: "我對新髮型非常滿意。",
    memoryHook: "satis(足夠) + fied → 覺得夠了＝滿意的",
    phrases: [
      {
        en: "be satisfied with",
        zh: "對…滿意"
      },
      {
        en: "satisfied customers",
        zh: "滿意的顧客"
      }
    ],
    category: "service",
    tip: "be satisfied with＝對…感到滿意，主詞通常是人。"
  },
  {
    id: "v070",
    level: 550,
    word: "policy",
    pos: "n.",
    zh: "政策、規定",
    example: "Our return policy is very simple.",
    exampleZh: "我們的退貨規定很簡單。",
    dailyExample: "What's the store's return policy?",
    dailyExampleZh: "這家店的退貨規定是什麼？",
    memoryHook: "聯想 police(警察) → 都和「規定」有關＝政策",
    phrases: [
      {
        en: "return policy",
        zh: "退貨政策"
      },
      {
        en: "company policy",
        zh: "公司規定"
      }
    ],
    category: "service",
    tip: "return policy＝退貨政策，店家網頁常見。"
  },
  {
    id: "v071",
    level: 550,
    word: "purchase",
    pos: "v.",
    zh: "購買",
    example: "You can purchase tickets online.",
    exampleZh: "你可以在線上購買票券。",
    dailyExample: "This bag was my best purchase this year.",
    dailyExampleZh: "這個包包是我今年買過最值得的東西。",
    memoryHook: "pur-(為了) + chase(追) → 追著要得到＝購買",
    phrases: [
      {
        en: "make a purchase",
        zh: "購買"
      },
      {
        en: "proof of purchase",
        zh: "購買證明"
      }
    ],
    category: "service",
    tip: "purchase＝buy 的正式說法，名詞也是「購買」。"
  },
  {
    id: "v072",
    level: 550,
    word: "discount",
    pos: "n.",
    zh: "折扣",
    example: "Students get a ten percent discount.",
    exampleZh: "學生可享九折優惠。",
    dailyExample: "Do you have a student discount?",
    dailyExampleZh: "你們有學生優惠嗎？",
    memoryHook: "dis-(去掉) + count(算) → 少算一些＝折扣",
    phrases: [
      {
        en: "a 20% discount",
        zh: "打八折"
      },
      {
        en: "student discount",
        zh: "學生優惠"
      }
    ],
    category: "service",
    tip: "ten percent discount＝少 10%，台灣說「九折」，別搞混。"
  },
  {
    id: "v073",
    level: 550,
    word: "return",
    pos: "v.",
    zh: "退還；返回",
    example: "You may return the item within 14 days.",
    exampleZh: "你可以在十四天內退回該商品。",
    dailyExample: "I'll return your umbrella tomorrow.",
    dailyExampleZh: "我明天把雨傘還你。",
    memoryHook: "re-(回) + turn(轉) → 轉回去＝返回、退還",
    phrases: [
      {
        en: "return an item",
        zh: "退貨"
      },
      {
        en: "return a call",
        zh: "回電"
      }
    ],
    category: "service",
    tip: "return 的核心意思是「回去」，所以商品「退回去」也用它。"
  },
  {
    id: "v074",
    level: 550,
    word: "representative",
    pos: "n.",
    zh: "代表；客服人員",
    example: "A customer service representative will call you.",
    exampleZh: "一位客服人員會打電話給你。",
    dailyExample: "I talked to a representative about my phone bill.",
    dailyExampleZh: "我和客服人員談了我的電話帳單。",
    memoryHook: "represent(代表) + ative → 代表公司的人＝代表、客服",
    phrases: [
      {
        en: "sales representative",
        zh: "業務代表"
      },
      {
        en: "customer service representative",
        zh: "客服人員"
      }
    ],
    category: "service",
    tip: "簡稱 rep，客服電話常聽到。"
  },
  {
    id: "v075",
    level: 550,
    word: "resolve",
    pos: "v.",
    zh: "解決",
    example: "We will resolve the problem as soon as possible.",
    exampleZh: "我們會盡快解決這個問題。",
    dailyExample: "We resolved the argument over dinner.",
    dailyExampleZh: "我們吃晚餐時把爭執講開了。",
    memoryHook: "re-(加強) + solve(解決) → 徹底解決",
    phrases: [
      {
        en: "resolve a problem",
        zh: "解決問題"
      },
      {
        en: "resolve an issue",
        zh: "處理議題"
      }
    ],
    category: "service",
    tip: "resolve 比 solve 正式，常和 problem、issue 搭配。"
  },
  {
    id: "v076",
    level: 550,
    word: "feedback",
    pos: "n.",
    zh: "意見回饋",
    example: "We welcome your feedback.",
    exampleZh: "我們歡迎你的意見回饋。",
    dailyExample: "Thanks for your feedback on my cooking!",
    dailyExampleZh: "謝謝你對我廚藝的意見！",
    memoryHook: "feed(餵) + back(回來) → 把意見餵回來＝回饋",
    phrases: [
      {
        en: "give feedback",
        zh: "給予回饋"
      },
      {
        en: "positive feedback",
        zh: "正面回饋"
      }
    ],
    category: "service",
    tip: "feedback 是不可數名詞，不加 s。"
  },
  {
    id: "v077",
    level: 550,
    word: "charge",
    pos: "v.",
    zh: "收費",
    example: "The hotel charges extra for parking.",
    exampleZh: "這家飯店停車要另外收費。",
    dailyExample: "Is there a charge for extra rice?",
    dailyExampleZh: "加飯要另外收費嗎？",
    memoryHook: "聯想「充電」：手機 charge 要收電費＝收費",
    phrases: [
      {
        en: "free of charge",
        zh: "免費"
      },
      {
        en: "an extra charge",
        zh: "額外費用"
      }
    ],
    category: "service",
    tip: "free of charge＝免費；extra charge＝額外費用。"
  },
  {
    id: "v078",
    level: 550,
    word: "defective",
    pos: "adj.",
    zh: "有瑕疵的",
    example: "The product was defective, so I returned it.",
    exampleZh: "這個產品有瑕疵，所以我把它退掉了。",
    dailyExample: "The toaster was defective, so I took it back.",
    dailyExampleZh: "烤麵包機有問題，所以我拿回去退了。",
    memoryHook: "de-(往下) + fect(做) + ive → 做壞了的＝有瑕疵的",
    phrases: [
      {
        en: "a defective product",
        zh: "瑕疵品"
      },
      {
        en: "replace a defective item",
        zh: "更換瑕疵品"
      }
    ],
    category: "service",
    tip: "defect 是名詞「瑕疵」，Part 7 退貨信常出現。"
  },
  {
    id: "v079",
    level: 550,
    word: "subscribe",
    pos: "v.",
    zh: "訂閱",
    example: "You can subscribe to our newsletter online.",
    exampleZh: "你可以在線上訂閱我們的電子報。",
    dailyExample: "Please like and subscribe to my channel!",
    dailyExampleZh: "請按讚並訂閱我的頻道！",
    memoryHook: "sub-(在下面) + scribe(寫) → 在下面簽名＝訂閱",
    phrases: [
      {
        en: "subscribe to a newsletter",
        zh: "訂閱電子報"
      },
      {
        en: "subscribe to a channel",
        zh: "訂閱頻道"
      }
    ],
    category: "service",
    tip: "名詞是 subscription；subscribe to + 刊物。"
  },
  {
    id: "v080",
    level: 550,
    word: "complimentary",
    pos: "adj.",
    zh: "免費贈送的",
    example: "Breakfast is complimentary for hotel guests.",
    exampleZh: "飯店住客可免費享用早餐。",
    dailyExample: "The hotel has complimentary coffee in the lobby.",
    dailyExampleZh: "飯店大廳有免費咖啡。",
    memoryHook: "compliment(讚美、招待) + ary → 店家招待的＝免費贈送的",
    phrases: [
      {
        en: "complimentary breakfast",
        zh: "免費早餐"
      },
      {
        en: "complimentary drinks",
        zh: "招待飲料"
      }
    ],
    category: "service",
    tip: "看到 complimentary 就想成「免費招待」，多益很愛考。"
  },
  {
    id: "v081",
    level: 550,
    word: "employee",
    pos: "n.",
    zh: "員工",
    example: "Every employee must wear an ID badge.",
    exampleZh: "每位員工都必須佩戴識別證。",
    dailyExample: "My cousin is a new employee at a bank.",
    dailyExampleZh: "我表哥是銀行的新進員工。",
    memoryHook: "employ(僱用) + ee(被…的人) → 被僱用的人＝員工（employer 是老闆）",
    phrases: [
      {
        en: "full-time employee",
        zh: "全職員工"
      },
      {
        en: "new employees",
        zh: "新進員工"
      }
    ],
    category: "hr",
    tip: "employ（僱用）+ ee（被…的人）＝被僱用的人。"
  },
  {
    id: "v082",
    level: 550,
    word: "salary",
    pos: "n.",
    zh: "薪水",
    example: "His salary will increase next year.",
    exampleZh: "他的薪水明年會調漲。",
    dailyExample: "She got a higher salary at her new job.",
    dailyExampleZh: "她新工作的薪水比較高。",
    memoryHook: "salt(鹽) → 古羅馬用鹽付薪水＝salary",
    phrases: [
      {
        en: "a high salary",
        zh: "高薪"
      },
      {
        en: "salary increase",
        zh: "加薪"
      }
    ],
    category: "hr",
    tip: "salary 是固定月薪，wage 是時薪。"
  },
  {
    id: "v083",
    level: 550,
    word: "apply",
    pos: "v.",
    zh: "申請；應徵",
    example: "Many people applied for the job.",
    exampleZh: "很多人應徵了這份工作。",
    dailyExample: "I applied for a credit card last week.",
    dailyExampleZh: "我上週申請了一張信用卡。",
    memoryHook: "ap-(朝向) + ply(折、貼) → 把自己貼上去＝申請",
    phrases: [
      {
        en: "apply for a job",
        zh: "應徵工作"
      },
      {
        en: "apply for a visa",
        zh: "申請簽證"
      }
    ],
    category: "hr",
    tip: "apply for＝申請／應徵；名詞是 application。"
  },
  {
    id: "v084",
    level: 550,
    word: "position",
    pos: "n.",
    zh: "職位",
    example: "We have an open position in sales.",
    exampleZh: "我們業務部有一個職缺。",
    dailyExample: "Please hold this position for the photo!",
    dailyExampleZh: "拍照時請保持這個姿勢！",
    memoryHook: "pos(放) + ition → 被放的位置＝職位",
    phrases: [
      {
        en: "apply for a position",
        zh: "應徵職位"
      },
      {
        en: "an open position",
        zh: "職缺"
      }
    ],
    category: "hr",
    tip: "open position＝職缺；也可以指「位置」。"
  },
  {
    id: "v085",
    level: 550,
    word: "interview",
    pos: "n.",
    zh: "面試",
    example: "The interview starts at 2:00 P.M.",
    exampleZh: "面試下午兩點開始。",
    dailyExample: "I'm nervous about my interview tomorrow.",
    dailyExampleZh: "我對明天的面試很緊張。",
    memoryHook: "inter-(之間) + view(看) → 互相看一看＝面試",
    phrases: [
      {
        en: "a job interview",
        zh: "工作面試"
      },
      {
        en: "interview a candidate",
        zh: "面試應徵者"
      }
    ],
    category: "hr",
    tip: "job interview＝工作面試，動詞也是 interview。"
  },
  {
    id: "v086",
    level: 550,
    word: "resume",
    pos: "n.",
    zh: "履歷",
    example: "Please send us your resume.",
    exampleZh: "請寄給我們你的履歷。",
    dailyExample: "My sister helped me update my resume.",
    dailyExampleZh: "我姊姊幫我更新了履歷。",
    memoryHook: "聯想「履歷 résumé」＝一份你的經歷總結",
    phrases: [
      {
        en: "send a resume",
        zh: "寄履歷"
      },
      {
        en: "update your resume",
        zh: "更新履歷"
      }
    ],
    category: "hr",
    tip: "面試通知幾乎都會看到 bring your resume。"
  },
  {
    id: "v087",
    level: 550,
    word: "hire",
    pos: "v.",
    zh: "僱用",
    example: "The company plans to hire ten workers.",
    exampleZh: "公司計畫僱用十名員工。",
    dailyExample: "We hired a babysitter for Saturday night.",
    dailyExampleZh: "我們請了保母顧星期六晚上。",
    memoryHook: "hire 僱用 ↔ fire 開除，只差一個字母！",
    phrases: [
      {
        en: "hire new staff",
        zh: "僱用新員工"
      },
      {
        en: "be hired",
        zh: "被錄取"
      }
    ],
    category: "hr",
    tip: "hire＝僱用，fire＝解僱；過去式是 hired。"
  },
  {
    id: "v088",
    level: 550,
    word: "training",
    pos: "n.",
    zh: "訓練",
    example: "New staff will receive two days of training.",
    exampleZh: "新進員工會接受兩天的訓練。",
    dailyExample: "My dog needs some training.",
    dailyExampleZh: "我的狗需要一點訓練。",
    memoryHook: "train(訓練) + ing → 訓練",
    phrases: [
      {
        en: "training session",
        zh: "訓練課程"
      },
      {
        en: "on-the-job training",
        zh: "在職訓練"
      }
    ],
    category: "hr",
    tip: "training 是不可數名詞，不加 s。"
  },
  {
    id: "v089",
    level: 550,
    word: "promote",
    pos: "v.",
    zh: "升遷；促銷",
    example: "She was promoted to manager.",
    exampleZh: "她被升為經理。",
    dailyExample: "My dad was promoted last month.",
    dailyExampleZh: "我爸上個月升職了。",
    memoryHook: "pro-(向前) + mote(移動) → 往前移＝升遷；推銷",
    phrases: [
      {
        en: "be promoted to manager",
        zh: "升為經理"
      },
      {
        en: "promote a product",
        zh: "推銷產品"
      }
    ],
    category: "hr",
    tip: "名詞 promotion 可以是「升遷」也可以是「促銷活動」。"
  },
  {
    id: "v090",
    level: 550,
    word: "benefit",
    pos: "n.",
    zh: "福利；好處",
    example: "The company offers good health benefits.",
    exampleZh: "公司提供很好的健康福利。",
    dailyExample: "Walking every day has many benefits.",
    dailyExampleZh: "每天走路有很多好處。",
    memoryHook: "bene(好) + fit(做) → 對你好的事＝好處、福利",
    phrases: [
      {
        en: "health benefits",
        zh: "健康福利"
      },
      {
        en: "benefit from",
        zh: "從…中獲益"
      }
    ],
    category: "hr",
    tip: "benefits（複數）常指「員工福利」。"
  },
  {
    id: "v091",
    level: 550,
    word: "budget",
    pos: "n.",
    zh: "預算",
    example: "We have a small budget for this project.",
    exampleZh: "這個專案的預算很少。",
    dailyExample: "We're traveling on a small budget this year.",
    dailyExampleZh: "我們今年旅行的預算很少。",
    memoryHook: "聯想「皮包」→ 皮包裡能花的錢＝預算",
    phrases: [
      {
        en: "on a budget",
        zh: "預算有限"
      },
      {
        en: "over budget",
        zh: "超出預算"
      }
    ],
    category: "hr",
    tip: "on budget＝沒超出預算；over budget＝超支。"
  },
  {
    id: "v092",
    level: 550,
    word: "expense",
    pos: "n.",
    zh: "費用、開銷",
    example: "Travel expenses will be paid by the company.",
    exampleZh: "差旅費用由公司支付。",
    dailyExample: "Living expenses in Taipei are high.",
    dailyExampleZh: "台北的生活費很高。",
    memoryHook: "ex-(出去) + pense(付錢) → 付出去的錢＝費用",
    phrases: [
      {
        en: "travel expenses",
        zh: "差旅費"
      },
      {
        en: "living expenses",
        zh: "生活費"
      }
    ],
    category: "hr",
    tip: "expense report＝費用報銷單。"
  },
  {
    id: "v093",
    level: 550,
    word: "payment",
    pos: "n.",
    zh: "付款",
    example: "Payment is due within 30 days.",
    exampleZh: "款項需在三十天內付清。",
    dailyExample: "Do you accept mobile payment?",
    dailyExampleZh: "你們接受行動支付嗎？",
    memoryHook: "pay(付) + ment → 付款",
    phrases: [
      {
        en: "make a payment",
        zh: "付款"
      },
      {
        en: "payment method",
        zh: "付款方式"
      }
    ],
    category: "hr",
    tip: "pay（付）+ ment（名詞）；due＝到期。"
  },
  {
    id: "v094",
    level: 550,
    word: "income",
    pos: "n.",
    zh: "收入",
    example: "Her monthly income is quite stable.",
    exampleZh: "她每月的收入相當穩定。",
    dailyExample: "She makes extra income by selling cakes.",
    dailyExampleZh: "她靠賣蛋糕賺額外收入。",
    memoryHook: "in(進來) + come(來) → 進來的錢＝收入",
    phrases: [
      {
        en: "monthly income",
        zh: "月收入"
      },
      {
        en: "extra income",
        zh: "額外收入"
      }
    ],
    category: "hr",
    tip: "in（進來）+ come（來）＝進來的錢。"
  },
  {
    id: "v095",
    level: 550,
    word: "profit",
    pos: "n.",
    zh: "利潤",
    example: "The company made a large profit this year.",
    exampleZh: "公司今年賺了很大的利潤。",
    dailyExample: "We made a small profit at the night market.",
    dailyExampleZh: "我們在夜市賺了一點錢。",
    memoryHook: "pro-(向前) + fit(做) → 做了之後往前多出來的＝利潤",
    phrases: [
      {
        en: "make a profit",
        zh: "賺錢"
      },
      {
        en: "net profit",
        zh: "淨利"
      }
    ],
    category: "hr",
    tip: "profit 是賺的錢，loss 是虧損。"
  },
  {
    id: "v096",
    level: 550,
    word: "reimburse",
    pos: "v.",
    zh: "核銷、補償（花費）",
    example: "The company will reimburse your travel costs.",
    exampleZh: "公司會補償你的差旅費用。",
    dailyExample: "My company will reimburse my taxi fare.",
    dailyExampleZh: "公司會幫我報計程車費。",
    memoryHook: "re-(回) + im(進) + burse(錢包) → 錢回到你的錢包＝補償、報帳",
    phrases: [
      {
        en: "reimburse expenses",
        zh: "核銷費用"
      },
      {
        en: "get reimbursed",
        zh: "拿到報帳款"
      }
    ],
    category: "hr",
    tip: "先自己墊錢，公司再還給你＝reimburse。"
  },
  {
    id: "v097",
    level: 550,
    word: "candidate",
    pos: "n.",
    zh: "應徵者、候選人",
    example: "We interviewed five candidates today.",
    exampleZh: "我們今天面試了五位應徵者。",
    dailyExample: "Which candidate will you vote for?",
    dailyExampleZh: "你會投給哪一位候選人？",
    memoryHook: "cand(白色) → 古羅馬候選人穿白袍＝候選人",
    phrases: [
      {
        en: "a strong candidate",
        zh: "有力的應徵者"
      },
      {
        en: "job candidates",
        zh: "求職者"
      }
    ],
    category: "hr",
    tip: "面試與選舉都用 candidate。"
  },
  {
    id: "v098",
    level: 550,
    word: "retire",
    pos: "v.",
    zh: "退休",
    example: "Mr. Davis will retire next year.",
    exampleZh: "戴維斯先生明年就要退休了。",
    dailyExample: "My grandpa retired at 65.",
    dailyExampleZh: "我爺爺 65 歲退休。",
    memoryHook: "re-(回) + tire(拉) → 退回去休息＝退休",
    phrases: [
      {
        en: "retire early",
        zh: "提早退休"
      },
      {
        en: "retire from",
        zh: "從…退休"
      }
    ],
    category: "hr",
    tip: "名詞是 retirement＝退休。"
  },
  {
    id: "v099",
    level: 550,
    word: "qualification",
    pos: "n.",
    zh: "資格、條件",
    example: "She has the right qualifications for the job.",
    exampleZh: "她具備這份工作所需的資格。",
    dailyExample: "What qualifications do you need to be a nurse?",
    dailyExampleZh: "當護理師需要什麼資格？",
    memoryHook: "qualify(有資格) + ation → 資格",
    phrases: [
      {
        en: "job qualifications",
        zh: "工作資格"
      },
      {
        en: "meet the qualifications",
        zh: "符合資格"
      }
    ],
    category: "hr",
    tip: "qualified（有資格的）是形容詞，詞性題常考。"
  },
  {
    id: "v100",
    level: 550,
    word: "bonus",
    pos: "n.",
    zh: "獎金",
    example: "Employees will receive a bonus in December.",
    exampleZh: "員工十二月會領到獎金。",
    dailyExample: "I'll use my bonus to travel to Japan.",
    dailyExampleZh: "我要用年終獎金去日本玩。",
    memoryHook: "bon(好的) + us → 額外的好東西＝獎金、紅利",
    phrases: [
      {
        en: "year-end bonus",
        zh: "年終獎金"
      },
      {
        en: "a bonus gift",
        zh: "額外贈品"
      }
    ],
    category: "hr",
    tip: "year-end bonus＝年終獎金。"
  },
  {
    id: "v101",
    level: 550,
    word: "reservation",
    pos: "n.",
    zh: "預訂",
    example: "I made a reservation for two people.",
    exampleZh: "我訂了兩個人的位子。",
    dailyExample: "I made a dinner reservation for four people.",
    dailyExampleZh: "我訂了四個人的晚餐。",
    memoryHook: "re-(預先) + serv(保留) + ation → 預先保留＝預訂",
    phrases: [
      {
        en: "make a reservation",
        zh: "訂位／訂房"
      },
      {
        en: "cancel a reservation",
        zh: "取消預訂"
      }
    ],
    category: "travel",
    tip: "make a reservation＝訂位或訂房。"
  },
  {
    id: "v102",
    level: 550,
    word: "flight",
    pos: "n.",
    zh: "班機",
    example: "Our flight leaves at 8:30 A.M.",
    exampleZh: "我們的班機早上八點半起飛。",
    dailyExample: "My flight to Tokyo leaves at 7 A.M.",
    dailyExampleZh: "我飛東京的班機早上七點起飛。",
    memoryHook: "fly(飛) → flight＝一趟飛行、班機",
    phrases: [
      {
        en: "book a flight",
        zh: "訂機票"
      },
      {
        en: "flight attendant",
        zh: "空服員"
      }
    ],
    category: "travel",
    tip: "flight number＝班機編號。"
  },
  {
    id: "v103",
    level: 550,
    word: "departure",
    pos: "n.",
    zh: "出發",
    example: "The departure time is 6:15 P.M.",
    exampleZh: "出發時間是下午六點十五分。",
    dailyExample: "Please arrive two hours before departure.",
    dailyExampleZh: "請在起飛前兩小時抵達。",
    memoryHook: "de-(離開) + part(分開) + ure → 分開離開＝出發",
    phrases: [
      {
        en: "departure time",
        zh: "出發時間"
      },
      {
        en: "departure gate",
        zh: "登機門"
      }
    ],
    category: "travel",
    tip: "depart（出發）的名詞，反義字是 arrival。"
  },
  {
    id: "v104",
    level: 550,
    word: "arrive",
    pos: "v.",
    zh: "抵達",
    example: "The train will arrive in ten minutes.",
    exampleZh: "火車十分鐘後抵達。",
    dailyExample: "Text me when you arrive home.",
    dailyExampleZh: "到家了傳訊息給我。",
    memoryHook: "ar-(到) + rive(河岸) → 到岸了＝抵達",
    phrases: [
      {
        en: "arrive at the airport",
        zh: "抵達機場"
      },
      {
        en: "arrive in Tokyo",
        zh: "抵達東京"
      }
    ],
    category: "travel",
    tip: "到大地方用 arrive in，到小地點用 arrive at。"
  },
  {
    id: "v105",
    level: 550,
    word: "luggage",
    pos: "n.",
    zh: "行李",
    example: "Please keep your luggage with you.",
    exampleZh: "請隨身看管您的行李。",
    dailyExample: "My luggage is too heavy to carry.",
    dailyExampleZh: "我的行李太重了，提不動。",
    memoryHook: "lug(拖) + gage → 要拖著走的東西＝行李",
    phrases: [
      {
        en: "carry-on luggage",
        zh: "隨身行李"
      },
      {
        en: "check luggage",
        zh: "託運行李"
      }
    ],
    category: "travel",
    tip: "luggage 是不可數名詞；美式也說 baggage。"
  },
  {
    id: "v106",
    level: 550,
    word: "boarding pass",
    pos: "n.",
    zh: "登機證",
    example: "Please show your boarding pass at the gate.",
    exampleZh: "請在登機門出示您的登機證。",
    dailyExample: "I have my boarding pass on my phone.",
    dailyExampleZh: "我的登機證在手機裡。",
    memoryHook: "board(上船、上機) + pass(通行證) → 上機通行證＝登機證",
    phrases: [
      {
        en: "print a boarding pass",
        zh: "列印登機證"
      },
      {
        en: "mobile boarding pass",
        zh: "手機登機證"
      }
    ],
    category: "travel",
    tip: "board＝上（飛機、船、車）。"
  },
  {
    id: "v107",
    level: 550,
    word: "passport",
    pos: "n.",
    zh: "護照",
    example: "Don't forget to bring your passport.",
    exampleZh: "別忘了帶你的護照。",
    dailyExample: "Don't forget your passport!",
    dailyExampleZh: "別忘了你的護照！",
    memoryHook: "pass(通過) + port(港口) → 通過港口的證件＝護照",
    phrases: [
      {
        en: "renew a passport",
        zh: "更新護照"
      },
      {
        en: "passport control",
        zh: "護照查驗"
      }
    ],
    category: "travel",
    tip: "pass（通過）+ port（港口）＝通過港口用的證件。"
  },
  {
    id: "v108",
    level: 550,
    word: "itinerary",
    pos: "n.",
    zh: "行程表",
    example: "I will email you the itinerary.",
    exampleZh: "我會把行程表用電子郵件寄給你。",
    dailyExample: "Can you send me our trip itinerary?",
    dailyExampleZh: "你可以把我們的旅遊行程傳給我嗎？",
    memoryHook: "iter(走) + ary → 要走的路線＝行程表",
    phrases: [
      {
        en: "travel itinerary",
        zh: "旅行行程"
      },
      {
        en: "a detailed itinerary",
        zh: "詳細行程"
      }
    ],
    category: "travel",
    tip: "旅行的詳細日程（航班、飯店）叫 itinerary。"
  },
  {
    id: "v109",
    level: 550,
    word: "destination",
    pos: "n.",
    zh: "目的地",
    example: "Our final destination is Singapore.",
    exampleZh: "我們的最終目的地是新加坡。",
    dailyExample: "Bali is my dream destination.",
    dailyExampleZh: "峇里島是我夢想的旅遊地。",
    memoryHook: "destine(注定) + ation → 注定要去的地方＝目的地",
    phrases: [
      {
        en: "travel destination",
        zh: "旅遊目的地"
      },
      {
        en: "final destination",
        zh: "最終目的地"
      }
    ],
    category: "travel",
    tip: "final destination＝最終目的地。"
  },
  {
    id: "v110",
    level: 550,
    word: "delay",
    pos: "v.",
    zh: "延誤",
    example: "The flight was delayed by two hours.",
    exampleZh: "班機延誤了兩小時。",
    dailyExample: "Sorry, my train was delayed.",
    dailyExampleZh: "抱歉，我的火車誤點了。",
    memoryHook: "de-(離開) + lay(放) → 放到後面＝延誤",
    phrases: [
      {
        en: "be delayed",
        zh: "被延誤"
      },
      {
        en: "without delay",
        zh: "立刻"
      }
    ],
    category: "travel",
    tip: "名詞也是 delay；be delayed＝被延誤。"
  },
  {
    id: "v111",
    level: 550,
    word: "check in",
    pos: "v.",
    zh: "辦理報到、登記入住",
    example: "You can check in online.",
    exampleZh: "你可以線上辦理報到。",
    dailyExample: "We can check in after 3 P.M.",
    dailyExampleZh: "我們下午三點後可以入住。",
    memoryHook: "check(檢查) + in(進去) → 檢查後進去＝報到、入住",
    phrases: [
      {
        en: "check in at the hotel",
        zh: "辦理入住"
      },
      {
        en: "check-in counter",
        zh: "報到櫃檯"
      }
    ],
    category: "travel",
    tip: "名詞寫作 check-in；反義是 check out（退房）。"
  },
  {
    id: "v112",
    level: 550,
    word: "fare",
    pos: "n.",
    zh: "票價",
    example: "The bus fare is two dollars.",
    exampleZh: "公車票價是兩美元。",
    dailyExample: "The taxi fare was cheaper than I thought.",
    dailyExampleZh: "計程車費比我想的便宜。",
    memoryHook: "聯想 far(遠) → 坐越遠付越多＝票價",
    phrases: [
      {
        en: "bus fare",
        zh: "公車票價"
      },
      {
        en: "a round-trip fare",
        zh: "來回票價"
      }
    ],
    category: "travel",
    tip: "fare 專指交通票價，一般商品價格用 price。"
  },
  {
    id: "v113",
    level: 550,
    word: "rent",
    pos: "v.",
    zh: "租",
    example: "We rented a car at the airport.",
    exampleZh: "我們在機場租了一輛車。",
    dailyExample: "My rent is due on the first of the month.",
    dailyExampleZh: "我的房租每月一號要繳。",
    memoryHook: "rent 租 → 每月要付的 rent＝房租",
    phrases: [
      {
        en: "rent a car",
        zh: "租車"
      },
      {
        en: "pay the rent",
        zh: "付房租"
      }
    ],
    category: "travel",
    tip: "名詞是 rental；rent a car＝租車。"
  },
  {
    id: "v114",
    level: 550,
    word: "platform",
    pos: "n.",
    zh: "月台",
    example: "The train leaves from Platform 3.",
    exampleZh: "火車從三號月台出發。",
    dailyExample: "Meet me on Platform 2.",
    dailyExampleZh: "在第二月台跟我會合。",
    memoryHook: "plat(平的) + form(形狀) → 平平的地方＝月台；平台",
    phrases: [
      {
        en: "Platform 3",
        zh: "第三月台"
      },
      {
        en: "online platform",
        zh: "線上平台"
      }
    ],
    category: "travel",
    tip: "車站看板上的 Platform＝月台。"
  },
  {
    id: "v115",
    level: 550,
    word: "book",
    pos: "v.",
    zh: "預訂",
    example: "I booked a hotel room online.",
    exampleZh: "我在網路上訂了一間飯店房間。",
    dailyExample: "Let's book a table at that Thai restaurant.",
    dailyExampleZh: "我們去訂那家泰式餐廳的位子吧。",
    memoryHook: "書 book → 以前要在「本子」上登記＝預訂",
    phrases: [
      {
        en: "book a table",
        zh: "訂位"
      },
      {
        en: "fully booked",
        zh: "客滿"
      }
    ],
    category: "travel",
    tip: "book 不只是「書」，訂票、訂房也用它。"
  },
  {
    id: "v116",
    level: 550,
    word: "accommodation",
    pos: "n.",
    zh: "住宿",
    example: "The price includes accommodation and meals.",
    exampleZh: "價格包含住宿和餐點。",
    dailyExample: "Our accommodation is close to the beach.",
    dailyExampleZh: "我們住的地方離海邊很近。",
    memoryHook: "accommodate(容納) + ion → 能容納你住的地方＝住宿",
    phrases: [
      {
        en: "hotel accommodation",
        zh: "飯店住宿"
      },
      {
        en: "free accommodation",
        zh: "免費住宿"
      }
    ],
    category: "travel",
    tip: "美式也常用複數 accommodations。"
  },
  {
    id: "v117",
    level: 550,
    word: "commute",
    pos: "v.",
    zh: "通勤",
    example: "I commute to work by train.",
    exampleZh: "我搭火車通勤上班。",
    dailyExample: "My commute takes 40 minutes by MRT.",
    dailyExampleZh: "我搭捷運通勤要四十分鐘。",
    memoryHook: "com-(一起) + mute(改變) → 每天在家和公司間換來換去＝通勤",
    phrases: [
      {
        en: "daily commute",
        zh: "每天通勤"
      },
      {
        en: "commute by MRT",
        zh: "搭捷運通勤"
      }
    ],
    category: "travel",
    tip: "名詞也是 commute；commuter＝通勤族。"
  },
  {
    id: "v118",
    level: 550,
    word: "traffic",
    pos: "n.",
    zh: "交通、車流",
    example: "Heavy traffic made me late.",
    exampleZh: "車流壅塞害我遲到了。",
    dailyExample: "Sorry, I'm stuck in traffic.",
    dailyExampleZh: "抱歉，我塞在路上。",
    memoryHook: "聯想 traffic light(紅綠燈) → 交通",
    phrases: [
      {
        en: "heavy traffic",
        zh: "交通壅塞"
      },
      {
        en: "stuck in traffic",
        zh: "塞在車陣中"
      }
    ],
    category: "travel",
    tip: "traffic 是不可數名詞；heavy traffic＝塞車。"
  },
  {
    id: "v119",
    level: 550,
    word: "gate",
    pos: "n.",
    zh: "登機門",
    example: "Your flight leaves from Gate 12.",
    exampleZh: "你的班機從十二號登機門出發。",
    dailyExample: "Our gate changed to B5.",
    dailyExampleZh: "我們的登機門改到 B5 了。",
    memoryHook: "gate＝大門；機場的門＝登機門",
    phrases: [
      {
        en: "boarding gate",
        zh: "登機門"
      },
      {
        en: "gate change",
        zh: "更換登機門"
      }
    ],
    category: "travel",
    tip: "機場看板的 Gate＝登機門。"
  },
  {
    id: "v120",
    level: 550,
    word: "passenger",
    pos: "n.",
    zh: "乘客",
    example: "All passengers must wear seat belts.",
    exampleZh: "所有乘客都必須繫好安全帶。",
    dailyExample: "I fell asleep in the passenger seat.",
    dailyExampleZh: "我在副駕駛座睡著了。",
    memoryHook: "pass(經過) + enger(人) → 經過的人＝乘客",
    phrases: [
      {
        en: "passenger seat",
        zh: "副駕駛座"
      },
      {
        en: "all passengers",
        zh: "所有乘客"
      }
    ],
    category: "travel",
    tip: "passenger＝搭車、搭機的人，不是開車的人。"
  },
  {
    id: "v121",
    level: 750,
    word: "negotiate",
    pos: "v.",
    zh: "協商、談判",
    example: "We need to negotiate a better price with the supplier.",
    exampleZh: "我們需要和供應商協商更好的價格。",
    dailyExample: "I negotiated a lower price at the night market.",
    dailyExampleZh: "我在夜市殺價成功了。",
    memoryHook: "neg(不) + oti(空閒) → 一直談、不得閒＝協商",
    phrases: [
      {
        en: "negotiate a contract",
        zh: "協商合約"
      },
      {
        en: "negotiate with",
        zh: "與…協商"
      }
    ],
    category: "meeting",
    tip: "名詞 negotiation；negotiate with + 人。"
  },
  {
    id: "v122",
    level: 750,
    word: "implement",
    pos: "v.",
    zh: "實施、執行",
    example: "The company will implement a new security policy.",
    exampleZh: "公司將實施新的安全政策。",
    dailyExample: "We implemented a new rule: no phones at dinner.",
    dailyExampleZh: "我們實施了新規定：吃飯不滑手機。",
    memoryHook: "im(進入) + ple(填滿) → 把計畫填進現實＝執行",
    phrases: [
      {
        en: "implement a plan",
        zh: "執行計畫"
      },
      {
        en: "implement changes",
        zh: "實施變革"
      }
    ],
    category: "office",
    tip: "名詞 implementation；常和 plan、policy、system 搭配。"
  },
  {
    id: "v123",
    level: 750,
    word: "revenue",
    pos: "n.",
    zh: "營收、總收入",
    example: "Our revenue increased by 15 percent this year.",
    exampleZh: "我們今年的營收成長了 15%。",
    dailyExample: "The café's revenue doubled after it started online orders.",
    dailyExampleZh: "咖啡店開放線上訂購後，營收翻倍了。",
    memoryHook: "re(回) + venue(來) → 回到公司的錢＝營收",
    phrases: [
      {
        en: "annual revenue",
        zh: "年營收"
      },
      {
        en: "generate revenue",
        zh: "創造營收"
      }
    ],
    category: "hr",
    tip: "revenue 是總收入；profit 是扣掉成本後的利潤。"
  },
  {
    id: "v124",
    level: 750,
    word: "comply",
    pos: "v.",
    zh: "遵守",
    example: "All employees must comply with the safety rules.",
    exampleZh: "所有員工都必須遵守安全規定。",
    dailyExample: "Please comply with the museum's no-photo rule.",
    dailyExampleZh: "請遵守博物館禁止拍照的規定。",
    memoryHook: "com(完全) + ply(填滿) → 完全照著填＝遵守",
    phrases: [
      {
        en: "comply with",
        zh: "遵守"
      },
      {
        en: "comply with regulations",
        zh: "遵守法規"
      }
    ],
    category: "office",
    tip: "一定要加 with：comply with + 規定；名詞 compliance。"
  },
  {
    id: "v125",
    level: 750,
    word: "expedite",
    pos: "v.",
    zh: "加速處理",
    example: "Can you expedite the shipment? We need it by Friday.",
    exampleZh: "可以加快出貨嗎？我們週五前需要。",
    dailyExample: "I paid extra to expedite my passport renewal.",
    dailyExampleZh: "我多付了錢加急換護照。",
    memoryHook: "ex(出) + ped(腳) → 把腳從絆住的地方拔出來＝加快",
    phrases: [
      {
        en: "expedite an order",
        zh: "加急處理訂單"
      },
      {
        en: "expedited shipping",
        zh: "快速配送"
      }
    ],
    category: "logistics",
    tip: "電商常見 expedited shipping＝加急配送。"
  },
  {
    id: "v126",
    level: 750,
    word: "accommodate",
    pos: "v.",
    zh: "容納；配合",
    example: "The hotel can accommodate up to 200 guests.",
    exampleZh: "這家飯店最多可容納 200 位賓客。",
    dailyExample: "Sorry, this apartment can't accommodate pets.",
    dailyExampleZh: "抱歉，這間公寓不能養寵物。",
    memoryHook: "ac(加強) + commod(適合) → 讓它適合＝容納、配合",
    phrases: [
      {
        en: "accommodate a request",
        zh: "配合要求"
      },
      {
        en: "accommodate guests",
        zh: "接待客人"
      }
    ],
    category: "travel",
    tip: "名詞 accommodation 是「住宿」。"
  },
  {
    id: "v127",
    level: 750,
    word: "tentative",
    pos: "adj.",
    zh: "暫定的",
    example: "The tentative date for the launch is May 20.",
    exampleZh: "產品發表的暫定日期是 5 月 20 日。",
    dailyExample: "Our tentative plan is to go hiking on Sunday.",
    dailyExampleZh: "我們初步打算週日去爬山。",
    memoryHook: "tent(試) + ative → 先試試、還沒確定＝暫定的",
    phrases: [
      {
        en: "tentative schedule",
        zh: "暫定時程"
      },
      {
        en: "tentative plan",
        zh: "初步計畫"
      }
    ],
    category: "meeting",
    tip: "公告常見 tentatively scheduled＝暫定。"
  },
  {
    id: "v128",
    level: 750,
    word: "prospective",
    pos: "adj.",
    zh: "潛在的、未來可能的",
    example: "We will meet with prospective clients next week.",
    exampleZh: "我們下週要和潛在客戶見面。",
    dailyExample: "We showed the apartment to a prospective buyer.",
    dailyExampleZh: "我們帶一位可能的買家看房子。",
    memoryHook: "pro(向前) + spect(看) → 往前看得到的＝未來可能的",
    phrases: [
      {
        en: "prospective customers",
        zh: "潛在顧客"
      },
      {
        en: "prospective employees",
        zh: "未來員工"
      }
    ],
    category: "hr",
    tip: "prospective＝potential，多益同義替換常考。"
  },
  {
    id: "v129",
    level: 750,
    word: "incentive",
    pos: "n.",
    zh: "誘因、獎勵",
    example: "The company offers incentives to top salespeople.",
    exampleZh: "公司提供獎勵給頂尖業務員。",
    dailyExample: "Free dessert is a great incentive to finish dinner!",
    dailyExampleZh: "免費甜點是吃完晚餐的最佳動力！",
    memoryHook: "in(使) + cent(唱) → 唱歌鼓勵你去做＝誘因",
    phrases: [
      {
        en: "sales incentive",
        zh: "業績獎金"
      },
      {
        en: "offer an incentive",
        zh: "提供誘因"
      }
    ],
    category: "hr",
    tip: "incentive 是吸引你去做某事的好處。"
  },
  {
    id: "v130",
    level: 750,
    word: "vendor",
    pos: "n.",
    zh: "廠商、攤販",
    example: "We compared prices from three vendors.",
    exampleZh: "我們比較了三家廠商的價格。",
    dailyExample: "That street vendor sells the best grilled corn.",
    dailyExampleZh: "那個路邊攤賣最好吃的烤玉米。",
    memoryHook: "vend(賣) + or(人) → 賣東西的人；vending machine＝販賣機",
    phrases: [
      {
        en: "a food vendor",
        zh: "食物攤販"
      },
      {
        en: "approved vendors",
        zh: "合格廠商"
      }
    ],
    category: "service",
    tip: "vendor ≈ supplier，指賣方。"
  },
  {
    id: "v131",
    level: 900,
    word: "consolidate",
    pos: "v.",
    zh: "合併、整合",
    example: "We plan to consolidate our two warehouses into one.",
    exampleZh: "我們計畫把兩個倉庫合併成一個。",
    dailyExample: "I consolidated all my photos into one album.",
    dailyExampleZh: "我把所有照片整理進同一本相簿。",
    memoryHook: "con(一起) + solid(堅固) → 合在一起變堅固＝整合",
    phrases: [
      {
        en: "consolidate shipments",
        zh: "合併貨運"
      },
      {
        en: "consolidate operations",
        zh: "整合營運"
      }
    ],
    category: "logistics",
    tip: "名詞 consolidation；常見於併購與物流。"
  },
  {
    id: "v132",
    level: 900,
    word: "discrepancy",
    pos: "n.",
    zh: "差異、不符",
    example: "There is a discrepancy between the invoice and the order.",
    exampleZh: "請款單和訂單之間有出入。",
    dailyExample: "I noticed a discrepancy in my phone bill.",
    dailyExampleZh: "我發現電話帳單有出入。",
    memoryHook: "dis(分開) + crep(發出聲響) → 兩邊聲音對不上＝不一致",
    phrases: [
      {
        en: "a discrepancy between A and B",
        zh: "A 與 B 不符"
      },
      {
        en: "resolve a discrepancy",
        zh: "解決差異"
      }
    ],
    category: "logistics",
    tip: "Part 7 對帳信件超愛考。"
  },
  {
    id: "v133",
    level: 900,
    word: "stipulate",
    pos: "v.",
    zh: "（合約）規定",
    example: "The contract stipulates that payment is due in 30 days.",
    exampleZh: "合約規定款項須在 30 天內付清。",
    dailyExample: "Our rental agreement stipulates no smoking inside.",
    dailyExampleZh: "我們的租約規定室內禁菸。",
    memoryHook: "stip(稻草) → 古人折稻草立約＝明文規定",
    phrases: [
      {
        en: "stipulate that",
        zh: "規定…"
      },
      {
        en: "as stipulated",
        zh: "依照規定"
      }
    ],
    category: "office",
    tip: "常接 that 子句；名詞 stipulation。"
  },
  {
    id: "v134",
    level: 900,
    word: "feasible",
    pos: "adj.",
    zh: "可行的",
    example: "Is it feasible to finish the project by June?",
    exampleZh: "六月前完成這個專案可行嗎？",
    dailyExample: "Is it feasible to visit three cities in two days?",
    dailyExampleZh: "兩天去三個城市可行嗎？",
    memoryHook: "feas(做) + ible(可以) → 做得到的＝可行的",
    phrases: [
      {
        en: "a feasible plan",
        zh: "可行的計畫"
      },
      {
        en: "feasibility study",
        zh: "可行性研究"
      }
    ],
    category: "meeting",
    tip: "feasible ≈ possible / practical。"
  },
  {
    id: "v135",
    level: 900,
    word: "unanimous",
    pos: "adj.",
    zh: "一致同意的",
    example: "The board made a unanimous decision.",
    exampleZh: "董事會做出了一致的決議。",
    dailyExample: "The vote for pizza night was unanimous!",
    dailyExampleZh: "全家一致投票要吃披薩之夜！",
    memoryHook: "un(一) + anim(心) → 一條心＝全體一致",
    phrases: [
      {
        en: "unanimous approval",
        zh: "一致通過"
      },
      {
        en: "unanimously agreed",
        zh: "全體同意"
      }
    ],
    category: "meeting",
    tip: "副詞 unanimously 常見：was unanimously approved。"
  },
  {
    id: "v136",
    level: 900,
    word: "reconcile",
    pos: "v.",
    zh: "核對（帳目）；和解",
    example: "Please reconcile the bank statement with our records.",
    exampleZh: "請把銀行對帳單和我們的紀錄核對一致。",
    dailyExample: "The two friends finally reconciled after a long talk.",
    dailyExampleZh: "兩個朋友長談後終於和好了。",
    memoryHook: "re(再) + concile(聚集) → 再聚在一起＝和解、核對",
    phrases: [
      {
        en: "reconcile accounts",
        zh: "對帳"
      },
      {
        en: "reconcile differences",
        zh: "調解分歧"
      }
    ],
    category: "hr",
    tip: "財務上是「對帳」；人際上是「和解」。"
  },
  {
    id: "v137",
    level: 900,
    word: "contingency",
    pos: "n.",
    zh: "意外狀況、應變",
    example: "We need a contingency plan in case the supplier is late.",
    exampleZh: "我們需要應變計畫，以防供應商延誤。",
    dailyExample: "Always keep some cash as a contingency fund when traveling.",
    dailyExampleZh: "旅行時一定要留點現金備用。",
    memoryHook: "con(一起) + ting(碰觸) → 可能碰上的事＝意外狀況",
    phrases: [
      {
        en: "contingency plan",
        zh: "應變計畫"
      },
      {
        en: "contingency fund",
        zh: "預備金"
      }
    ],
    category: "office",
    tip: "contingency plan＝Plan B。"
  },
  {
    id: "v138",
    level: 900,
    word: "reputable",
    pos: "adj.",
    zh: "有信譽的",
    example: "We only work with reputable suppliers.",
    exampleZh: "我們只和信譽良好的供應商合作。",
    dailyExample: "Buy your phone from a reputable store.",
    dailyExampleZh: "要在有信譽的店買手機。",
    memoryHook: "re + put(想) + able → 大家都覺得好的＝有好名聲",
    phrases: [
      {
        en: "a reputable company",
        zh: "有信譽的公司"
      },
      {
        en: "a reputable source",
        zh: "可靠來源"
      }
    ],
    category: "service",
    tip: "名詞 reputation＝名聲。"
  },
  {
    id: "v139",
    level: 900,
    word: "amenities",
    pos: "n.",
    zh: "便利設施",
    example: "The hotel's amenities include a pool and a gym.",
    exampleZh: "飯店的設施包括泳池和健身房。",
    dailyExample: "Our apartment has great amenities, like a rooftop garden.",
    dailyExampleZh: "我們公寓的設施很棒，像是屋頂花園。",
    memoryHook: "amen(令人愉快) → 讓你住得舒服的東西＝設施",
    phrases: [
      {
        en: "hotel amenities",
        zh: "飯店設施"
      },
      {
        en: "modern amenities",
        zh: "現代化設施"
      }
    ],
    category: "travel",
    tip: "通常用複數 amenities。"
  },
  {
    id: "v140",
    level: 900,
    word: "jeopardize",
    pos: "v.",
    zh: "危及、危害",
    example: "A late shipment could jeopardize our relationship with the client.",
    exampleZh: "延遲出貨可能危及我們與客戶的關係。",
    dailyExample: "Staying up late will jeopardize your health.",
    dailyExampleZh: "熬夜會危害你的健康。",
    memoryHook: "jeopardy(危險) + ize(使) → 使陷入危險",
    phrases: [
      {
        en: "jeopardize safety",
        zh: "危及安全"
      },
      {
        en: "jeopardize a deal",
        zh: "危及交易"
      }
    ],
    category: "service",
    tip: "名詞 jeopardy＝危險。"
  }
];
