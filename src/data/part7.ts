import type { Level } from './levels';

// Part 7 短篇閱讀：550 基礎 6 篇共 15 題（簡訊、Email、公告、出貨通知），另有 750／900 進階文章
// 想新增短文：複製一整筆 passage；每題 id 不可重複，answer 只能是 'A' | 'B' | 'C' | 'D'。

import type { Letter4 } from './part5';

export interface Part7Question {
  id: string;
  question: string;
  questionZh: string;
  options: Record<Letter4, string>;
  answer: Letter4;
  explanation: string;
  /** 「關鍵字在哪裡找」的小技巧 */
  tip: string;
}

export interface Part7Passage {
  id: string;
  level: Level;
  /** 文章類型：簡訊／Email／公告／出貨通知／備忘錄 */
  kind: string;
  title: string;
  text: string;
  /** 全文繁體中文翻譯 */
  zh: string;
  questions: Part7Question[];
  /** 版面：chain 簡訊串／table 表格／double 雙篇；沒有就是一般文章 */
  format?: 'chain' | 'table' | 'double';
  /** 結構化內容（簡訊泡泡、表格、雙篇） */
  docs?: Part7Doc[];
}

export interface ChatMsg {
  time: string;
  who: string;
  text: string;
}
export interface TableData {
  head: string[];
  rows: string[][];
  /** 表格下方的小字備註 */
  note?: string;
}
export interface Part7Doc {
  /** 例如「文章一」 */
  label?: string;
  kind: string;
  title?: string;
  /** 表格或簡訊前後的一般文字 */
  text?: string;
  messages?: ChatMsg[];
  table?: TableData;
  /** 表格後面的文字 */
  after?: string;
}

