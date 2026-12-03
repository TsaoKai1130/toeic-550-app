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

export const PART2: Part2Question[] = [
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
