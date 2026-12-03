import type { Level } from './levels';

// Part 2 聽力問答：550 基礎 25 題，另有 750／900 進階題（用 expo-speech 朗讀）
// 想新增題目：複製一筆，id 不可重複；answer 只能是 'A' | 'B' | 'C'。

export type Letter3 = 'A' | 'B' | 'C';

export interface Part2Question {
  id: string;
  level: Level;
  /** 題型（問句開頭），例如 Where、When、Yes/No */
  type: string;
  question: string;
  questionZh: string;
  options: Record<Letter3, string>;
  optionsZh: Record<Letter3, string>;
  answer: Letter3;
  /** 白話繁體中文解析：抓關鍵字＋說明陷阱 */
  explanation: string;
}

const BASE: Part2Question[] = [
  {
    id: "p2-01",
    level: 550,
    type: "Where",
    question: "Where can I find the printer paper?",
    questionZh: "我可以在哪裡找到影印紙？",
    options: {
      A: "About twenty pages.",
      B: "In the supply closet.",
      C: "Yes, I printed it."
    },
    optionsZh: {
      A: "大約二十頁。",
      B: "在備品櫃裡。",
      C: "對，我印好了。"
    },
    answer: "B",
    explanation: "問題開頭是 Where，要聽「地點」。In the supply closet 是地點，所以正確。陷阱：printed 的發音很像 printer，但它是 Yes 開頭，不能回答 Where。"
  },
  {
    id: "p2-02",
    level: 550,
    type: "When",
    question: "When is the sales meeting?",
    questionZh: "業務會議是什麼時候？",
    options: {
      A: "In Room 204.",
      B: "With the sales team.",
      C: "Tomorrow at ten."
    },
    optionsZh: {
      A: "在 204 室。",
      B: "和業務團隊一起。",
      C: "明天十點。"
    },
    answer: "C",
    explanation: "問題開頭是 When，要聽「時間」。Tomorrow at ten 是時間。陷阱：In Room 204 是地點（Where 的答案），With the sales team 是人（Who 的答案）。"
  },
  {
    id: "p2-03",
    level: 550,
    type: "Who",
    question: "Who is in charge of the new project?",
    questionZh: "誰負責新專案？",
    options: {
      A: "Next quarter.",
      B: "Ms. Park is.",
      C: "It's very large."
    },
    optionsZh: {
      A: "下一季。",
      B: "朴小姐負責。",
      C: "它很大。"
    },
    answer: "B",
    explanation: "問題開頭是 Who，要聽「人名或職稱」。in charge of＝負責。Ms. Park 是人，所以正確。Next quarter 是時間，It's very large 在說大小，都沒回答「誰」。"
  },
  {
    id: "p2-04",
    level: 550,
    type: "What time",
    question: "What time does the bank close?",
    questionZh: "銀行幾點關門？",
    options: {
      A: "At five o'clock.",
      B: "Yes, it's closed.",
      C: "It's on Main Street."
    },
    optionsZh: {
      A: "五點。",
      B: "對，已經關了。",
      C: "在主街上。"
    },
    answer: "A",
    explanation: "What time 要聽「時間點」。At five o'clock 剛好是時間。陷阱：closed 和 close 很像，但 What 開頭的問句不能用 Yes 回答；on Main Street 是地點。"
  },
  {
    id: "p2-05",
    level: 550,
    type: "Why",
    question: "Why was the flight canceled?",
    questionZh: "班機為什麼被取消？",
    options: {
      A: "To Chicago.",
      B: "At Gate 12.",
      C: "Because of the heavy snow."
    },
    optionsZh: {
      A: "到芝加哥。",
      B: "在 12 號登機門。",
      C: "因為大雪。"
    },
    answer: "C",
    explanation: "Why 要聽「原因」，常見 Because、Due to。Because of the heavy snow 說明原因。To Chicago 是目的地、At Gate 12 是地點，雖然都跟飛機有關，但沒回答原因。"
  },
  {
    id: "p2-06",
    level: 550,
    type: "How",
    question: "How do I get to the train station?",
    questionZh: "我要怎麼去火車站？",
    options: {
      A: "Take bus number five.",
      B: "About ten dollars.",
      C: "I'll take the eight o'clock train."
    },
    optionsZh: {
      A: "搭五號公車。",
      B: "大約十美元。",
      C: "我會搭八點的火車。"
    },
    answer: "A",
    explanation: "How do I get to… 是問「方法或路線」，答案通常是 Take / Walk / Go。Take bus number five 是搭乘方式。陷阱：about ten dollars 回答的是 How much；train 雖然重複，但說的是自己搭哪班車。"
  },
  {
    id: "p2-07",
    level: 550,
    type: "How much",
    question: "How much is this jacket?",
    questionZh: "這件夾克多少錢？",
    options: {
      A: "Next to the shoes.",
      B: "It's forty dollars.",
      C: "Yes, I like it."
    },
    optionsZh: {
      A: "在鞋子旁邊。",
      B: "四十美元。",
      C: "對，我喜歡。"
    },
    answer: "B",
    explanation: "How much 要聽「價錢或數量」。forty dollars 是價錢。Yes 不能回答 How much，Next to the shoes 是地點。"
  },
  {
    id: "p2-08",
    level: 550,
    type: "How long",
    question: "How long will the repair take?",
    questionZh: "修理要花多久？",
    options: {
      A: "The printer is old.",
      B: "About two days.",
      C: "At the repair shop."
    },
    optionsZh: {
      A: "印表機很舊。",
      B: "大約兩天。",
      C: "在修理店。"
    },
    answer: "B",
    explanation: "How long 要聽「一段時間」（two days、an hour）。About two days 是時間長度。陷阱：At the repair shop 重複了 repair，但它是地點。"
  },
  {
    id: "p2-09",
    level: 550,
    type: "Yes/No",
    question: "Did you send the invoice to the client?",
    questionZh: "你把請款單寄給客戶了嗎？",
    options: {
      A: "Yes, this morning.",
      B: "Twenty dollars.",
      C: "A new client."
    },
    optionsZh: {
      A: "對，今天早上寄的。",
      B: "二十美元。",
      C: "一位新客戶。"
    },
    answer: "A",
    explanation: "Did you… 是 Yes/No 問句，Yes 或 No 開頭多半正確。Yes, this morning 先回答再補充時間。陷阱：A new client 只是重複 client 這個字，沒有回答「有沒有寄」。"
  },
  {
    id: "p2-10",
    level: 550,
    type: "Yes/No",
    question: "Is the manager available this afternoon?",
    questionZh: "經理今天下午有空嗎？",
    options: {
      A: "She is a good manager.",
      B: "Yes, after two o'clock.",
      C: "I'd like some coffee."
    },
    optionsZh: {
      A: "她是個好經理。",
      B: "有，兩點以後。",
      C: "我想喝點咖啡。"
    },
    answer: "B",
    explanation: "Is… available 是問「有沒有空」，Yes + 時間是自然的回答。陷阱：She is a good manager 重複 manager 但沒回答有沒有空；coffee 完全無關。"
  },
  {
    id: "p2-11",
    level: 550,
    type: "Offer",
    question: "Do you need help with those boxes?",
    questionZh: "你需要幫忙搬那些箱子嗎？",
    options: {
      A: "Thanks, that would be great.",
      B: "No, he left yesterday.",
      C: "The box is blue."
    },
    optionsZh: {
      A: "謝謝，那太好了。",
      B: "不，他昨天離開了。",
      C: "箱子是藍色的。"
    },
    answer: "A",
    explanation: "Do you need help… 是主動提供幫忙，常見回答：Thanks, that would be great / No, I'm fine。陷阱：The box is blue 只是重複 box；he left yesterday 的 he 在題目裡根本沒出現。"
  },
  {
    id: "p2-12",
    level: 550,
    type: "Request",
    question: "Could you send me the schedule?",
    questionZh: "你可以把時間表寄給我嗎？",
    options: {
      A: "Sure, I'll email it now.",
      B: "It starts next week.",
      C: "At the front desk."
    },
    optionsZh: {
      A: "當然，我現在用電子郵件寄給你。",
      B: "它下週開始。",
      C: "在櫃檯。"
    },
    answer: "A",
    explanation: "Could you… ? 是請求，常見回答：Sure / Of course / Sorry, I can't。Sure, I'll email it now 答應並說明做法。陷阱：It starts next week 雖然和 schedule 有關，但沒有回應請求。"
  },
  {
    id: "p2-13",
    level: 550,
    type: "Suggestion",
    question: "Why don't we take a short break?",
    questionZh: "我們要不要休息一下？",
    options: {
      A: "A short book.",
      B: "It broke yesterday.",
      C: "That's a good idea."
    },
    optionsZh: {
      A: "一本很短的書。",
      B: "它昨天壞了。",
      C: "好主意。"
    },
    answer: "C",
    explanation: "Why don't we… ? 是「提議」，不是問原因！要用 Good idea / Sure 回應。陷阱：broke 和 break 發音相近，short book 重複了 short，都是聲音陷阱。"
  },
  {
    id: "p2-14",
    level: 550,
    type: "Choice",
    question: "Would you like tea or coffee?",
    questionZh: "你想喝茶還是咖啡？",
    options: {
      A: "At the café.",
      B: "Yes, please.",
      C: "Coffee, please."
    },
    optionsZh: {
      A: "在咖啡廳。",
      B: "好的，麻煩你了。",
      C: "請給我咖啡。"
    },
    answer: "C",
    explanation: "A or B 的「二選一」問句，不能用 Yes / No 回答，要直接選一個。Coffee, please 選了咖啡。Yes, please 沒有選。"
  },
  {
    id: "p2-15",
    level: 550,
    type: "Tag question",
    question: "The meeting is at noon, isn't it?",
    questionZh: "會議是中午，對不對？",
    options: {
      A: "It's in Meeting Room B.",
      B: "I'll take my lunch.",
      C: "No, it was moved to two P.M."
    },
    optionsZh: {
      A: "在 B 會議室。",
      B: "我會帶午餐。",
      C: "不，改到下午兩點了。"
    },
    answer: "C",
    explanation: "isn't it? 是附加問句，意思是「對不對？」，可以用 Yes / No 回答。No + 新時間是很好的答案。陷阱：It's in Meeting Room B 回答的是地點，不是時間。"
  },
  {
    id: "p2-16",
    level: 550,
    type: "Which",
    question: "Which desk is yours?",
    questionZh: "哪一張是你的桌子？",
    options: {
      A: "The one by the window.",
      B: "About two years.",
      C: "Yes, I work here."
    },
    optionsZh: {
      A: "窗邊那張。",
      B: "大約兩年。",
      C: "對，我在這裡工作。"
    },
    answer: "A",
    explanation: "Which 要聽「哪一個」，答案常見 The one…。by the window 指出了是哪一張。Which 問句不能用 Yes 回答。"
  },
  {
    id: "p2-17",
    level: 550,
    type: "Whose",
    question: "Whose umbrella is this?",
    questionZh: "這是誰的雨傘？",
    options: {
      A: "I think it's Tom's.",
      B: "It might rain.",
      C: "At the front door."
    },
    optionsZh: {
      A: "我想是湯姆的。",
      B: "可能會下雨。",
      C: "在前門。"
    },
    answer: "A",
    explanation: "Whose 是問「誰的」，答案長得像：人名's / mine / hers。Tom's 就是湯姆的。陷阱：It might rain 只是聯想到雨傘，沒有回答。"
  },
  {
    id: "p2-18",
    level: 550,
    type: "Where",
    question: "Where did you buy your laptop?",
    questionZh: "你的筆電在哪裡買的？",
    options: {
      A: "It works very well.",
      B: "At an electronics store downtown.",
      C: "Last month."
    },
    optionsZh: {
      A: "它運作得很好。",
      B: "在市區的一間電器行。",
      C: "上個月。"
    },
    answer: "B",
    explanation: "Where 要聽「地點」。At an electronics store 是地點。陷阱：Last month 是 When 的答案，是最常見的陷阱。"
  },
  {
    id: "p2-19",
    level: 550,
    type: "When",
    question: "When will the new manager start?",
    questionZh: "新經理什麼時候開始上班？",
    options: {
      A: "She is very friendly.",
      B: "Next Monday.",
      C: "In the HR department."
    },
    optionsZh: {
      A: "她很友善。",
      B: "下週一。",
      C: "在人資部門。"
    },
    answer: "B",
    explanation: "When 要聽「時間」。Next Monday 是時間。She is very friendly 在形容人，In the HR department 是地點，都不是時間。"
  },
  {
    id: "p2-20",
    level: 550,
    type: "Who",
    question: "Who called me this morning?",
    questionZh: "今天早上誰打電話給我？",
    options: {
      A: "A customer from Taipei.",
      B: "I'll call again later.",
      C: "Around nine o'clock."
    },
    optionsZh: {
      A: "一位台北的顧客。",
      B: "我晚點會再打。",
      C: "大約九點。"
    },
    answer: "A",
    explanation: "Who 要聽「人或身份」。A customer 是人。陷阱：I'll call again later 重複 call；Around nine o'clock 是時間。"
  },
  {
    id: "p2-21",
    level: 550,
    type: "What",
    question: "What should I bring to the interview?",
    questionZh: "面試時我該帶什麼？",
    options: {
      A: "Your resume and ID card.",
      B: "Next Friday.",
      C: "It was a long interview."
    },
    optionsZh: {
      A: "你的履歷和身分證。",
      B: "下週五。",
      C: "那是一場很長的面試。"
    },
    answer: "A",
    explanation: "What… bring 要聽「東西」。resume 是你學過的單字。陷阱：重複 interview 的選項常是干擾。"
  },
  {
    id: "p2-22",
    level: 550,
    type: "Why",
    question: "Why is the store closed today?",
    questionZh: "為什麼今天店沒開？",
    options: {
      A: "Yes, it's open.",
      B: "At ten o'clock.",
      C: "The owner is on vacation."
    },
    optionsZh: {
      A: "對，有開。",
      B: "十點。",
      C: "老闆去度假了。"
    },
    answer: "C",
    explanation: "Why 要聽「原因」，不一定有 Because，直接說明原因也可以。The owner is on vacation 就是原因。Yes 不能回答 Why。"
  },
  {
    id: "p2-23",
    level: 550,
    type: "Offer",
    question: "Can I help you find something?",
    questionZh: "需要我幫你找什麼嗎？",
    options: {
      A: "Yes, I found it yesterday.",
      B: "The store opens at nine.",
      C: "I'm just looking, thanks."
    },
    optionsZh: {
      A: "對，我昨天找到了。",
      B: "這家店九點開門。",
      C: "我只是隨便看看，謝謝。"
    },
    answer: "C",
    explanation: "店員常用 Can I help you…? 開場，經典回答是 I'm just looking。陷阱：found 和 find 重複，但時間（yesterday）完全答非所問。"
  },
  {
    id: "p2-24",
    level: 550,
    type: "How often",
    question: "How often do you check your email?",
    questionZh: "你多久看一次電子郵件？",
    options: {
      A: "By email.",
      B: "Every morning.",
      C: "A new computer."
    },
    optionsZh: {
      A: "用電子郵件。",
      B: "每天早上。",
      C: "一台新電腦。"
    },
    answer: "B",
    explanation: "How often 是問「頻率」，常見答案：every day、twice a week。Every morning 是頻率。陷阱：By email 重複了 email。"
  },
  {
    id: "p2-25",
    level: 550,
    type: "Where",
    question: "Where should I put these documents?",
    questionZh: "這些文件我該放哪裡？",
    options: {
      A: "They are due Friday.",
      B: "Yes, they're important.",
      C: "On my desk, please."
    },
    optionsZh: {
      A: "它們週五到期。",
      B: "對，它們很重要。",
      C: "請放在我桌上。"
    },
    answer: "C",
    explanation: "Where 要聽「地點」。On my desk 是地點。Yes 不能回答 Where；due Friday 是時間。"
  },
  {
    id: "p2-26",
    level: 750,
    type: "Indirect",
    question: "Have the new brochures been printed yet?",
    questionZh: "新的宣傳冊印好了沒？",
    options: {
      A: "The printer is still working on them.",
      B: "Print it on both sides.",
      C: "Yes, I read it."
    },
    optionsZh: {
      A: "印刷廠還在印。",
      B: "雙面列印。",
      C: "對，我讀過了。"
    },
    answer: "A",
    explanation: "Have … yet? 問「完成了沒」。正解沒有直接說 Yes / No，而是間接說明「還在印」——750 分以上很常考這種間接回答。陷阱：Print it on both sides 只是重複 print。"
  },
  {
    id: "p2-27",
    level: 750,
    type: "Statement",
    question: "I can't find the client's phone number.",
    questionZh: "我找不到客戶的電話號碼。",
    options: {
      A: "A new phone.",
      B: "The client called yesterday.",
      C: "It's in the shared folder."
    },
    optionsZh: {
      A: "一支新手機。",
      B: "客戶昨天打過電話。",
      C: "在共用資料夾裡。"
    },
    answer: "C",
    explanation: "這是直述句，不是問句。好的回應是提供幫助或解決辦法：It's in the shared folder 告訴對方去哪裡找。其他兩個選項只是重複 client、phone。"
  },
  {
    id: "p2-28",
    level: 750,
    type: "Negative question",
    question: "Shouldn't we order more paper before Friday?",
    questionZh: "我們不是應該在週五前多訂一些紙嗎？",
    options: {
      A: "It's on the paper.",
      B: "I already placed the order.",
      C: "Every Friday morning."
    },
    optionsZh: {
      A: "在紙上。",
      B: "我已經下訂了。",
      C: "每週五早上。"
    },
    answer: "B",
    explanation: "Shouldn't we…? 是否定疑問句，意思是「我們是不是該…？」。I already placed the order 表示已經處理好了，是最自然的回答。陷阱：重複 paper、Friday。"
  },
  {
    id: "p2-29",
    level: 900,
    type: "Indirect",
    question: "Who's going to lead the training session next week?",
    questionZh: "下週的訓練課程由誰主持？",
    options: {
      A: "That hasn't been decided yet.",
      B: "About two hours.",
      C: "It was very helpful."
    },
    optionsZh: {
      A: "那還沒決定。",
      B: "大約兩小時。",
      C: "那很有幫助。"
    },
    answer: "A",
    explanation: "高分題常見「我不知道／還沒決定」類型的間接答案：That hasn't been decided yet、Let me check。不一定要直接說出人名。About two hours 回答的是 How long。"
  },
  {
    id: "p2-30",
    level: 900,
    type: "Choice",
    question: "Would you rather meet in person or talk over video?",
    questionZh: "你比較想當面談，還是用視訊？",
    options: {
      A: "I met him in person.",
      B: "Yes, I'd like that.",
      C: "Either works for me."
    },
    optionsZh: {
      A: "我當面見過他。",
      B: "好，我想要。",
      C: "兩種都可以。"
    },
    answer: "C",
    explanation: "A or B 的選擇問句，高分答案常是「都可以」：Either works for me／Whichever you prefer。Yes 不能回答二選一；I met him in person 只是重複 in person。"
  }
];