const BASE: Part7Passage[] = [
  {
    id: "p7-1",
    level: 550,
    kind: "簡訊",
    title: "Tom 遲到了",
    text: "Tom Lee (9:05 A.M.): Hi Anna, I'm running late. My bus broke down. I'll be at the office around 10:00.\n\nAnna Wu (9:07 A.M.): No problem. The client meeting is at 11:00, so you have time.\n\nTom Lee (9:08 A.M.): Great. Could you print the sales report for me?\n\nAnna Wu (9:10 A.M.): Sure. I'll put it on your desk.",
    zh: "Tom Lee（上午 9:05）：嗨 Anna，我會晚到。我搭的公車拋錨了。我大約十點會到辦公室。\n\nAnna Wu（上午 9:07）：沒問題。客戶會議是十一點，所以你還有時間。\n\nTom Lee（上午 9:08）：太好了。可以幫我把業績報告印出來嗎？\n\nAnna Wu（上午 9:10）：沒問題。我會放在你桌上。",
    questions: [
      {
        id: "p7-1-q1",
        question: "Why is Tom late?",
        questionZh: "湯姆為什麼會遲到？",
        options: {
          A: "His bus broke down.",
          B: "He had a client meeting.",
          C: "He forgot the sales report.",
          D: "He is at the dentist."
        },
        answer: "A",
        explanation: "Tom 在第一則訊息說 My bus broke down（公車拋錨了），這就是遲到的原因。",
        tip: "Why 題先找原因句；通常就在第一則訊息：running late → broke down。"
      },
      {
        id: "p7-1-q2",
        question: "When is the client meeting?",
        questionZh: "客戶會議是什麼時候？",
        options: {
          A: "At 9:10.",
          B: "At 9:05.",
          C: "At 11:00.",
          D: "At 10:00."
        },
        answer: "C",
        explanation: "Anna 說 The client meeting is at 11:00。陷阱：10:00 是 Tom 到辦公室的時間，不是會議時間。",
        tip: "When 題找時間數字；這篇有好幾個時間，要看清楚是「誰的什麼事」。Anna 的第一句就有答案。"
      },
      {
        id: "p7-1-q3",
        question: "What will Anna do for Tom?",
        questionZh: "安娜會幫湯姆做什麼？",
        options: {
          A: "Reschedule the meeting.",
          B: "Print a report.",
          C: "Call the client.",
          D: "Drive him to work."
        },
        answer: "B",
        explanation: "Tom 請 Anna 印業績報告（print the sales report），Anna 回答 Sure（沒問題）並說會放在他桌上。",
        tip: "找 Could you… ? 這種請求句，下一句的回覆就是答案；看 print、sales report。"
      }
    ]
  },
  {
    id: "p7-2",
    level: 550,
    kind: "Email",
    title: "面試通知信",
    text: "To: Ms. Huang\nFrom: Kevin Brown, Human Resources\nSubject: Interview Schedule\n\nDear Ms. Huang,\n\nThank you for applying for the sales assistant position. We would like to invite you for an interview on Wednesday, June 12, at 2:00 P.M. Please come to Room 305 on the third floor of our main office at 25 Park Road. Please bring your resume and a photo ID.\n\nIf you cannot come at this time, please reply to this email by June 10.\n\nSincerely,\nKevin Brown\nHuman Resources",
    zh: "收件人：黃小姐\n寄件人：Kevin Brown，人力資源部\n主旨：面試時間\n\n親愛的黃小姐：\n\n感謝您應徵業務助理一職。我們想邀請您於六月十二日（週三）下午兩點來面試。請到我們總公司（公園路 25 號）三樓的 305 室。請攜帶您的履歷和一份附照片的身分證件。\n\n如果您無法在這個時間前來，請在六月十日前回覆這封電子郵件。\n\n謹上\nKevin Brown\n人力資源部",
    questions: [
      {
        id: "p7-2-q1",
        question: "What is the purpose of the email?",
        questionZh: "這封電子郵件的目的是什麼？",
        options: {
          A: "To offer Ms. Huang a job.",
          B: "To invite Ms. Huang to an interview.",
          C: "To ask Ms. Huang for her resume.",
          D: "To change a meeting time."
        },
        answer: "B",
        explanation: "信裡寫 We would like to invite you for an interview（我們想邀請您來面試），所以目的是邀請面試。",
        tip: "目的題看第一段第一、二句；invite you for an interview 就是答案。"
      },
      {
        id: "p7-2-q2",
        question: "What should Ms. Huang bring?",
        questionZh: "黃小姐應該帶什麼？",
        options: {
          A: "Her passport and a ticket.",
          B: "Samples of her work.",
          C: "Her resume and a photo ID.",
          D: "A letter from her supervisor."
        },
        answer: "C",
        explanation: "第一段最後一句：Please bring your resume and a photo ID（請帶履歷和附照片的證件）。",
        tip: "bring 就是題目的關鍵字，回文章找 bring。"
      },
      {
        id: "p7-2-q3",
        question: "What should Ms. Huang do if she cannot come?",
        questionZh: "如果黃小姐無法前往，她該怎麼做？",
        options: {
          A: "Reply to the email by June 10.",
          B: "Visit Room 305 on June 10.",
          C: "Call the main office on June 12.",
          D: "Send a new resume."
        },
        answer: "A",
        explanation: "第二段：If you cannot come… please reply to this email by June 10（無法前來請在 6/10 前回信）。",
        tip: "If you cannot come 就是題目的條件句，找到這句，後面就是要做的事。"
      }
    ]
  },
  {
    id: "p7-3",
    level: 550,
    kind: "公告",
    title: "停車場關閉公告",
    text: "NOTICE: Parking Lot Closed\n\nThe company parking lot will be closed from Monday, March 4, to Wednesday, March 6, for repairs. During this time, employees may park at the Central Mall parking lot across the street. Please show your employee card at the entrance to get a free parking ticket.\n\nThe company lot will open again on Thursday, March 7. We are sorry for any trouble.\n\nFacilities Department",
    zh: "公告：停車場關閉\n\n公司停車場因維修，將自 3 月 4 日（週一）至 3 月 6 日（週三）關閉。這段期間，員工可以把車停在對面的中央購物中心停車場。請在入口處出示您的員工證，以領取免費停車券。\n\n公司停車場將於 3 月 7 日（週四）重新開放。造成不便，敬請見諒。\n\n總務部",
    questions: [
      {
        id: "p7-3-q1",
        question: "Why will the parking lot be closed?",
        questionZh: "停車場為什麼要關閉？",
        options: {
          A: "For repairs.",
          B: "For a holiday.",
          C: "For a company party.",
          D: "For a big sale."
        },
        answer: "A",
        explanation: "第一句就寫 will be closed … for repairs（因維修而關閉）。",
        tip: "Why 題找 for / because；公告的第一段通常就有答案。"
      },
      {
        id: "p7-3-q2",
        question: "What must employees show at the Central Mall lot?",
        questionZh: "員工在中央購物中心停車場必須出示什麼？",
        options: {
          A: "A parking ticket from the company.",
          B: "Their passport.",
          C: "Their employee card.",
          D: "A receipt."
        },
        answer: "C",
        explanation: "Please show your employee card at the entrance（在入口出示員工證）。陷阱：parking ticket 是出示員工證之後才「領到」的東西。",
        tip: "題目問 show，就回文章找 show；後面接的是 employee card。"
      },
      {
        id: "p7-3-q3",
        question: "When will the company lot open again?",
        questionZh: "公司停車場何時重新開放？",
        options: {
          A: "Wednesday, March 6.",
          B: "Friday, March 8.",
          C: "Monday, March 4.",
          D: "Thursday, March 7."
        },
        answer: "D",
        explanation: "最後一段：will open again on Thursday, March 7。陷阱：3 月 6 日是最後一個關閉日。",
        tip: "open again（再次開放）是關鍵字，在最後一段。"
      }
    ]
  },
  {
    id: "p7-4",
    level: 550,
    kind: "出貨通知",
    title: "Bright Office 出貨通知",
    text: "Bright Office - Shipping Confirmation\n\nYour order has shipped!\n\nOrder No.: 58214\nItems: 2 desk lamps, 1 office chair\nShipped on: December 3\nEstimated delivery: December 6\nCarrier: Fast Express\nTracking number: FX90812\n\nNote: The office chair is shipped in a separate box and may arrive one day later.\nTo track your order, visit www.brightoffice.com/track.\n\nThank you for shopping with Bright Office.",
    zh: "Bright Office－出貨確認\n\n您的訂單已出貨！\n\n訂單編號：58214\n商品：檯燈 2 盞、辦公椅 1 張\n出貨日期：12 月 3 日\n預計送達：12 月 6 日\n物流公司：Fast Express\n追蹤編號：FX90812\n\n備註：辦公椅會用另一個箱子寄送，可能會晚一天到。\n如要追蹤訂單，請上 www.brightoffice.com/track。\n\n感謝您在 Bright Office 購物。",
    questions: [
      {
        id: "p7-4-q1",
        question: "What is the purpose of this notice?",
        questionZh: "這份通知的目的是什麼？",
        options: {
          A: "To tell a customer that an order has been sent.",
          B: "To offer a customer a discount.",
          C: "To ask a customer for payment.",
          D: "To cancel an order."
        },
        answer: "A",
        explanation: "標題 Shipping Confirmation 和第一句 Your order has shipped! 都說明訂單已出貨。",
        tip: "目的題看標題和第一行：shipped＝已出貨。"
      },
      {
        id: "p7-4-q2",
        question: "When will the office chair most likely arrive?",
        questionZh: "辦公椅最可能在何時送到？",
        options: {
          A: "December 6.",
          B: "December 7.",
          C: "December 5.",
          D: "December 3."
        },
        answer: "B",
        explanation: "預計送達是 12/6，但備註說椅子另外寄送，可能晚一天，所以是 12/7。",
        tip: "看到 Note（備註）別跳過，答案常藏在這裡：chair → one day later。"
      }
    ]
  },
  {
    id: "p7-5",
    level: 550,
    kind: "Email",
    title: "咖啡機退換貨信",
    text: "To: Customer Service\nFrom: Linda Chao\nSubject: Broken coffee machine\n\nDear Customer Service,\n\nI bought a coffee machine from your online store on April 2. When it arrived on April 5, the water tank was cracked. I have attached a photo and my receipt.\n\nI would like to exchange it for a new one. If a new one is not available, I would like a full refund. Please reply as soon as possible.\n\nThank you.\nLinda Chao",
    zh: "收件人：客服部\n寄件人：Linda Chao\n主旨：咖啡機損壞\n\n客服您好：\n\n我於 4 月 2 日在你們的網路商店購買了一台咖啡機。4 月 5 日收到時，水箱已經裂開了。我已附上一張照片和我的收據。\n\n我希望能換一台新的。如果沒有新品，我希望能全額退款。請盡快回覆。\n\n謝謝。\nLinda Chao",
    questions: [
      {
        id: "p7-5-q1",
        question: "What is Linda's problem?",
        questionZh: "Linda 遇到什麼問題？",
        options: {
          A: "She was charged twice.",
          B: "She received the wrong color.",
          C: "The machine arrived late.",
          D: "The water tank was cracked."
        },
        answer: "D",
        explanation: "第一段：the water tank was cracked（水箱裂開了）。",
        tip: "問題題（problem）找 cracked、broken、damaged 這類負面字。"
      },
      {
        id: "p7-5-q2",
        question: "What did Linda attach to her email?",
        questionZh: "Linda 在信中附上了什麼？",
        options: {
          A: "A warranty card.",
          B: "A shipping label.",
          C: "A photo and a receipt.",
          D: "A new order form."
        },
        answer: "C",
        explanation: "I have attached a photo and my receipt（我附上了照片和收據）。",
        tip: "看到 attach（附上），答案就在這個字的後面。"
      }
    ]
  },
  {
    id: "p7-6",
    level: 550,
    kind: "公告",
    title: "新電子郵件系統訓練通知",
    text: "To: All Staff\nFrom: Information Technology Department\nSubject: New Email System\n\nOur new email system will start next Monday, September 9. All employees must attend one training session before that date.\n\nSession 1: Tuesday, September 3, 10:00 A.M.\nSession 2: Thursday, September 5, 3:00 P.M.\n\nBoth sessions will be held in Conference Room B and will last one hour. Please sign up with Ms. Rivera by Friday, August 30.",
    zh: "收件人：全體員工\n寄件人：資訊部\n主旨：新電子郵件系統\n\n我們的新電子郵件系統將於下週一，9 月 9 日啟用。所有員工必須在該日期之前參加一場訓練課程。\n\n第一場：9 月 3 日（週二）上午 10:00\n第二場：9 月 5 日（週四）下午 3:00\n\n兩場課程都在 B 會議室舉行，為時一小時。請在 8 月 30 日（週五）前向 Rivera 小姐報名。",
    questions: [
      {
        id: "p7-6-q1",
        question: "What will happen on September 9?",
        questionZh: "9 月 9 日會發生什麼事？",
        options: {
          A: "Ms. Rivera will leave the company.",
          B: "Conference Room B will close.",
          C: "The new email system will start.",
          D: "A training session will be held."
        },
        answer: "C",
        explanation: "第一句：Our new email system will start next Monday, September 9。陷阱：訓練課程是 9/3 和 9/5，不是 9/9。",
        tip: "題目有日期，就回文章找 September 9；它就在第一句。"
      },
      {
        id: "p7-6-q2",
        question: "How long is each training session?",
        questionZh: "每場訓練課程多久？",
        options: {
          A: "Thirty minutes.",
          B: "One hour.",
          C: "Two hours.",
          D: "All day."
        },
        answer: "B",
        explanation: "最後一段：will last one hour（為時一小時）。",
        tip: "How long 找 last / for 後面的時間長度。"
      }
    ]
  },
  {
    id: "p7-7",
    level: 750,
    kind: "備忘錄",
    title: "三樓整修通知",
    text: "MEMO\nTo: All Staff\nFrom: Facilities Manager\nRe: Third-floor renovation\n\nRenovation of the third floor will begin on Monday, October 7, and is expected to take two weeks. During this period, the sales team will temporarily relocate to Conference Room A on the second floor. Please pack your personal items by Friday, October 4. Boxes are available at the front desk.\n\nWe apologize for any inconvenience and appreciate your cooperation.",
    zh: "備忘錄\n收件人：全體員工\n寄件人：總務經理\n主旨：三樓整修\n\n三樓的整修工程將於 10 月 7 日（週一）開始，預計需要兩週。這段期間，業務團隊將暫時搬到二樓的 A 會議室。請在 10 月 4 日（週五）前打包好個人物品。櫃檯有提供紙箱。\n\n造成不便敬請見諒，感謝您的配合。",
    questions: [
      {
        id: "p7-7-q1",
        question: "What is the main purpose of the memo?",
        questionZh: "這份備忘錄的主要目的是什麼？",
        options: {
          A: "To introduce a new manager.",
          B: "To request new office supplies.",
          C: "To cancel a team meeting.",
          D: "To announce a temporary move."
        },
        answer: "D",
        explanation: "備忘錄說明三樓整修期間，業務團隊將 temporarily relocate（暫時搬遷）到 A 會議室，所以目的是宣布暫時搬遷。",
        tip: "目的題看第一段；relocate＝move，是 750 分常見的同義替換。"
      },
      {
        id: "p7-7-q2",
        question: "What are employees asked to do by October 4?",
        questionZh: "員工被要求在 10 月 4 日前做什麼？",
        options: {
          A: "Pack their personal items.",
          B: "Attend a meeting in Room A.",
          C: "Call the front desk.",
          D: "Pick up new ID cards."
        },
        answer: "A",
        explanation: "Please pack your personal items by Friday, October 4. 陷阱：front desk 是領紙箱的地方，不是要打電話。",
        tip: "題目有日期 October 4，就回文章找同一個日期。"
      }
    ]
  },
  {
    id: "p7-8",
    level: 900,
    kind: "Email",
    title: "請款單金額有誤",
    text: "To: Accounts Department, Larkin Supplies\nFrom: Daniel Ortiz, Brightway Hotels\nSubject: Invoice #4471\n\nI am writing regarding Invoice #4471, dated March 12. According to our agreement, the unit price for bath towels was set at $4.20; however, the invoice lists $4.80 per unit. As we ordered 1,500 towels, this results in an overcharge of $900.\n\nI would appreciate it if you could issue a corrected invoice at your earliest convenience. Payment will be processed within five business days of receiving the revised document.\n\nRegards,\nDaniel Ortiz\nPurchasing Manager",
    zh: "收件人：Larkin Supplies 會計部\n寄件人：Daniel Ortiz，Brightway 飯店\n主旨：請款單 #4471\n\n我來信是關於 3 月 12 日開立的請款單 #4471。根據我們的協議，浴巾單價訂為 4.20 美元；然而請款單上列的是每條 4.80 美元。由於我們訂了 1,500 條，因此多收了 900 美元。\n\n若您能在方便時盡早開立更正後的請款單，將不勝感激。我們收到修正文件後，會在五個工作天內完成付款。\n\n敬祝順利\nDaniel Ortiz\n採購經理",
    questions: [
      {
        id: "p7-8-q1",
        question: "What problem does Mr. Ortiz mention?",
        questionZh: "Ortiz 先生提到什麼問題？",
        options: {
          A: "His payment was rejected.",
          B: "He received the wrong items.",
          C: "His order arrived late.",
          D: "He was charged a higher price than agreed."
        },
        answer: "D",
        explanation: "協議單價 $4.20，請款單卻寫 $4.80 → 被多收錢（overcharge）。",
        tip: "900 分常考「換句話說」：overcharge＝charged a higher price than agreed。"
      },
      {
        id: "p7-8-q2",
        question: "What will happen after Mr. Ortiz receives a revised invoice?",
        questionZh: "Ortiz 先生收到修正後的請款單後會發生什麼事？",
        options: {
          A: "He will place a new order.",
          B: "Payment will be processed within five business days.",
          C: "He will return the towels.",
          D: "He will visit Larkin Supplies."
        },
        answer: "B",
        explanation: "最後一段：Payment will be processed within five business days of receiving the revised document。revised document＝revised invoice。",
        tip: "題目的 revised invoice 在文章裡換成 revised document，要能認出同義字。"
      }
    ]
  }
];

