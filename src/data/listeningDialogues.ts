import type { Level } from './levels';

// 聽力 Part 3／4 情境短對話：12 組、30 題（每組 2–3 題）
// A／B 是兩位說話者（播放時用不同音高），Part 4 是一個人的廣播或留言。

export interface DialogueLine {
  s: 'A' | 'B';
  en: string;
  zh: string;
}
export interface DialogueQuestion {
  id: string;
  q: string;
  qZh: string;
  options: string[];
  answer: number;
  /** 一行白話解析 */
  explain: string;
}
export interface Dialogue {
  id: string;
  level: Level;
  part: 3 | 4;
  title: string;
  lines: DialogueLine[];
  questions: DialogueQuestion[];
}

type RawQ = [string, string, string, number, string];
const D = (id: string, level: Level, part: 3 | 4, title: string, lines: [DialogueLine['s'], string, string][], qs: RawQ[]): Dialogue => ({
  id,
  level,
  part,
  title,
  lines: lines.map(([s, en, zh]) => ({ s, en, zh })),
  questions: qs.map(([q, qZh, opts, answer, explain], i) => {
    // 把正確答案輪流放到不同位置
    const list = opts.split('|');
    const target = (Number(id.slice(-2)) * 3 + i) % list.length;
    const others = list.filter((_, k) => k !== answer);
    others.splice(target, 0, list[answer]);
    return { id: `${id}-q${i + 1}`, q, qZh, options: others, answer: target, explain };
  }),
});