// ---------------- 第二批 50 題：多益真題常見陷阱 ----------------
// 間接回答、否定問句、附加問句、提議、二選一、發音相近陷阱。
// 一行一題：[等級, 題型, 問句, 中文, 正解, 正解中文, 誘答1, 中文, 誘答2, 中文, 解析]
// 正解寫在第一個，程式會輪流放到 A／B／C。
type Row2 = [Level, string, string, string, string, string, string, string, string, string, string];
const ROWS2: Row2[] = [
  // ---- 550 ----
  [550, 'Where', 'Where should I put these boxes?', '這些箱子要放哪裡？', 'Just leave them by the door.', '放門邊就好。', 'About ten kilograms.', '大約十公斤。', 'Yes, I put them on.', '對，我穿上了。', '問 Where 要聽地點，by the door 是位置。陷阱：put them on 重複 put，但意思是「穿上」。'],
  [550, 'When', 'When does the next train to Kaohsiung leave?', '下一班往高雄的火車何時開？', 'In about fifteen minutes.', '大約十五分鐘後。', 'From platform three.', '從三號月台。', 'A round-trip ticket, please.', '請給我來回票。', '問 When 要聽時間。From platform three 是地點，是 Where 的答案。'],
  [550, 'Who', 'Who is in charge of the holiday party?', '誰負責尾牙／年終派對？', 'Ms. Lin from marketing.', '行銷部的林小姐。', 'It was charged to my card.', '刷我的卡。', 'Next Friday evening.', '下週五晚上。', '問 Who 要聽人。陷阱：charged 跟 charge 發音很像，但意思是「刷卡」。'],
  [550, 'Indirect', 'Did you get my email about the meeting?', '你有收到我關於會議的信嗎？', "I haven't checked my inbox yet.", '我還沒看信箱。', 'Yes, at the meeting room.', '對，在會議室。', 'He sent a letter.', '他寄了一封信。', '多益常用「間接回答」：還沒看信箱＝還不知道。Yes 後面卻講地點，對不起來。'],
  [550, 'Indirect', 'How much does it cost to ship this package?', '寄這個包裹要多少錢？', 'Ask the clerk at the counter.', '問櫃台的職員。', 'About three days.', '大約三天。', "It's a big ship.", '那是一艘大船。', '不知道答案時常說「去問某人」，這是多益常見的正解。ship 在這裡是「船」，是發音陷阱。'],
  [550, 'Suggestion', "Why don't we order lunch from the new café?", '我們何不從新開的咖啡店訂午餐？', 'Sure, I heard it\'s good.', '好啊，聽說不錯。', 'Because it was closed.', '因為它關門了。', 'At twelve thirty.', '十二點半。', "Why don't we… 是「提議」，不是真的問原因。回答 Because 是陷阱。"],
  [550, 'Choice', 'Should we take the train or drive?', '我們要搭火車還是開車？', 'The train is faster.', '火車比較快。', 'Yes, we should.', '對，我們應該。', 'About two hours.', '大約兩小時。', '二選一的問題不能用 Yes 回答，要直接選一個（或說理由）。'],
  [550, 'Yes/No', 'Is the printer on the third floor working now?', '三樓的印表機現在能用了嗎？', 'Yes, it was fixed this morning.', '能，今天早上修好了。', 'I work on the third floor.', '我在三樓工作。', 'Please print two copies.', '請印兩份。', 'working 和 work 是陷阱，重複字常是錯的。'],
  [550, 'Negative', "Aren't you going to the conference in Tokyo?", '你不是要去東京開會嗎？', 'No, Mr. Ota is going instead.', '不，改由太田先生去。', 'Yes, it was a great conference room.', '對，那是很棒的會議室。', 'By plane.', '搭飛機。', '否定問句照一般問句回答：有去就 Yes，沒去就 No。重點看後面說明對不對。'],
  [550, 'Tag', 'The store opens at nine, doesn\'t it?', '店九點開門，對吧？', 'Actually, it opens at ten today.', '其實今天十點才開。', 'Yes, I opened the door.', '對，我開了門。', 'A large store.', '一家大店。', '附加問句是在確認，回答「其實今天十點」最自然。opened 是重複字陷阱。'],
  [550, 'How', 'How do I get to the airport from here?', '從這裡怎麼去機場？', 'The airport bus stops right outside.', '機場巴士就停在外面。', 'About two hours ago.', '大約兩小時前。', 'I got it from the airport.', '我從機場拿到的。', '問 How 要聽「方法」。got it 是重複 get 的陷阱。'],
  [550, 'Request', 'Could you help me carry these chairs?', '可以幫我搬這些椅子嗎？', "Sure, where do they go?", '好啊，要搬去哪？', 'Yes, they are comfortable.', '對，它們很舒服。', 'I carried a bag.', '我提了一個包包。', '請人幫忙，答應後反問細節最自然。'],
  [550, 'Why', 'Why is the parking lot so full today?', '今天停車場為什麼這麼滿？', "There's a job fair in the building.", '大樓裡有就業博覽會。', 'About two hundred cars.', '大約兩百台車。', 'I parked next to you.', '我停在你旁邊。', '問 Why 要聽原因，不一定有 because。有活動所以車多。'],
  [550, 'Offer', 'Would you like me to make copies of the agenda?', '要我幫你影印議程嗎？', "That would be great, thanks.", '那太好了，謝謝。', 'I like the cover.', '我喜歡封面。', 'It was copied yesterday.', '那是昨天影印的。', '別人提議幫忙，回答「太好了，謝謝」。'],
  [550, 'Where', 'Where did you buy that laptop bag?', '你那個電腦包在哪裡買的？', 'At the mall near the station.', '車站附近的購物中心。', 'Last weekend.', '上週末。', 'It holds a lot.', '它很能裝。', '問 Where 要聽地點。Last weekend 是時間。'],
  [550, 'When', 'When will the new menu be ready?', '新菜單什麼時候好？', 'The chef is still working on it.', '主廚還在弄。', 'At the front desk.', '在前台。', 'I already ate.', '我已經吃了。', '間接回答：主廚還在弄＝還不確定何時好。'],
  [550, 'Who', 'Who left these documents on the copier?', '誰把這些文件留在影印機上？', 'They might be Mr. Han\'s.', '可能是韓先生的。', 'Two copies, please.', '請印兩份。', 'Yes, I left early.', '對，我提早離開了。', '問 Who 回答人名。left 在後者是「離開」，是一字多義陷阱。'],
  [550, 'Indirect', 'Is the meeting still on for three o\'clock?', '會議還是三點嗎？', 'Let me check the calendar.', '我查一下行事曆。', 'Yes, it was on the table.', '對，在桌上。', 'For about an hour.', '大約一小時。', '「我查一下」是多益很常見的正解。'],
  [550, 'Choice', 'Should we take a taxi or walk to the restaurant?', '我們要搭計程車還是走路去餐廳？', "It's only five minutes on foot.", '走路只要五分鐘。', 'Yes, we should.', '對，我們應該。', 'A table for four.', '四人桌。', '二選一的問題，用理由間接選「走路」。'],
  [550, 'How long', 'How long will the repairs take?', '維修要多久？', 'About two days.', '大約兩天。', 'Since last week.', '從上週開始。', 'At the repair shop.', '在修理廠。', '問 How long 要聽「多久」。Since 是「從何時」。'],
  [550, 'Suggestion', "Let's take a short break.", '我們稍微休息一下吧。', 'Good idea. I need some coffee.', '好主意，我需要咖啡。', 'It broke yesterday.', '它昨天壞了。', 'For a long time.', '很久了。', 'Let\'s 是提議，同意並補一句最自然。broke 和 break 是發音陷阱。'],
  [550, 'What', 'What time does the bank close today?', '銀行今天幾點關門？', 'At four thirty.', '四點半。', 'Near the post office.', '在郵局附近。', 'I closed my account.', '我把帳戶關了。', '問 What time 要聽時間。closed 是重複字陷阱。'],
  // ---- 750 ----
  [750, 'Indirect', 'When is the quarterly report due?', '季報什麼時候要交？', "The deadline was extended to Friday.", '截止日延到週五了。', 'In the top drawer.', '在最上層抽屜。', 'It was a good quarter.', '這一季表現不錯。', '用「延到週五」回答時間。quarter 是重複字陷阱。'],
  [750, 'Negative', "Didn't the shipment arrive yesterday?", '那批貨不是昨天就到了嗎？', "It's been delayed at customs.", '它在海關被延誤了。', 'Yes, I shipped it to you.', '對，我寄給你了。', 'A large order.', '一大筆訂單。', '否定問句常用「解釋狀況」回答：卡在海關＝還沒到。'],
  [750, 'Tag', "You've met our new director, haven't you?", '你見過我們新的主任了吧？', 'Only briefly at the reception.', '只在歡迎會上簡短見過。', 'Directions to the office.', '去辦公室的路線。', 'Yes, we meet on Mondays.', '對，我們週一開會。', 'director 和 directions 發音相近，是陷阱。'],
  [750, 'Choice', 'Do you want the report printed or sent by email?', '報告要印出來還是用電子郵件寄？', 'Email is fine.', '寄信就可以。', 'Yes, it was printed.', '對，印好了。', 'Thirty pages long.', '三十頁長。', '二選一，直接選 Email。Yes 不能回答二選一。'],
  [750, 'Why', "Why hasn't the conference room been cleaned?", '會議室為什麼還沒打掃？', 'The cleaning crew is running late.', '清潔人員遲到了。', 'Yes, it was very clean.', '對，很乾淨。', 'For the conference call.', '為了電話會議。', '問 Why 要聽原因：清潔人員遲到。'],
  [750, 'Indirect', 'Who will be replacing Ms. Tan while she\'s on leave?', 'Tan 小姐休假時誰代理？', "That hasn't been decided yet.", '還沒決定。', 'She left at noon.', '她中午離開了。', 'A new place.', '一個新地方。', '「還沒決定」是多益常見正解。leave／left 是重複字陷阱。'],
  [750, 'Suggestion', 'How about holding the training session online?', '把訓練課程改成線上如何？', 'That would save on travel costs.', '那可以省下交通費。', 'It was held in May.', '它在五月舉行。', 'About thirty trainees.', '大約三十名學員。', 'How about 是提議，回答好處表示同意。'],
  [750, 'Where', 'Where can I find last year\'s sales figures?', '去年的業績數字在哪裡？', "They're on the shared drive.", '在共用雲端硬碟裡。', 'They rose by ten percent.', '成長了百分之十。', 'Sales are up.', '業績上升。', '問 Where 要聽地點。業績數字成長是回答別的問題。'],
  [750, 'Yes/No', 'Has the client signed the contract yet?', '客戶簽約了嗎？', 'She wants to review it one more time.', '她想再看一遍。', 'Yes, the sign is outside.', '對，招牌在外面。', 'A two-year contract.', '一份兩年合約。', '間接回答：還想再看＝還沒簽。sign 當「招牌」是一字多義陷阱。'],
  [750, 'Request', 'Would you mind covering my shift on Saturday?', '你介意週六幫我代班嗎？', "Sorry, I'll be out of town.", '抱歉，我那天不在。', 'Yes, it was covered.', '對，有蓋住。', 'The night shift.', '夜班。', 'mind 問句，拒絕時說明理由最自然。'],
  [750, 'How', 'How did the product demonstration go?', '產品示範進行得如何？', 'Several clients placed orders.', '好幾位客戶下了訂單。', 'Go straight ahead.', '直走。', 'At the trade show.', '在商展。', '問結果如何，用「有客戶下單」間接說很成功。'],
  [750, 'Negative', "Isn't Mr. Reyes joining us for dinner?", 'Reyes 先生不是要跟我們吃晚餐嗎？', 'His flight was canceled.', '他的班機取消了。', 'Yes, it was delicious.', '對，很好吃。', 'At seven o\'clock.', '七點。', '用理由間接回答：班機取消＝不能來。'],
  [750, 'What', 'What did you think of the new logo design?', '你覺得新的標誌設計怎麼樣？', 'The colors are a bit too bright.', '顏色有點太亮。', 'I think it\'s on the desk.', '我想它在桌上。', 'The designer is new.', '設計師是新來的。', '問意見要給評價。I think 是重複字陷阱。'],
  [750, 'Statement', 'The air conditioner in Room 5 is making a strange noise.', '5 號室的冷氣發出怪聲。', "I'll call maintenance right away.", '我馬上打給維修部。', 'Yes, it was a nice room.', '對，那房間很棒。', 'Turn left at the end.', '走到底左轉。', '對方陳述問題，最自然的回應是處理它。'],
  [750, 'Choice', 'Is the workshop on Tuesday or Thursday?', '工作坊是週二還是週四？', "It's been moved to next week.", '它改到下週了。', 'Yes, it is.', '是的。', 'In the workshop.', '在工作坊裡。', '二選一的問題，有時正解是「兩個都不是」。'],
  [750, 'Indirect', 'How many people have signed up for the seminar?', '研討會有多少人報名？', 'Registration closes tomorrow.', '報名明天截止。', 'Sign here, please.', '請在這裡簽名。', 'It was a great seminar.', '研討會很棒。', '間接回答：明天才截止＝數字還沒確定。'],
  // ---- 900 ----
  [900, 'Indirect', 'Should we hire a temporary worker for the busy season?', '旺季要不要請臨時工？', 'Let\'s see what the budget allows.', '看預算允不允許吧。', 'It was a busy day.', '那天很忙。', 'Hire is spelled H-I-R-E.', 'hire 拼成 H-I-R-E。', '高分題常不直接說好或不好，而是說「看預算」。'],
  [900, 'Negative', "Haven't the new safety guidelines been posted?", '新的安全規範不是已經公告了嗎？', 'Legal is still reviewing the wording.', '法務還在審文字。', 'Yes, I posted the letter.', '對，我寄了那封信。', 'Safety glasses are required.', '必須戴護目鏡。', '用理由間接回答：法務還在審＝還沒公告。posted 一字多義是陷阱。'],
  [900, 'Tag', "The merger hasn't been announced publicly, has it?", '合併案還沒公開宣布，對吧？', 'Not until the board meets next week.', '要等下週董事會開完。', 'Yes, it was very loud.', '對，非常大聲。', 'In the public library.', '在公立圖書館。', '附加問句確認狀況，「要等董事會」表示還沒。public／publicly 是陷阱。'],
  [900, 'Statement', "I can't find the keys to the supply cabinet.", '我找不到備品櫃的鑰匙。', 'Mr. Ito borrowed them this morning.', '伊藤先生早上借走了。', 'It supplies the whole region.', '它供應整個地區。', 'The key point is cost.', '重點是成本。', '對方說找不到，回答「誰拿走了」最有幫助。key point 是一字多義陷阱。'],
  [900, 'Choice', 'Would you rather meet the client in person or over video?', '你比較想親自見客戶，還是視訊？', 'Whichever is more convenient for her.', '看她哪種比較方便。', 'Yes, she would.', '對，她會。', 'A new video camera.', '一台新攝影機。', '二選一的高分答案：「看對方方便」。'],
  [900, 'Why', 'Why was the product launch moved up?', '產品發表為什麼提前？', 'A competitor is releasing a similar item.', '競爭對手要推出類似產品。', 'It was moved upstairs.', '它被搬到樓上。', 'At the launch event.', '在發表會上。', 'moved up＝提前；moved upstairs＝搬到樓上，是發音陷阱。'],
  [900, 'Indirect', 'Who approved this expense?', '這筆費用是誰核准的？', 'It was under the limit, so it didn\'t need approval.', '金額在上限內，不用核准。', 'It was very expensive.', '它非常貴。', 'An approved list.', '一份核准名單。', '高分題：直接說明「不需要核准」，跳脫問句。'],
  [900, 'Suggestion', "Why don't you ask IT to reset your password?", '你何不請資訊部幫你重設密碼？', "I already submitted a request.", '我已經提出申請了。', 'Because I forgot it.', '因為我忘了。', 'It passed the test.', '它通過測試了。', "Why don't you 是建議。回答 Because 是陷阱；「已經申請了」最自然。"],
  [900, 'How', 'How soon can you deliver the replacement parts?', '替換零件最快多久能送到？', 'We can ship them overnight if needed.', '需要的話可以隔夜送達。', 'They were very soon.', '它們很快。', 'Part of the team.', '團隊的一部分。', 'How soon 問多快，「隔夜送達」最貼切。parts／part 是陷阱。'],
  [900, 'Yes/No', 'Do you know if the venue has a projector?', '你知道場地有沒有投影機嗎？', "I'll confirm with the event coordinator.", '我跟活動統籌確認一下。', 'Yes, I know the way.', '對，我知道路。', 'It was a great project.', '那是很棒的專案。', '「我確認一下」是常見正解。project／projector 是發音陷阱。'],
  [900, 'Statement', 'The quarterly figures look much better than expected.', '季報數字比預期好很多。', 'The new pricing must be working.', '新定價一定奏效了。', 'Yes, look at the figure skater.', '對，看那個花式滑冰選手。', 'Every three months.', '每三個月。', '對陳述做出合理推論。figure 一字多義是陷阱。'],
  [900, 'What', 'What should we do with the leftover brochures?', '剩下的手冊該怎麼處理？', 'Keep them for the trade show in May.', '留到五月的商展用。', 'They left over an hour ago.', '他們一個多小時前走了。', 'A new brochure design.', '新的手冊設計。', 'leftover／left over 發音一樣，是陷阱。'],
];
const EXTRA2: Part2Question[] = ROWS2.map((r, i) => {
  const [level, type, question, questionZh, ok, okZh, d1, d1Zh, d2, d2Zh, explanation] = r;
  const list: [string, string][] = [[d1, d1Zh], [d2, d2Zh]];
  const target = i % 3;
  list.splice(target, 0, [ok, okZh]);
  return {
    id: `p2-x${String(i + 1).padStart(2, '0')}`,
    level,
    type,
    question,
    questionZh,
    options: { A: list[0][0], B: list[1][0], C: list[2][0] },
    optionsZh: { A: list[0][1], B: list[1][1], C: list[2][1] },
    answer: 'ABC'[target] as Letter3,
    explanation,
  };
});

export const PART2: Part2Question[] = [...BASE, ...EXTRA2];