// ================= 第二批：12 組（簡訊串、表格帳單、雙篇交叉閱讀） =================
// 題目：[英文題目, 中文, '正解|誘答|誘答|誘答', 解析, 關鍵字在哪裡找]；正解寫第一個，程式會輪流放到 A–D。
type Q7 = [string, string, string, string, string];

function docText(d: Part7Doc): string {
  const parts: string[] = [];
  if (d.label || d.title) parts.push([d.label, d.title].filter(Boolean).join('｜'));
  if (d.text) parts.push(d.text);
  if (d.messages) parts.push(d.messages.map((m) => `${m.who} (${m.time}): ${m.text}`).join('\n'));
  if (d.table) parts.push([d.table.head.join(' | '), ...d.table.rows.map((r) => r.join(' | ')), d.table.note ?? ''].filter(Boolean).join('\n'));
  if (d.after) parts.push(d.after);
  return parts.join('\n\n');
}

const S = (id: string, level: Level, kind: string, title: string, format: Part7Passage['format'], docs: Part7Doc[], zh: string, qs: Q7[]): Part7Passage => ({
  id,
  level,
  kind,
  title,
  format,
  docs,
  text: docs.map(docText).join('\n\n'),
  zh,
  questions: qs.map(([question, questionZh, opts, explanation, tip], i) => {
    const list = opts.split('|');
    const target = (Number(id.split('-')[1]) + i) % 4;
    const others = list.slice(1);
    others.splice(target, 0, list[0]);
    const [A, B, C, D] = others;
    return { id: `${id}-q${i + 1}`, question, questionZh, options: { A, B, C, D }, answer: 'ABCD'[target] as Letter4, explanation, tip };
  }),
});

