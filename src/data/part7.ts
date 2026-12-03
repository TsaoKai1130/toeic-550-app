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
}

export const PART7: Part7Passage[] = [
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