export const DIALOGUES: Dialogue[] = [
  D('ld-01', 550, 3, '影印機壞了', [
    ['A', "Hi, Tom. The copy machine on the third floor isn't working again.", '嗨 Tom，三樓的影印機又壞了。'],
    ['B', "Oh no. I have to print twenty handouts for the two o'clock meeting.", '糟糕，我要印二十份兩點開會的講義。'],
    ['A', 'You can use the one in the sales office. I already called the repair company.', '你可以用業務部那台，我已經打給維修公司了。'],
    ['B', 'Great, thanks. I’ll go there now.', '太好了，謝謝，我現在就過去。'],
  ], [
    ['What is the problem?', '出了什麼問題？', 'A copy machine is broken.|A meeting was canceled.|The handouts are missing.|The office is locked.', 0, '一開始就說影印機壞了（isn\'t working）'],
    ['What will the man probably do next?', '男子接下來可能會做什麼？', 'Call a repair company|Go to the sales office|Cancel the meeting|Buy a new printer', 1, '他最後說 I\'ll go there now，就是去業務部'],
    ['What time is the meeting?', '會議幾點？', "At 10 o'clock|At 12 o'clock|At 2 o'clock|At 3 o'clock", 2, "聽到 the two o'clock meeting"],
  ]),
  D('ld-02', 550, 3, '訂位', [
    ['A', "Good evening, Rosa's Kitchen. How can I help you?", '晚安，Rosa 餐廳您好，請問需要什麼服務？'],
    ['B', "Hi, I'd like to book a table for four this Friday at seven.", '嗨，我想訂這週五七點四人的位子。'],
    ['A', "I'm sorry, seven is full. Is eight o'clock OK?", '抱歉七點滿了，八點可以嗎？'],
    ['B', 'Sure, eight is fine. The name is Kevin Wang.', '好，八點可以，名字是王凱文。'],
  ], [
    ['Where does the woman work?', '女子在哪裡工作？', 'At a hotel|At a restaurant|At a bank|At a bookstore', 1, "她接電話說 Rosa's Kitchen，是餐廳"],
    ['What time will the man arrive?', '男子會幾點到？', 'At 4:00|At 6:00|At 7:00|At 8:00', 3, '七點客滿，最後改 eight o\'clock'],
  ]),
  D('ld-03', 550, 4, '車站廣播', [
    ['A', 'Attention, passengers. The 10:15 train to Kaohsiung will leave from platform 3, not platform 5. The train is running about ten minutes late. We are sorry for the delay. Thank you for your patience.', '各位旅客請注意：10:15 往高雄的列車改在第 3 月台發車，不是第 5 月台。列車大約晚十分鐘，造成延誤非常抱歉，感謝耐心等候。'],
  ], [
    ['Where is this announcement being made?', '這段廣播在哪裡播放？', 'At an airport|At a train station|On a bus|In a shopping mall', 1, '聽到 train、platform，是火車站'],
    ['What has changed?', '什麼改變了？', 'The ticket price|The destination|The platform|The train number', 2, 'platform 3, not platform 5 → 月台改了'],
    ['How late is the train?', '列車晚了多久？', 'About 5 minutes|About 10 minutes|About 15 minutes|About 30 minutes', 1, '聽到 about ten minutes late'],
  ]),
  D('ld-04', 550, 3, '找會議室', [
    ['A', "Excuse me, I'm looking for Room 402. I have an interview there at nine.", '不好意思，我在找 402 室，九點在那裡面試。'],
    ['B', 'Take the elevator to the fourth floor and turn left. It’s next to the kitchen.', '搭電梯到四樓左轉，就在茶水間旁邊。'],
    ['A', 'Thank you. Do I need a visitor pass?', '謝謝，我需要訪客證嗎？'],
    ['B', 'Yes. Please sign in here first, and I’ll give you one.', '需要，請先在這裡登記，我給你一張。'],
  ], [
    ['Why is the man visiting the building?', '男子為什麼來這棟大樓？', 'To deliver a package|To attend an interview|To fix the elevator|To meet a friend', 1, '他說 I have an interview there'],
    ['What does the woman ask the man to do?', '女子請男子做什麼？', 'Sign in|Wait outside|Call his manager|Come back later', 0, '她說 Please sign in here first'],
  ]),
  D('ld-05', 750, 3, '出差機票', [
    ['A', 'Linda, did you book the flights for the Tokyo trip yet?', 'Linda，東京出差的機票訂了嗎？'],
    ['B', "Not yet. The morning flight is sold out, so I'm checking the afternoon ones.", '還沒，早上的班機賣完了，我在看下午的。'],
    ['A', 'An afternoon flight is fine, but we need to be there before the client dinner at seven.', '下午的可以，但七點和客戶的晚餐前要到。'],
    ['B', "There's one that lands at four. I'll book it and send you the details.", '有一班四點降落，我來訂，再把細節寄給你。'],
  ], [
    ['Where are the speakers going?', '兩人要去哪裡？', 'Seoul|Tokyo|Singapore|Bangkok', 1, '一開始就說 the Tokyo trip'],
    ['Why can’t they take the morning flight?', '為什麼不能搭早上的班機？', 'It is too expensive.|It is sold out.|It was canceled.|It leaves too early.', 1, '聽到 The morning flight is sold out'],
    ['What will the woman do next?', '女子接下來會做什麼？', 'Call the client|Book a flight|Cancel the dinner|Reserve a hotel', 1, "她說 I'll book it"],
  ]),
  D('ld-06', 750, 4, '語音留言', [
    ['A', "Hello, this is Mark from Bright Office Supplies. I'm calling about your order of printer ink. Two of the colors are out of stock until next Wednesday. We can send the other items today, or we can wait and ship everything together. Please call me back at 555-0142 to let me know.", '您好，我是 Bright 辦公用品的 Mark，來電是關於您訂的印表機墨水。有兩種顏色要到下週三才有貨。我們可以今天先寄其他商品，或等到齊再一起寄。請回電 555-0142 告訴我。'],
  ], [
    ['Why is the speaker calling?', '說話者為什麼打來？', 'To confirm a payment|To explain a stock problem|To offer a discount|To change a delivery address', 1, '有兩色 out of stock，是說明缺貨'],
    ['What does the speaker ask the listener to do?', '說話者請聽者做什麼？', 'Visit the store|Return the ink|Call him back|Pay online', 2, '最後說 Please call me back'],
  ]),
  D('ld-07', 750, 3, '新人訓練', [
    ['A', "Ms. Park, the new interns start on Monday. Should we hold their training in the main conference room?", '朴小姐，新實習生週一報到，訓練要在大會議室嗎？'],
    ['B', "That room is being painted until Tuesday. Let's use the training center on the second floor instead.", '那間會議室在粉刷到週二，改用二樓的訓練中心吧。'],
    ['A', 'OK. I’ll update the schedule and email it to everyone.', '好，我會更新時程並寄給大家。'],
  ], [
    ['Who is starting work on Monday?', '誰週一開始上班？', 'A new manager|Some interns|A painter|A client', 1, '聽到 the new interns start on Monday'],
    ['Why can’t they use the conference room?', '為什麼不能用會議室？', 'It is too small.|It is being painted.|It is already booked.|It has no projector.', 1, 'is being painted → 正在粉刷'],
    ['What will the man do?', '男子會做什麼？', 'Paint the room|Call the interns|Send an updated schedule|Order lunch', 2, "他說 I'll update the schedule and email it"],
  ]),
  D('ld-08', 750, 3, '退貨', [
    ['A', "Hi, I bought this jacket last week, but it's too small. Can I exchange it?", '嗨，我上週買了這件外套但太小，可以換嗎？'],
    ['B', 'Of course. Do you have your receipt?', '當然，您有收據嗎？'],
    ['A', "Yes, here it is. Do you have it in a large?", '有，在這裡。有大號的嗎？'],
    ['B', "We're out of large in this color, but we have it in navy.", '這個顏色大號賣完了，但深藍色有。'],
  ], [
    ['What does the man want to do?', '男子想做什麼？', 'Get a refund|Exchange a jacket|Buy a new jacket|Fix a zipper', 1, '他問 Can I exchange it?'],
    ['What does the woman say about the large size?', '女子說大號怎麼了？', 'It is on sale.|It is only in another color.|It will arrive tomorrow.|It is too expensive.', 1, '這色沒了，但 navy 有'],
  ]),
  D('ld-09', 900, 3, '預算會議', [
    ['A', 'Have you seen the figures for the third quarter? Our marketing costs went up by nearly 20 percent.', '你看過第三季數字了嗎？行銷費用漲了將近兩成。'],
    ['B', 'I have. Most of that came from the online ad campaign, but it also brought in a lot of new customers.', '看過了，大多來自網路廣告，但也帶來很多新客戶。'],
    ['A', 'True. Still, the board wants us to cut spending next quarter.', '沒錯，不過董事會要我們下季削減開支。'],
    ['B', "Then let's prepare a few options before Thursday's meeting.", '那我們在週四開會前準備幾個方案吧。'],
  ], [
    ['What are the speakers mainly discussing?', '兩人主要在討論什麼？', 'Hiring new staff|Marketing expenses|A product launch|Office rent', 1, '整段在講 marketing costs 漲了'],
    ['What does the woman say about the ad campaign?', '女子對廣告活動怎麼說？', 'It was canceled.|It attracted new customers.|It was cheap.|It failed.', 1, 'brought in a lot of new customers'],
    ['What will the speakers do before Thursday?', '週四前兩人要做什麼？', 'Meet the board|Prepare some options|Launch a new campaign|Hire an agency', 1, "let's prepare a few options"],
  ]),
  D('ld-10', 900, 4, '公司公告', [
    ['A', "Good morning, everyone. Before we begin, I'd like to announce that our Kaohsiung branch has exceeded its sales target for the year, two months ahead of schedule. To celebrate, all staff are invited to a dinner on Friday evening. Please confirm your attendance with Janet by Wednesday so that we can finalize the reservation.", '大家早，開始前先宣布：高雄分公司提前兩個月達成年度業績目標。為了慶祝，邀請全體同仁週五晚上聚餐，請在週三前向 Janet 確認是否出席，方便我們確定訂位。'],
  ], [
    ['What is the speaker announcing?', '說話者在宣布什麼？', 'A new branch opening|A sales achievement|A schedule change|A new manager', 1, 'exceeded its sales target → 業績達標'],
    ['What are listeners asked to do by Wednesday?', '聽者要在週三前做什麼？', 'Submit a report|Confirm attendance|Book a restaurant|Pay a fee', 1, 'confirm your attendance with Janet by Wednesday'],
  ]),
  D('ld-11', 900, 3, '合約延期', [
    ['A', "Mr. Liu, the supplier just told us they can't deliver the parts until the 20th.", '劉先生，供應商剛說零件要到 20 號才能交。'],
    ['B', "That's a problem. Our production line needs them by the 15th.", '這就麻煩了，我們產線 15 號前就要。'],
    ['A', 'They offered to ship half of the order by the 12th if we pay for express delivery.', '他們說如果我們付快遞費，可以在 12 號前先寄一半。'],
    ['B', 'Let’s accept that. Half should keep us running until the rest arrives.', '就這麼辦，一半應該撐得到其餘的送到。'],
  ], [
    ['What problem do the speakers have?', '兩人遇到什麼問題？', 'A delivery will be late.|A machine is broken.|A client canceled an order.|Prices went up.', 0, '零件要到 20 號才能交，晚了'],
    ['What does the supplier offer?', '供應商提出什麼方案？', 'A discount|A partial early shipment|Free parts|A new contract', 1, '先寄一半（half of the order）'],
    ['What does the man decide to do?', '男子決定怎麼做？', 'Find another supplier|Accept the offer|Stop production|Cancel the order', 1, "Let's accept that"],
  ]),
  D('ld-12', 900, 3, '研討會講者', [
    ['A', 'Our keynote speaker for the conference just canceled because of a family emergency.', '研討會的主講人因家裡急事取消了。'],
    ['B', 'That’s unfortunate. Could we ask Dr. Hsieh? She spoke at our event two years ago and was very popular.', '真可惜。可以找謝博士嗎？她兩年前來我們活動演講很受歡迎。'],
    ['A', "Good idea. I'll call her office this afternoon.", '好主意，我今天下午打給她辦公室。'],
  ], [
    ['Why did the keynote speaker cancel?', '主講人為什麼取消？', 'A flight delay|A family emergency|An illness|A schedule conflict', 1, '聽到 because of a family emergency'],
    ['What will the woman do this afternoon?', '女子今天下午會做什麼？', 'Call Dr. Hsieh’s office|Cancel the conference|Write a speech|Book a venue', 0, "I'll call her office this afternoon"],
  ]),
];

export const DIALOGUE_Q_MAP = new Map(DIALOGUES.flatMap((d) => d.questions.map((q) => [q.id, { dialogue: d, question: q }] as const)));