const EXTRA: Part7Passage[] = [
  S('p7-9', 550, '簡訊串', '貨車鑰匙不見了', 'chain', [
    { kind: '簡訊', messages: [
      { time: '10:12 AM', who: 'Ken Ito', text: 'Hi Rosa, I\'m at the warehouse but I can\'t find the keys to delivery van 3.' },
      { time: '10:14 AM', who: 'Rosa Mendes', text: 'Mark took that van to the airport this morning. The keys are probably with him.' },
      { time: '10:15 AM', who: 'Ken Ito', text: 'Oh no. I have to deliver twenty boxes of printer paper to Lee Law Office by noon.' },
      { time: '10:16 AM', who: 'Rosa Mendes', text: 'Use van 5. Its keys are in the top drawer of my desk.' },
      { time: '10:17 AM', who: 'Ken Ito', text: 'Got it. Thanks! I\'ll text you when the delivery is done.' },
    ] },
  ], 'Ken：我在倉庫，但找不到 3 號貨車的鑰匙。Rosa：Mark 早上開那台去機場了，鑰匙大概在他身上。Ken：糟了，我中午前要送二十箱影印紙到李律師事務所。Rosa：開 5 號車，鑰匙在我桌子最上層抽屜。Ken：了解，謝謝！送完傳訊息給你。', [
    ['What is Ken\'s problem?', 'Ken 遇到什麼問題？', 'He cannot find some keys.|His van has broken down.|He is lost on the way to the airport.|He has the wrong boxes.', '10:12 他說 can\'t find the keys', '看第一則訊息'],
    ['What is suggested about Mark?', '關於 Mark 暗示了什麼？', 'He is using van 3.|He works at Lee Law Office.|He is Ken\'s manager.|He forgot to deliver some paper.', 'Mark took that van＝他開走了 3 號車', '10:14 Rosa 的訊息'],
    ['At 10:17 AM, what does Ken mean when he writes, "Got it"?', '10:17 Ken 寫「Got it」是什麼意思？', 'He understands what to do.|He has found the missing keys.|He has received a package.|He has finished the delivery.', 'Got it 在這裡是「了解」，不是真的拿到東西', '看前一則：Rosa 告訴他鑰匙在哪'],
  ]),
  S('p7-10', 550, '價目表', 'Sunny Day Catering 外燴菜單', 'table', [
    { kind: '價目表', title: 'Sunny Day Catering — Office Lunch Menu', text: 'Prices are per person. Minimum order: 10 people.', table: {
      head: ['Set', 'Includes', 'Price'],
      rows: [
        ['Basic', 'Sandwich, fruit, water', '$9'],
        ['Classic', 'Rice box, salad, juice', '$12'],
        ['Deluxe', 'Pasta, salad, dessert, coffee', '$16'],
        ['Vegetarian', 'Veggie wrap, soup, juice', '$11'],
      ],
      note: 'Free delivery for orders over $200. Please order at least 48 hours in advance.' } },
  ], 'Sunny Day 外燴－辦公室午餐菜單：價格為每人，最少 10 人。Basic 三明治、水果、水 9 元；Classic 便當、沙拉、果汁 12 元；Deluxe 義大利麵、沙拉、甜點、咖啡 16 元；素食 捲餅、湯、果汁 11 元。滿 200 元免運，請至少提前 48 小時訂購。', [
    ['Which set includes coffee?', '哪一個套餐有咖啡？', 'Deluxe|Basic|Classic|Vegetarian', '只有 Deluxe 寫了 coffee', '看 Includes 那一欄'],
    ['How much would a Classic lunch for 20 people cost?', '20 人份的 Classic 午餐要多少錢？', '$240|$120|$200|$320', '12 元 × 20 人＝240 元', 'Price 欄＋最上面 per person'],
    ['What is NOT mentioned about ordering?', '關於訂餐，下列何者「沒有」提到？', 'Payment must be made in cash.|Orders need at least 10 people.|Large orders get free delivery.|Orders must be placed two days early.', '人數下限、免運、提前 48 小時都有寫，只有付現沒提', 'NOT 題：逐一刪去有寫到的'],
  ]),
  S('p7-11', 550, '即時通訊', '團隊聊天：週五會議', 'chain', [
    { kind: '群組訊息', messages: [
      { time: '9:02 AM', who: 'Amy Cho', text: 'Team, the client call on Friday has moved from 2 P.M. to 10 A.M.' },
      { time: '9:05 AM', who: 'Ben Wu', text: 'I have a dentist appointment at 10. Can someone else present the sales numbers?' },
      { time: '9:06 AM', who: 'Lisa Park', text: 'I can do it. Ben, could you send me your slides tonight?' },
      { time: '9:08 AM', who: 'Ben Wu', text: 'Sure thing. I\'ll add notes so they\'re easy to follow.' },
      { time: '9:10 AM', who: 'Amy Cho', text: 'Thanks, both of you. I\'ll update the calendar invitation.' },
    ] },
  ], 'Amy：週五客戶電話會議從下午兩點改到早上十點。Ben：我十點要看牙醫，有人能幫我報業績數字嗎？Lisa：我可以，Ben 今晚把投影片寄給我好嗎？Ben：沒問題，我會加註解方便你看。Amy：謝謝兩位，我來更新行事曆邀請。', [
    ['Why did Amy send the first message?', 'Amy 為什麼傳第一則訊息？', 'To announce a time change|To cancel a meeting|To introduce a client|To ask for sales numbers', 'moved from 2 P.M. to 10 A.M.', '第一則訊息'],
    ['Who will most likely present the sales numbers?', '誰最可能報告業績數字？', 'Lisa Park|Ben Wu|Amy Cho|The client', 'Lisa 說 I can do it', '9:06 的訊息'],
    ['At 9:08 AM, what does Ben mean when he writes, "Sure thing"?', '9:08 Ben 寫「Sure thing」是什麼意思？', 'He agrees to send the slides.|He is sure about the meeting time.|He will go to the meeting.|He has finished the slides.', 'Sure thing＝好啊，回應 Lisa 的請求', '看前一則 Lisa 請他寄投影片'],
  ]),
  S('p7-12', 750, '帳單', 'Brightline Office Supply 發票', 'table', [
    { kind: '發票', title: 'INVOICE #BL-20931', text: 'Bill to: Harper & Grant Design, 5F, 88 Nanjing E. Rd., Taipei\nInvoice date: May 3', table: {
      head: ['Item', 'Qty', 'Unit', 'Total'],
      rows: [
        ['A4 copy paper (box)', '12', '$28', '$336'],
        ['Black toner', '3', '$65', '$195'],
        ['Desk organizer', '6', '$14', '$84'],
        ['Delivery', '1', '$0', '$0'],
      ],
      note: 'Subtotal $615 · Tax (5%) $30.75 · Amount due $645.75' },
      after: 'Payment is due within 30 days. Accounts that remain outstanding after the due date will be charged a 2% late fee. Questions? Contact billing@brightline.com.' },
  ], 'Brightline 辦公用品發票 #BL-20931：開給 Harper & Grant 設計（台北南京東路 88 號 5 樓），開立日 5 月 3 日。A4 影印紙 12 箱 336 元、黑色碳粉 3 個 195 元、桌上收納盒 6 個 84 元、運費 0 元。小計 615、稅 30.75、應付 645.75。30 天內付款，逾期未付將收 2% 滯納金。', [
    ['What is the invoice for?', '這張發票是買什麼？', 'Office supplies|Design services|Furniture repair|A delivery truck', '紙、碳粉、收納盒都是辦公用品', '看 Item 欄'],
    ['What is indicated about the delivery?', '關於運送，表格顯示什麼？', 'It was free of charge.|It cost $28.|It was late.|It was paid in cash.', 'Delivery 那列是 $0', 'Delivery 那一列'],
    ['The word "outstanding" in the last paragraph is closest in meaning to', '最後一段的 outstanding 最接近哪個意思？', 'unpaid|excellent|noticeable|outside', '帳款 outstanding＝還沒付，不是「傑出」', '同義字題：看前後文「逾期」'],
  ]),
  S('p7-13', 750, '即時通訊', '客戶來訪安排', 'chain', [
    { kind: '群組訊息', messages: [
      { time: '1:30 PM', who: 'Nadia Hassan', text: 'Reminder: the buyers from Melbourne arrive tomorrow at 9. Is everything set?' },
      { time: '1:32 PM', who: 'Tom Reyes', text: 'The factory tour is confirmed. Safety vests and helmets are ready.' },
      { time: '1:33 PM', who: 'Grace Lin', text: 'Lunch is booked at Harbor Grill for 12:30, but they only had a table for six.' },
      { time: '1:35 PM', who: 'Nadia Hassan', text: 'There are seven of us with the guests. Can you call them again?' },
      { time: '1:41 PM', who: 'Grace Lin', text: 'Done. They moved us to the private room, so we\'ll fit eight.' },
      { time: '1:42 PM', who: 'Tom Reyes', text: 'Great. I\'ll pick them up at their hotel at 8:30.' },
    ] },
  ], 'Nadia：提醒明天九點墨爾本的買家要來，都安排好了嗎？Tom：工廠參觀確認了，安全背心和安全帽都準備好。Grace：午餐訂了 12:30 的 Harbor Grill，但只有六人桌。Nadia：加上客人我們有七個，可以再打一次嗎？Grace：好了，他們改給我們包廂，可坐八人。Tom：太好了，我 8:30 去飯店接他們。', [
    ['Who most likely are the people from Melbourne?', '墨爾本來的人最可能是誰？', 'Potential customers|New employees|Factory inspectors|Restaurant owners', 'buyers＝買家，來參觀工廠', '1:30 的訊息'],
    ['What problem does Grace mention?', 'Grace 提到什麼問題？', 'A table was too small.|A restaurant was closed.|A tour was canceled.|Some helmets were missing.', 'only had a table for six，但有七人', '1:33 與 1:35 的訊息'],
    ['At 1:41 PM, what does Grace mean when she writes, "Done"?', '1:41 Grace 寫「Done」是什麼意思？', 'She has called the restaurant.|She has finished lunch.|She has booked a hotel.|She has picked up the guests.', '回應 Nadia「再打一次」的請求', '看前一則訊息'],
    ['What will Tom do tomorrow morning?', 'Tom 明天早上會做什麼？', 'Go to a hotel|Prepare safety vests|Call Harbor Grill|Fly to Melbourne', 'I\'ll pick them up at their hotel at 8:30', '最後一則訊息'],
  ]),
  S('p7-14', 750, '行程表', 'Asia Food Expo 議程', 'table', [
    { kind: '議程', title: 'Asia Food Expo — Day 2 (Saturday)', table: {
      head: ['Time', 'Session', 'Room'],
      rows: [
        ['9:30', 'Keynote: The Future of Plant-Based Food', 'Hall A'],
        ['11:00', 'Packaging That Sells', 'Room 201'],
        ['13:30', 'Export Rules for Southeast Asia', 'Room 305'],
        ['15:00', 'Panel: Running a Family Restaurant', 'Hall A'],
      ],
      note: '* The 13:30 session is limited to 40 people. Sign up at the information desk.' } },
  ], '亞洲食品展第二天（週六）：9:30 主題演講「植物性食品的未來」A 廳；11:00「會賣的包裝」201 室；13:30「東南亞出口規定」305 室；15:00 座談「經營家庭餐廳」A 廳。13:30 場限 40 人，請到服務台報名。', [
    ['Where will the keynote speech be held?', '主題演講在哪裡？', 'Hall A|Room 201|Room 305|At the information desk', '9:30 Keynote 在 Hall A', '看 Session 欄找 Keynote'],
    ['Which session requires registration?', '哪一場需要報名？', 'Export Rules for Southeast Asia|Packaging That Sells|The keynote speech|The panel discussion', '備註說 13:30 那場要報名', '表格下方的小字'],
    ['What is suggested about the panel discussion?', '關於座談，暗示了什麼？', 'It is the last session of the day.|It is limited to 40 people.|It takes place in Room 305.|It starts in the morning.', '15:00 是表上最後一場', '比較 Time 欄的順序'],
  ]),
  S('p7-15', 750, '雙篇閱讀', '健身房廣告＋會員來信', 'double', [
    { label: '文章一', kind: '廣告', title: 'PowerFit Gym — Summer Special', text: 'Join PowerFit in June and pay no joining fee!\n\nMonthly plans:\n• Standard — $35 (gym access 6 A.M.–10 P.M.)\n• Plus — $50 (24-hour access + group classes)\n• Premium — $70 (Plus benefits + 2 personal training sessions per month)\n\nAll members get a free towel service. Offer ends June 30.' },
    { label: '文章二', kind: '電子郵件', title: 'To: info@powerfit.com', text: 'Hello,\n\nI joined PowerFit on June 12 and chose the plan with group classes and 24-hour access. However, my first bill shows a $50 joining fee in addition to my monthly fee. I believe this was a mistake, since I signed up during your summer special. Could you please correct my bill?\n\nAlso, I often work late, so I was glad to see that I can use the gym after midnight.\n\nThank you,\nDaniel Ortiz' },
  ], '文章一：PowerFit 六月入會免入會費。月費方案：Standard 35 元（早 6 到晚 10）；Plus 50 元（24 小時＋團體課）；Premium 70 元（Plus 內容＋每月 2 堂私人教練）。所有會員免費毛巾服務，優惠到 6 月 30 日。\n文章二：Daniel 6 月 12 日入會，選了有團體課和 24 小時的方案，但帳單多了 50 元入會費。他認為搞錯了，因為他是在夏季優惠期間報名的，請對方更正。他常加班，很高興半夜也能用健身房。', [
    ['What is the purpose of the advertisement?', '廣告的目的是什麼？', 'To promote a limited-time offer|To announce a new location|To hire fitness trainers|To explain new opening hours', 'Summer Special：六月免入會費', '文章一的標題與第一行'],
    ['Which plan did Mr. Ortiz most likely choose?', 'Ortiz 先生最可能選了哪個方案？', 'Plus|Standard|Premium|A yearly plan', '有團體課＋24 小時＝Plus（交叉比對兩篇）', '文章二描述＋文章一方案表'],
    ['Why is Mr. Ortiz writing?', 'Ortiz 先生為什麼寫信？', 'He was charged a fee by mistake.|He wants to cancel his membership.|He lost his towel.|He wants to change his plan.', '帳單多收入會費，請求更正', '文章二第一段'],
    ['What can be concluded about Mr. Ortiz\'s claim?', '關於 Ortiz 先生的要求，可以推論什麼？', 'It is reasonable because he joined in June.|It is wrong because the offer ended in May.|It is wrong because Plus costs $70.|It cannot be checked.', '6/12 入會，在 6/30 前，應該免入會費', '交叉：文章一 Offer ends June 30'],
    ['What does Mr. Ortiz mention about his work?', 'Ortiz 先生提到他的工作怎樣？', 'He often works late.|He works at a gym.|He travels for work.|He works from home.', 'I often work late', '文章二最後一段'],
  ]),
  S('p7-16', 900, '雙篇閱讀', '出貨單＋客戶投訴信', 'double', [
    { label: '文章一', kind: '出貨單', title: 'Delta Lighting — Packing List #DL-5520', text: 'Ship to: Verde Café, 12 Park Lane, Taichung\nShip date: October 14 · Carrier: SwiftExpress', table: {
      head: ['Item', 'Code', 'Qty'],
      rows: [
        ['Pendant lamp, brass', 'PL-08', '6'],
        ['Wall light, white', 'WL-21', '10'],
        ['LED bulb, warm', 'LB-03', '20'],
      ],
      note: 'Damaged items must be reported within 5 days of delivery.' } },
    { label: '文章二', kind: '電子郵件', title: 'To: support@deltalighting.com', text: 'Dear Delta Lighting,\n\nOur order arrived on October 16. Unfortunately, two of the brass pendant lamps had cracked glass, and we received only eight of the white wall lights instead of the number on the packing list. We are opening our second branch on October 25, so we need the correct items before then.\n\nI have attached photos of the damage. Please let me know how you plan to resolve this.\n\nRegards,\nIvy Chang, Owner, Verde Café' },
  ], '文章一：Delta 燈具裝箱單，寄到台中 Verde 咖啡館，10 月 14 日出貨，SwiftExpress 承運：黃銅吊燈 6、白色壁燈 10、暖光 LED 燈泡 20。損壞須在送達後 5 天內回報。\n文章二：10 月 16 日到貨，兩盞黃銅吊燈玻璃破裂，白色壁燈只收到 8 盞。10 月 25 日要開第二家分店，需在那之前收到正確商品。附上損壞照片，請告知處理方式。', [
    ['When did the order arrive?', '貨什麼時候到？', 'October 16|October 14|October 25|October 5', '文章二開頭：arrived on October 16', '文章二第一句'],
    ['Which item was damaged?', '哪一項商品損壞？', 'PL-08|WL-21|LB-03|None of the items', 'brass pendant lamps＝PL-08（交叉比對代碼）', '文章二描述＋文章一 Code 欄'],
    ['How many wall lights are missing?', '少了幾盞壁燈？', 'Two|Eight|Ten|Six', '應有 10 盞，只收到 8 盞，少 2 盞', '交叉：文章一 Qty 10 vs 文章二 eight'],
    ['What is suggested about Ms. Chang\'s report?', '關於張小姐的回報，暗示了什麼？', 'It was made within the required time.|It was sent too late.|It was sent to the wrong company.|It did not include any evidence.', '16 日到貨後很快就寫信，在 5 天期限內；也有附照片', '交叉：文章一備註 within 5 days'],
    ['Why does Ms. Chang need the items soon?', '張小姐為什麼急著要商品？', 'She is opening a new location.|She is moving her home.|Her café is being inspected.|She is holding a sale.', 'opening our second branch on October 25', '文章二第一段最後一句'],
  ]),
  S('p7-17', 900, '即時通訊', '工程延誤討論', 'chain', [
    { kind: '群組訊息', messages: [
      { time: '4:05 PM', who: 'Victor Han', text: 'Bad news: the glass panels for the lobby won\'t arrive until the 22nd.' },
      { time: '4:07 PM', who: 'Paula Diaz', text: 'That\'s after the inspection on the 20th. Can we ask the inspector to come later?' },
      { time: '4:09 PM', who: 'Victor Han', text: 'I tried. Her next opening isn\'t until the 3rd of next month.' },
      { time: '4:10 PM', who: 'Sam Okoye', text: 'The inspection only covers floors 2 to 10 this time, right? The lobby is a separate check.' },
      { time: '4:12 PM', who: 'Paula Diaz', text: 'Good point. Let me look at the permit.' },
      { time: '4:18 PM', who: 'Paula Diaz', text: 'Sam\'s right. We\'re fine for the 20th.' },
    ] },
  ], 'Victor：壞消息，大廳的玻璃板 22 日才會到。Paula：那在 20 日檢查之後，能請檢查員晚點來嗎？Victor：我試過了，她下一個空檔是下個月 3 日。Sam：這次檢查只包含 2 到 10 樓吧？大廳是另外檢查。Paula：說得好，我查一下許可文件。Paula：Sam 說得對，20 日沒問題。', [
    ['What problem does Victor report?', 'Victor 回報什麼問題？', 'Some materials will arrive late.|An inspector is sick.|A permit was lost.|The lobby was damaged.', 'glass panels…won\'t arrive until the 22nd', '第一則訊息'],
    ['At 4:12 PM, what does Ms. Diaz mean when she writes, "Good point"?', '4:12 Diaz 小姐寫「Good point」是什麼意思？', 'Mr. Okoye may have solved the problem.|She disagrees with Mr. Okoye.|She wants to cancel the inspection.|The inspector will come on the 3rd.', 'Sam 指出大廳不在這次檢查範圍，可能就沒問題了', '看前一則 Sam 的訊息'],
    ['What will most likely happen on the 20th?', '20 日最可能發生什麼事？', 'An inspection of the upper floors will take place.|The glass panels will be installed.|The building will open to the public.|The inspector will reschedule.', '最後確認 We\'re fine for the 20th，檢查照常', '最後兩則訊息'],
  ]),
  S('p7-18', 900, '費率表', 'SwiftExpress 國際運費', 'table', [
    { kind: '費率表', title: 'SwiftExpress International Rates (per package)', table: {
      head: ['Weight', 'Economy (7–10 days)', 'Priority (2–4 days)'],
      rows: [
        ['Up to 1 kg', '$18', '$32'],
        ['1–5 kg', '$40', '$71'],
        ['5–10 kg', '$66', '$118'],
      ],
      note: 'Packages over 10 kg must be booked by phone. Priority rates include insurance up to $500; Economy insurance costs an extra $6.' },
      after: 'Business customers who ship more than 50 packages a month qualify for a 15% discount. Contact our account team to apply.' },
  ], 'SwiftExpress 國際運費（每件）：1 公斤以下 經濟 18／優先 32；1–5 公斤 40／71；5–10 公斤 66／118。超過 10 公斤要電話預約；優先件含 500 元內保險，經濟件保險另加 6 元。每月寄超過 50 件的企業客戶可享 85 折，請聯絡客戶團隊申請。', [
    ['How much would it cost to send a 3 kg package by Priority?', '3 公斤包裹寄優先件要多少？', '$71|$40|$32|$118', '1–5 kg 那列的 Priority 是 $71', '先找重量列，再找欄'],
    ['What is indicated about Economy shipping?', '關於經濟件，表上說明了什麼？', 'Insurance is not included in the price.|It takes two to four days.|It is not available for packages under 1 kg.|It must be booked by phone.', 'Economy insurance costs an extra $6＝不含保險', '表格下方備註'],
    ['The word "qualify" in the last paragraph is closest in meaning to', '最後一段 qualify 最接近哪個意思？', 'are eligible|are trained|are measured|are tested', 'qualify for a discount＝有資格享折扣', '同義字題：看後面接 discount'],
  ]),
  S('p7-19', 900, '雙篇閱讀', '職缺公告＋應徵信', 'double', [
    { label: '文章一', kind: '職缺公告', title: 'Lumen Hotels — Front Office Supervisor (Kaohsiung)', text: 'Responsibilities:\n• Supervise a team of 12 front desk staff\n• Handle guest complaints and special requests\n• Prepare weekly staff schedules\n\nRequirements:\n• At least 2 years of supervisory experience in a hotel\n• Fluent English; Japanese is a plus\n• Willing to work weekends and holidays\n\nApply by March 15 to careers@lumenhotels.com.' },
    { label: '文章二', kind: '電子郵件', title: 'To: careers@lumenhotels.com', text: 'Dear Hiring Manager,\n\nI am writing to apply for the Front Office Supervisor position in Kaohsiung. For the past three years, I have led the evening reception team at the Seaview Inn in Tainan, where I manage eight staff members and create their monthly schedules. Before that, I spent a year in Osaka, where I became comfortable speaking Japanese with guests.\n\nMy family is moving to Kaohsiung in April, and I am available to start immediately after that. I have attached my résumé.\n\nSincerely,\nKelly Shih' },
  ], '文章一：Lumen 飯店徵高雄櫃台主管：管理 12 名櫃台人員、處理客訴與特殊要求、排每週班表；需兩年以上飯店主管經驗、英文流利、會日文加分、可配合週末與假日；3 月 15 日前應徵。\n文章二：Kelly 應徵此職。過去三年在台南 Seaview Inn 帶領晚班櫃台，管理 8 人並排每月班表；之前在大阪待了一年，能用日文和客人溝通。家人四月搬到高雄，之後可立即上班，附上履歷。', [
    ['What is NOT listed as a duty of the position?', '下列何者「不是」這個職位的工作？', 'Training new chefs|Handling guest complaints|Preparing schedules|Supervising front desk staff', '列出的工作沒有訓練廚師', 'NOT 題：逐條比對 Responsibilities'],
    ['How many people does Ms. Shih currently supervise?', '施小姐目前管理幾個人？', 'Eight|Twelve|Three|Two', 'I manage eight staff members', '文章二第一段'],
    ['Which requirement does Ms. Shih meet that is described as a plus?', '施小姐符合哪一項「加分條件」？', 'She can speak Japanese.|She can work weekends.|She lives in Kaohsiung.|She has a hotel degree.', '文章一說 Japanese is a plus；文章二說會講日文', '交叉比對兩篇'],
    ['What is suggested about Ms. Shih\'s experience?', '關於施小姐的經歷，暗示了什麼？', 'It meets the minimum requirement.|It is mostly in restaurants.|It is shorter than required.|It is all in Osaka.', '三年主管經驗 ≥ 兩年要求', '交叉：2 years vs three years'],
    ['When could Ms. Shih most likely begin working?', '施小姐最可能什麼時候開始上班？', 'In April|In March|Immediately|Next year', '家人四月搬來，之後可立刻上班', '文章二第二段'],
  ]),
  S('p7-20', 750, '公告', '大樓停車場整修', undefined, [
    { kind: '公告', title: 'Notice to All Tenants — Parking Garage Renovation', text: 'The underground parking garage at Lotus Plaza will be renovated from May 6 to May 31. During this period, levels B1 and B2 will be closed. Level B3 will remain open, but spaces will be limited.\n\nTenants who usually park on B1 or B2 may use the City Hall parking lot across the street at a reduced rate of $5 per day by showing their Lotus Plaza access card. A free shuttle will also run between the Taipei Main Station bus stop and our main entrance every 15 minutes during morning and evening rush hours.\n\nWe will address any concerns promptly. Please contact the management office at extension 100.' },
  ], 'Lotus 廣場地下停車場 5 月 6 日到 31 日整修，B1、B2 關閉，B3 照常開放但車位有限。平常停 B1、B2 的租戶，出示門禁卡可以每天 5 元優惠價停對面市政府停車場；早晚尖峰也有台北車站公車站到大門的免費接駁車，每 15 分鐘一班。有任何疑慮請洽管理室分機 100。', [
    ['What is the purpose of the notice?', '這則公告的目的是什麼？', 'To explain parking changes during a renovation|To announce new office rules|To introduce a new shuttle company|To ask tenants to move offices', '停車場整修期間的停車安排', '第一段'],
    ['What is NOT offered to tenants?', '下列何者「不是」提供給租戶的？', 'Free parking on level B3|Reduced rates at another lot|A free shuttle service|A contact for questions', 'B3 照常開放但沒說免費', 'NOT 題：逐一比對第二、三段'],
    ['The word "address" in the last paragraph is closest in meaning to', '最後一段 address 最接近哪個意思？', 'deal with|write on|speak to|locate', 'address concerns＝處理疑慮', '同義字題：看後面接 concerns'],
  ]),
];

export const PART7: Part7Passage[] = [...BASE, ...EXTRA];
