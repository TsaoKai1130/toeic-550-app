import type { Level } from './levels';

// 必背高頻片語：550 基礎 30 個（多益 + 日常生活都常用），另有 750／900 進階片語
// 想新增片語：複製一筆，id 不可重複（例如 ph37）。

export interface Phrase {
  id: string;
  level: Level;
  phrase: string;
  zh: string;
  /** 好記規律 */
  memoryTip: string;
  toeicExample: string;
  toeicExampleZh: string;
  dailyExample: string;
  dailyExampleZh: string;
}

export const PHRASES: Phrase[] = [
  {
    id: "ph01",
    level: 550,
    phrase: "in charge of",
    zh: "負責…",
    memoryTip: "in（在裡面）+ charge（責任）→ 待在責任裡面＝負責",
    toeicExample: "Ms. Park is in charge of the new project.",
    toeicExampleZh: "朴小姐負責新專案。",
    dailyExample: "Who's in charge of the snacks for the party?",
    dailyExampleZh: "誰負責派對的零食？"
  },
  {
    id: "ph02",
    level: 550,
    phrase: "on schedule",
    zh: "準時、按進度",
    memoryTip: "on（在…上）+ schedule（時間表）→ 走在時間表上＝準時；反義 behind schedule",
    toeicExample: "The construction is on schedule.",
    toeicExampleZh: "工程進度正常。",
    dailyExample: "Is the train on schedule today?",
    dailyExampleZh: "今天火車準點嗎？"
  },
  {
    id: "ph03",
    level: 550,
    phrase: "make sure",
    zh: "確定、務必",
    memoryTip: "make（使）+ sure（確定的）→ 讓它變確定＝務必",
    toeicExample: "Please make sure the door is locked.",
    toeicExampleZh: "請確定門有鎖好。",
    dailyExample: "Make sure you bring an umbrella.",
    dailyExampleZh: "記得一定要帶傘。"
  },
  {
    id: "ph04",
    level: 550,
    phrase: "look forward to",
    zh: "期待（to 後接名詞或 V-ing）",
    memoryTip: "look（看）+ forward（向前）→ 往前看著未來＝期待；to 是介系詞，後面接 V-ing",
    toeicExample: "We look forward to working with you.",
    toeicExampleZh: "我們期待與您合作。",
    dailyExample: "I'm looking forward to the weekend!",
    dailyExampleZh: "我好期待週末！"
  },
  {
    id: "ph05",
    level: 550,
    phrase: "in advance",
    zh: "事先、提前",
    memoryTip: "advance＝前進 → 在前面就先做好＝提前",
    toeicExample: "Please book your tickets in advance.",
    toeicExampleZh: "請提前訂票。",
    dailyExample: "Thanks in advance for your help!",
    dailyExampleZh: "先謝謝你的幫忙！"
  },
  {
    id: "ph06",
    level: 550,
    phrase: "as soon as possible",
    zh: "盡快（ASAP）",
    memoryTip: "as soon as（一…就）+ possible（可能）→ 一有可能就做＝盡快",
    toeicExample: "Please reply as soon as possible.",
    toeicExampleZh: "請盡快回覆。",
    dailyExample: "Call me back as soon as possible.",
    dailyExampleZh: "盡快回我電話。"
  },
  {
    id: "ph07",
    level: 550,
    phrase: "run out of",
    zh: "用完、耗盡",
    memoryTip: "run（跑）+ out of（離開）→ 東西跑光了＝用完",
    toeicExample: "The printer has run out of paper.",
    toeicExampleZh: "印表機的紙用完了。",
    dailyExample: "We ran out of milk again.",
    dailyExampleZh: "我們的牛奶又喝完了。"
  },
  {
    id: "ph08",
    level: 550,
    phrase: "pick up",
    zh: "接（人）、拿取、取貨",
    memoryTip: "pick（挑）+ up（起來）→ 把人或東西拿起來＝接、取",
    toeicExample: "I will pick up the samples tomorrow.",
    toeicExampleZh: "我明天會去取樣品。",
    dailyExample: "Can you pick me up at the station?",
    dailyExampleZh: "你可以來車站接我嗎？"
  },
  {
    id: "ph09",
    level: 550,
    phrase: "figure out",
    zh: "想出、弄懂",
    memoryTip: "figure（數字、算）+ out（出來）→ 算出來＝想通",
    toeicExample: "We need to figure out why sales dropped.",
    toeicExampleZh: "我們需要找出業績下滑的原因。",
    dailyExample: "I can't figure out how to use this app.",
    dailyExampleZh: "我搞不懂這個 App 怎麼用。"
  },
  {
    id: "ph10",
    level: 550,
    phrase: "take care of",
    zh: "照顧、處理",
    memoryTip: "take（拿）+ care（關心）→ 拿出關心＝照顧、處理",
    toeicExample: "Mr. Lin will take care of the invoices.",
    toeicExampleZh: "林先生會處理請款單。",
    dailyExample: "Can you take care of my dog this weekend?",
    dailyExampleZh: "這週末你可以幫我照顧狗嗎？"
  },
  {
    id: "ph11",
    level: 550,
    phrase: "at least",
    zh: "至少",
    memoryTip: "least＝最少 → at least＝最少也要＝至少",
    toeicExample: "The trip will take at least three hours.",
    toeicExampleZh: "這趟路至少要三小時。",
    dailyExample: "Drink at least eight glasses of water a day.",
    dailyExampleZh: "一天至少喝八杯水。"
  },
  {
    id: "ph12",
    level: 550,
    phrase: "instead of",
    zh: "代替、而不是",
    memoryTip: "in（在）+ stead（位置）→ 站在別人的位置＝代替",
    toeicExample: "Let's meet online instead of in the office.",
    toeicExampleZh: "我們改線上開會，不要在辦公室。",
    dailyExample: "I'll have tea instead of coffee.",
    dailyExampleZh: "我要喝茶，不喝咖啡。"
  },
  {
    id: "ph13",
    level: 550,
    phrase: "depend on",
    zh: "依靠、取決於",
    memoryTip: "de-（往下）+ pend（掛）→ 掛在…上面＝依靠",
    toeicExample: "The price depends on the quantity.",
    toeicExampleZh: "價格取決於數量。",
    dailyExample: "It depends on the weather.",
    dailyExampleZh: "要看天氣。"
  },
  {
    id: "ph14",
    level: 550,
    phrase: "be supposed to",
    zh: "應該、照理要",
    memoryTip: "suppose＝認為 → 大家認為你該做＝應該",
    toeicExample: "You are supposed to wear an ID badge.",
    toeicExampleZh: "你應該要配戴識別證。",
    dailyExample: "We were supposed to meet at six.",
    dailyExampleZh: "我們本來約六點見面。"
  },
  {
    id: "ph15",
    level: 550,
    phrase: "fill out",
    zh: "填寫（表格）",
    memoryTip: "fill（填）+ out（完整）→ 把空格全部填好",
    toeicExample: "Please fill out this application form.",
    toeicExampleZh: "請填寫這份申請表。",
    dailyExample: "I filled out the form at the clinic.",
    dailyExampleZh: "我在診所填了表。"
  },
  {
    id: "ph16",
    level: 550,
    phrase: "set up",
    zh: "設立、安排、架設",
    memoryTip: "set（放）+ up（起來）→ 把東西立起來＝設置",
    toeicExample: "Let's set up a meeting with the client.",
    toeicExampleZh: "我們來和客戶安排一場會議。",
    dailyExample: "Can you help me set up my new TV?",
    dailyExampleZh: "你可以幫我裝新電視嗎？"
  },
  {
    id: "ph17",
    level: 550,
    phrase: "turn down",
    zh: "拒絕；調小聲",
    memoryTip: "turn（轉）+ down（下）→ 往下轉＝調小；把邀請轉下去＝拒絕",
    toeicExample: "She turned down the job offer.",
    toeicExampleZh: "她拒絕了那份工作。",
    dailyExample: "Please turn down the music.",
    dailyExampleZh: "請把音樂關小聲一點。"
  },
  {
    id: "ph18",
    level: 550,
    phrase: "call off",
    zh: "取消",
    memoryTip: "call（喊）+ off（停止）→ 喊停＝取消",
    toeicExample: "The outdoor event was called off.",
    toeicExampleZh: "戶外活動取消了。",
    dailyExample: "They called off the picnic because of rain.",
    dailyExampleZh: "因為下雨，他們取消了野餐。"
  },
  {
    id: "ph19",
    level: 550,
    phrase: "put off",
    zh: "延後",
    memoryTip: "put（放）+ off（離開）→ 先放一邊＝延後",
    toeicExample: "Let's put off the meeting until Friday.",
    toeicExampleZh: "會議延到週五吧。",
    dailyExample: "Stop putting off your homework!",
    dailyExampleZh: "別再拖作業了！"
  },
  {
    id: "ph20",
    level: 550,
    phrase: "get in touch with",
    zh: "與…聯絡",
    memoryTip: "get（得到）+ in touch（接觸）→ 碰得到對方＝聯絡",
    toeicExample: "Please get in touch with our sales team.",
    toeicExampleZh: "請與我們的業務團隊聯絡。",
    dailyExample: "I'll get in touch with you next week.",
    dailyExampleZh: "我下週再跟你聯絡。"
  },
  {
    id: "ph21",
    level: 550,
    phrase: "be responsible for",
    zh: "負責…",
    memoryTip: "responsible＝負責任的；for 後面接負責的事",
    toeicExample: "Mr. Kim is responsible for training new staff.",
    toeicExampleZh: "金先生負責訓練新員工。",
    dailyExample: "Who is responsible for washing the dishes?",
    dailyExampleZh: "誰負責洗碗？"
  },
  {
    id: "ph22",
    level: 550,
    phrase: "be interested in",
    zh: "對…有興趣",
    memoryTip: "interest（興趣）+ in（在裡面）→ 心在裡面＝有興趣",
    toeicExample: "We are interested in your new product.",
    toeicExampleZh: "我們對你們的新產品有興趣。",
    dailyExample: "I'm interested in learning to cook.",
    dailyExampleZh: "我對學做菜有興趣。"
  },
  {
    id: "ph23",
    level: 550,
    phrase: "due to",
    zh: "由於、因為（後接名詞）",
    memoryTip: "due＝應得的、因為 → due to + 名詞＝because of",
    toeicExample: "The flight was delayed due to bad weather.",
    toeicExampleZh: "班機因天候不佳而延誤。",
    dailyExample: "The store is closed due to the holiday.",
    dailyExampleZh: "這家店因為放假沒開。"
  },
  {
    id: "ph24",
    level: 550,
    phrase: "according to",
    zh: "根據",
    memoryTip: "accord（一致）→ 和…一致＝根據",
    toeicExample: "According to the report, sales went up.",
    toeicExampleZh: "根據報告，業績成長了。",
    dailyExample: "According to the weather app, it will rain.",
    dailyExampleZh: "根據天氣 App，等一下會下雨。"
  },
  {
    id: "ph25",
    level: 550,
    phrase: "a variety of",
    zh: "各式各樣的",
    memoryTip: "variety（多樣性）→ a variety of＝很多種類的",
    toeicExample: "We offer a variety of services.",
    toeicExampleZh: "我們提供各式各樣的服務。",
    dailyExample: "This night market has a variety of snacks.",
    dailyExampleZh: "這個夜市有各式各樣的小吃。"
  },
  {
    id: "ph26",
    level: 550,
    phrase: "take part in",
    zh: "參加",
    memoryTip: "take（拿）+ part（一部分）→ 拿一部分＝參與",
    toeicExample: "All staff should take part in the training.",
    toeicExampleZh: "所有員工都應參加訓練。",
    dailyExample: "I want to take part in the marathon.",
    dailyExampleZh: "我想參加馬拉松。"
  },
  {
    id: "ph27",
    level: 550,
    phrase: "be able to",
    zh: "能夠",
    memoryTip: "able＝能夠的 → be able to + 原形動詞＝can",
    toeicExample: "We will be able to ship your order today.",
    toeicExampleZh: "我們今天就能出貨。",
    dailyExample: "I wasn't able to sleep last night.",
    dailyExampleZh: "我昨晚睡不著。"
  },
  {
    id: "ph28",
    level: 550,
    phrase: "in person",
    zh: "親自、面對面",
    memoryTip: "in（在）+ person（人）→ 本人在場＝親自",
    toeicExample: "Please submit the form in person.",
    toeicExampleZh: "請親自繳交表格。",
    dailyExample: "It's nice to meet you in person!",
    dailyExampleZh: "很高興見到你本人！"
  },
  {
    id: "ph29",
    level: 550,
    phrase: "on time",
    zh: "準時",
    memoryTip: "on（在…上）+ time（時間）→ 剛好踩在時間上＝準時；in time＝及時",
    toeicExample: "Please arrive on time for the interview.",
    toeicExampleZh: "面試請準時抵達。",
    dailyExample: "The bus came on time today.",
    dailyExampleZh: "今天公車準時來了。"
  },
  {
    id: "ph30",
    level: 550,
    phrase: "look for",
    zh: "尋找",
    memoryTip: "look（看）+ for（為了）→ 為了某物到處看＝找",
    toeicExample: "We are looking for a new accountant.",
    toeicExampleZh: "我們正在找新的會計。",
    dailyExample: "I'm looking for my keys.",
    dailyExampleZh: "我在找我的鑰匙。"
  },
  {
    id: "ph31",
    level: 750,
    phrase: "on behalf of",
    zh: "代表…",
    memoryTip: "behalf＝那一邊 → 站在某人那邊說話＝代表",
    toeicExample: "I'm writing on behalf of our CEO.",
    toeicExampleZh: "我代表我們執行長寫這封信。",
    dailyExample: "Thank you on behalf of my whole family.",
    dailyExampleZh: "我代表全家謝謝你。"
  },
  {
    id: "ph32",
    level: 750,
    phrase: "be eligible for",
    zh: "有資格獲得…",
    memoryTip: "eligible＝可被選上的 → 有資格",
    toeicExample: "Full-time staff are eligible for paid leave.",
    toeicExampleZh: "全職員工有資格享有有薪假。",
    dailyExample: "Kids under six are eligible for free entry.",
    dailyExampleZh: "六歲以下兒童可免費入場。"
  },
  {
    id: "ph33",
    level: 750,
    phrase: "in the meantime",
    zh: "在此同時、這段期間",
    memoryTip: "mean（中間）+ time → 中間這段時間",
    toeicExample: "Your order is being processed. In the meantime, please check our FAQ.",
    toeicExampleZh: "您的訂單處理中，這段期間請參考常見問題。",
    dailyExample: "Dinner is almost ready. In the meantime, wash your hands.",
    dailyExampleZh: "晚餐快好了，這段時間先去洗手。"
  },
  {
    id: "ph34",
    level: 900,
    phrase: "in accordance with",
    zh: "依照、遵照",
    memoryTip: "accord（一致）→ 和…一致＝依照（比 according to 更正式）",
    toeicExample: "Refunds are issued in accordance with our policy.",
    toeicExampleZh: "退款依照我們的政策辦理。",
    dailyExample: "We planted the trees in accordance with the city rules.",
    dailyExampleZh: "我們依照市府規定種樹。"
  },
  {
    id: "ph35",
    level: 900,
    phrase: "at your earliest convenience",
    zh: "在您方便時盡早",
    memoryTip: "earliest（最早）+ convenience（方便）→ 客氣版的 ASAP",
    toeicExample: "Please reply at your earliest convenience.",
    toeicExampleZh: "請在您方便時盡早回覆。",
    dailyExample: "Call me back at your earliest convenience.",
    dailyExampleZh: "你方便時盡早回電給我。"
  },
  {
    id: "ph36",
    level: 900,
    phrase: "take into account",
    zh: "考慮到、納入考量",
    memoryTip: "take（拿）+ into account（帳裡）→ 把它算進帳裡",
    toeicExample: "We will take your feedback into account.",
    toeicExampleZh: "我們會把您的意見納入考量。",
    dailyExample: "Take the traffic into account when you leave.",
    dailyExampleZh: "出門時要把塞車時間算進去。"
  }
];
