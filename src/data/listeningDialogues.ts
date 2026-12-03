import type { Level } from './levels';

// 聽力 Part 3／4 情境短對話＋獨白廣播：30 組、90 題（每組 2–4 題）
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
  // ================= 第二批：18 組／60 題（Part 3 雙人對話＋Part 4 獨白廣播） =================
  D('ld-13', 550, 3, '影印機卡紙', [
    ['A', 'Excuse me, do you know how to fix this copier? It keeps jamming.', '不好意思，你知道這台影印機怎麼修嗎？一直卡紙。'],
    ['B', 'Try opening the side panel. The paper usually gets stuck there.', '打開側邊蓋子看看，紙通常卡在那裡。'],
    ['A', 'I already did that, and it still shows an error.', '我已經開過了，還是顯示錯誤。'],
    ['B', 'Then you can use the one in the hallway. I\'ll report this one to the office manager.', '那你先用走廊那台，我去跟辦公室主任報修。'],
  ], [
    ['What problem does the woman mention?', '女子提到什麼問題？', 'A machine keeps jamming.|A door is locked.|A file was deleted.|A light is broken.', 0, '一開始就說 It keeps jamming（一直卡紙）'],
    ['What does the man suggest?', '男子建議什麼？', 'Using another copier|Buying new paper|Calling a technician herself|Printing fewer pages', 0, 'you can use the one in the hallway'],
    ['What will the man do next?', '男子接下來會做什麼？', 'Report the problem|Open the side panel|Order more paper|Leave the office', 0, "I'll report this one to the office manager"],
  ]),
  D('ld-14', 550, 4, '機場廣播：登機門變更', [
    ['A', 'Attention, passengers on Sky Air Flight 208 to Bangkok.', '搭乘天空航空 208 班機前往曼谷的旅客請注意。'],
    ['A', 'Your departure gate has been changed from Gate 12 to Gate 25.', '您的登機門已由 12 號改為 25 號。'],
    ['A', 'Boarding will begin in twenty minutes. Passengers with small children may board first.', '二十分鐘後開始登機，攜帶幼童的旅客可優先登機。'],
    ['A', 'Please have your boarding pass and passport ready. Thank you.', '請準備好登機證與護照，謝謝。'],
  ], [
    ['Where is the announcement being made?', '這段廣播在哪裡播放？', 'At an airport|At a train station|On a bus|In a hotel', 0, '提到 Flight、Gate、boarding，是機場'],
    ['What has changed?', '什麼改變了？', 'The gate number|The departure time|The destination|The airline', 0, 'gate has been changed from Gate 12 to Gate 25'],
    ['Who may board first?', '誰可以先登機？', 'Passengers with small children|Business class passengers|Airline staff|Elderly passengers only', 0, 'Passengers with small children may board first'],
  ]),
  D('ld-15', 550, 3, '訂會議室', [
    ['A', 'Hi, I\'d like to book the large meeting room for Thursday afternoon.', '嗨，我想預約週四下午的大會議室。'],
    ['B', 'Let me check... I\'m sorry, it\'s already reserved from one to four.', '我查一下……抱歉，一點到四點已經被訂走了。'],
    ['A', 'Hmm. We have twelve people coming from the Osaka office.', '嗯，我們有十二個人從大阪辦公室過來。'],
    ['B', 'Room 3B holds fifteen people, and it\'s free all afternoon.', '3B 室可以坐十五人，整個下午都空著。'],
    ['A', 'Perfect. Please book it from two to five, and could you add a video connection?', '太好了，請幫我訂兩點到五點，可以加上視訊連線嗎？'],
  ], [
    ['What does the woman want to do?', '女子想做什麼？', 'Reserve a room|Cancel a meeting|Hire new staff|Visit Osaka', 0, "I'd like to book the large meeting room"],
    ['How many people are coming from Osaka?', '有幾個人從大阪來？', 'Twelve|Four|Fifteen|Five', 0, 'twelve people coming from the Osaka office'],
    ['What does the woman ask for?', '女子要求什麼？', 'A video connection|Lunch for the group|A larger screen|Parking passes', 0, 'could you add a video connection'],
    ['Why is the large room unavailable?', '大會議室為什麼不能用？', 'Someone else reserved it.|It is being cleaned.|It is too small.|Its projector is broken.', 0, "it's already reserved from one to four"],
  ]),
  D('ld-16', 550, 4, '語音留言：牙醫預約', [
    ['A', 'Hello, this is Mia from Bright Smile Dental Clinic calling for Mr. David Wu.', '您好，我是亮白牙醫診所的 Mia，找吳大衛先生。'],
    ['A', 'I\'m calling to remind you of your appointment tomorrow at 10:30 A.M.', '提醒您明天上午十點半有預約。'],
    ['A', 'Please arrive ten minutes early to fill out a short health form.', '請提早十分鐘到，填一份簡單的健康問卷。'],
    ['A', 'If you need to change the time, call us back at 555-0142. See you tomorrow.', '如需改時間，請回電 555-0142，明天見。'],
  ], [
    ['What is the purpose of the call?', '這通電話的目的是什麼？', 'To remind a patient of an appointment|To cancel an appointment|To advertise a new clinic|To ask for payment', 0, "I'm calling to remind you of your appointment"],
    ['What is Mr. Wu asked to do?', '吳先生被要求做什麼？', 'Arrive early|Bring a friend|Pay in advance|Call a doctor', 0, 'Please arrive ten minutes early'],
    ['Why should the listener call back?', '聽者什麼情況下要回電？', 'To change the time|To get directions|To order medicine|To give feedback', 0, 'If you need to change the time, call us back'],
  ]),
  D('ld-17', 550, 3, '換尺寸', [
    ['A', 'Hi, I bought this jacket here last week, but it\'s too small.', '嗨，我上週在這裡買了這件外套，但太小了。'],
    ['B', 'No problem. Do you have your receipt?', '沒問題，您有帶收據嗎？'],
    ['A', 'Yes, here it is. Do you have it in a large?', '有，在這裡。有大號的嗎？'],
    ['B', 'We\'re out of large in black, but we have it in navy blue.', '黑色大號賣完了，但有深藍色。'],
    ['A', 'Navy is fine. I\'ll take that one.', '深藍色可以，我就換那件。'],
  ], [
    ['Where is the conversation taking place?', '對話發生在哪裡？', 'In a clothing store|In a restaurant|At a bank|At a post office', 0, 'jacket、receipt、尺寸，是服飾店'],
    ['What is the problem with the jacket?', '外套有什麼問題？', 'It is too small.|It is damaged.|It is the wrong color.|It is too expensive.', 0, "it's too small"],
    ['What will the woman most likely do?', '女子最可能做什麼？', 'Exchange it for a navy jacket|Get a full refund|Come back next week|Buy a second jacket', 0, "Navy is fine. I'll take that one."],
  ]),
  D('ld-18', 550, 4, '工廠參觀導覽說明', [
    ['A', 'Good morning, everyone, and welcome to the Fresh Valley juice factory.', '大家早安，歡迎來到清新谷果汁工廠。'],
    ['A', 'Our tour will last about forty-five minutes.', '導覽大約四十五分鐘。'],
    ['A', 'For safety reasons, please wear the hairnets and stay behind the yellow lines.', '為了安全，請戴上髮網並站在黃線後面。'],
    ['A', 'At the end of the tour, you\'ll be able to taste three of our new flavors in the gift shop.', '導覽結束時，可以在禮品店試喝三種新口味。'],
  ], [
    ['Who most likely is the speaker?', '說話者最可能是誰？', 'A tour guide|A delivery driver|A store cashier|A news reporter', 0, 'welcome…Our tour will last，是導覽員'],
    ['What are listeners asked to do?', '聽眾被要求做什麼？', 'Wear hairnets|Turn off their phones|Sign a form|Leave their bags outside', 0, 'please wear the hairnets'],
    ['What will happen at the end of the tour?', '導覽最後會有什麼？', 'Visitors will try new drinks.|Visitors will meet the owner.|A video will be shown.|A bus will arrive.', 0, 'taste three of our new flavors'],
  ]),
  D('ld-19', 750, 3, '延誤的出貨', [
    ['A', 'Raj, have you heard from the supplier about the steel parts?', 'Raj，供應商有回覆鋼製零件的事嗎？'],
    ['B', 'Yes, they called this morning. There\'s a problem at the port, so the shipment will be about a week late.', '有，他們今早來電。港口出了狀況，貨大約會晚一週。'],
    ['A', 'A week? That puts our production schedule at risk.', '一週？那我們的生產時程就危險了。'],
    ['B', 'I know. I\'ve asked another vendor in Taichung for a quote, just in case.', '我知道，我已經跟台中另一家廠商要報價了，以防萬一。'],
    ['A', 'Good thinking. Send it to me as soon as it comes in, and I\'ll talk to the plant manager.', '想得周到。報價一到就寄給我，我去跟廠長談。'],
  ], [
    ['What problem are the speakers discussing?', '說話者在討論什麼問題？', 'A delayed shipment|A broken machine|A budget cut|A missing invoice', 0, 'the shipment will be about a week late'],
    ['What caused the problem?', '問題是什麼造成的？', 'An issue at the port|Bad weather|A pricing error|A labor shortage at the factory', 0, "There's a problem at the port"],
    ['What has the man already done?', '男子已經做了什麼？', 'Requested a quote from another vendor|Canceled the order|Called the plant manager|Paid an extra fee', 0, "I've asked another vendor in Taichung for a quote"],
    ['What does the woman say she will do?', '女子說她會做什麼？', 'Speak with the plant manager|Visit the port|Write to the supplier|Change the product design', 0, "I'll talk to the plant manager"],
  ]),
  D('ld-20', 750, 4, '電話語音選單', [
    ['A', 'Thank you for calling Metro Bank customer service.', '感謝您致電都會銀行客服。'],
    ['A', 'To check your account balance, press one. To report a lost or stolen card, press two.', '查詢帳戶餘額請按一，掛失信用卡請按二。'],
    ['A', 'For questions about home loans, press three.', '房貸問題請按三。'],
    ['A', 'Please note that our branches will close at noon this Friday for a national holiday.', '請注意，本週五因國定假日，分行將於中午關閉。'],
    ['A', 'You can still use our mobile app twenty-four hours a day.', '您仍可全天 24 小時使用我們的手機 App。'],
  ], [
    ['What should a caller do to report a lost card?', '要掛失卡片該按什麼？', 'Press two|Press one|Press three|Stay on the line', 0, 'To report a lost or stolen card, press two'],
    ['What is mentioned about this Friday?', '關於本週五提到什麼？', 'Branches will close early.|A new branch will open.|Loan rates will change.|The app will be updated.', 0, 'branches will close at noon this Friday'],
    ['What does the speaker imply about the mobile app?', '說話者暗示手機 App 怎樣？', 'It can be used during the holiday.|It is no longer available.|It charges a fee.|It needs to be updated.', 0, 'You can still use our mobile app twenty-four hours a day'],
  ]),
  D('ld-21', 750, 3, '新人訓練安排', [
    ['A', 'Ms. Kim, the three new hires start on Monday. Is the training room ready?', '金小姐，三位新人週一報到，訓練室準備好了嗎？'],
    ['B', 'Almost. The laptops arrived, but IT hasn\'t installed the software yet.', '差不多了，筆電到了，但資訊部還沒灌軟體。'],
    ['A', 'They\'ll need it for the first session at nine.', '九點第一堂課就要用到。'],
    ['B', 'I\'ll ask IT to come in early on Monday. In the meantime, could you print the employee handbooks?', '我請資訊部週一早點來。這段時間可以麻煩你印員工手冊嗎？'],
  ], [
    ['What will happen on Monday?', '週一會發生什麼事？', 'New employees will start work.|An office will move.|A client will visit.|Laptops will be returned.', 0, 'the three new hires start on Monday'],
    ['What is not ready yet?', '什麼還沒準備好？', 'The software|The training room|The laptops|The schedule', 0, "IT hasn't installed the software yet"],
    ['What does the woman ask the man to do?', '女子請男子做什麼？', 'Print some handbooks|Call the new hires|Set up the laptops|Change the start time', 0, 'could you print the employee handbooks'],
  ]),
  D('ld-22', 750, 4, '火車站廣播：延誤', [
    ['A', 'May I have your attention, please.', '各位旅客請注意。'],
    ['A', 'The 4:15 express train to Taichung is running approximately thirty minutes behind schedule due to a signal problem.', '4 點 15 分開往台中的自強號，因號誌故障將延誤約三十分鐘。'],
    ['A', 'Passengers who need to arrive earlier may take the 4:20 local train from Platform 2, which makes all stops.', '需要早點抵達的旅客，可搭 4 點 20 分從第二月台出發、每站停靠的區間車。'],
    ['A', 'Express tickets will be accepted on the local train. We apologize for the inconvenience.', '自強號車票可搭乘區間車，造成不便敬請見諒。'],
  ], [
    ['Why is the express train delayed?', '自強號為什麼延誤？', 'There is a signal problem.|The weather is bad.|A driver is sick.|The tracks are being cleaned.', 0, 'due to a signal problem'],
    ['What does the speaker suggest some passengers do?', '說話者建議部分旅客怎麼做？', 'Take a local train|Wait in the lounge|Buy a new ticket|Take a bus', 0, 'may take the 4:20 local train'],
    ['What is mentioned about express tickets?', '關於自強號車票提到什麼？', 'They can be used on the local train.|They will be refunded.|They must be exchanged.|They are sold out.', 0, 'Express tickets will be accepted on the local train'],
  ]),
  D('ld-23', 750, 3, '客戶抱怨帳單', [
    ['A', 'Good afternoon, Star Mobile. How can I help you?', '午安，星星電信，請問有什麼需要協助？'],
    ['B', 'Hi, my bill this month is almost double what I usually pay.', '嗨，我這個月的帳單幾乎是平常的兩倍。'],
    ['A', 'Let me take a look. It seems you were charged for international roaming.', '我看一下，您好像被收了國際漫遊費。'],
    ['B', 'That\'s strange. I was in Japan, but I bought a local SIM card there.', '奇怪，我是去了日本，但我在那裡買了當地 SIM 卡。'],
    ['A', 'Your phone may have connected automatically when you landed. I can remove half of the charge as a one-time courtesy.', '您落地時手機可能自動連線了。我可以特別幫您減免一半的費用，僅限這一次。'],
  ], [
    ['Why is the woman calling?', '女子為什麼打電話？', 'Her bill is higher than usual.|She wants a new phone.|Her phone is broken.|She lost her SIM card.', 0, 'my bill this month is almost double'],
    ['What does the woman say she did in Japan?', '女子說她在日本做了什麼？', 'Bought a local SIM card|Lost her phone|Opened a bank account|Changed her plan', 0, 'I bought a local SIM card there'],
    ['What does the man offer?', '男子提供什麼？', 'A partial refund of the charge|A free phone|A new contract|A full refund of the bill', 0, 'remove half of the charge as a one-time courtesy'],
    ['Why does the man say "Your phone may have connected automatically"?', '男子說「手機可能自動連線了」是為了什麼？', 'To explain the extra charge|To suggest buying a new phone|To blame the airline|To describe a new service', 0, '解釋為什麼會被收漫遊費'],
  ]),
  D('ld-24', 750, 4, '會議開場：介紹講者', [
    ['A', 'Good morning, and welcome to the third annual Green Logistics Forum.', '早安，歡迎參加第三屆綠色物流論壇。'],
    ['A', 'Our first speaker is Dr. Elena Ruiz, who has spent fifteen years helping shipping companies cut their fuel use.', '第一位講者是 Elena Ruiz 博士，她花了十五年協助航運公司減少燃料使用。'],
    ['A', 'Before we begin, a quick reminder: lunch will be served in the east hall, not the main lobby as printed in your program.', '開始前提醒一下：午餐改在東廳供應，不是手冊上印的大廳。'],
    ['A', 'Now, please join me in welcoming Dr. Ruiz.', '現在請大家掌聲歡迎 Ruiz 博士。'],
  ], [
    ['What is the topic of the forum?', '論壇主題是什麼？', 'Environmentally friendly shipping|Online marketing|Hotel management|Office design', 0, 'Green Logistics；幫航運公司減少燃料'],
    ['What is Dr. Ruiz known for?', 'Ruiz 博士以什麼著稱？', 'Helping companies reduce fuel use|Designing ships|Writing travel guides|Teaching languages', 0, 'helping shipping companies cut their fuel use'],
    ['What does the speaker imply about the program?', '說話者暗示手冊怎樣？', 'It contains an error.|It was printed late.|It is only available online.|It lists too many speakers.', 0, 'not the main lobby as printed in your program'],
  ]),
  D('ld-25', 900, 3, '辦公室搬遷預算', [
    ['A', 'Hannah, the moving company sent their final quote for the office relocation. It\'s fifteen percent over our budget.', 'Hannah，搬家公司寄來辦公室搬遷的最終報價，超出預算百分之十五。'],
    ['B', 'Did they include packing services? We could do that part ourselves.', '有包含打包服務嗎？那部分我們可以自己來。'],
    ['A', 'They did. If we pack our own files, they\'ll take off about ten percent.', '有。如果我們自己打包文件，他們會少收大約百分之十。'],
    ['B', 'That still leaves us a little over. What if we move on a weekend instead of a Friday?', '那還是超出一點。改週末搬而不是週五呢？'],
    ['A', 'Actually, their weekend rate is higher. But we could ask finance to cover the difference from the equipment budget.', '其實他們週末收費更高。不過可以請財務部從設備預算補差額。'],
  ], [
    ['What is the problem with the quote?', '報價有什麼問題？', 'It is higher than the budget.|It arrived late.|It has no date.|It is missing a signature.', 0, "It's fifteen percent over our budget"],
    ['What does the woman suggest first?', '女子先提出什麼建議？', 'Packing their own files|Finding a new company|Moving fewer desks|Delaying the move', 0, 'We could do that part ourselves'],
    ['Why does the man reject the weekend idea?', '男子為什麼否決週末搬的想法？', 'It would cost more.|The building is closed.|Staff are unavailable.|The trucks are booked.', 0, 'their weekend rate is higher'],
    ['What will the speakers probably ask the finance department to do?', '他們可能會請財務部做什麼？', 'Use money from another budget|Approve overtime pay|Find a cheaper office|Cancel the move', 0, 'cover the difference from the equipment budget'],
  ]),
  D('ld-26', 900, 4, '物流調度更新', [
    ['A', 'This is an update for all drivers on the northern routes.', '這是給北區路線所有司機的更新通知。'],
    ['A', 'Highway 3 is closed between exits 42 and 50 because of a landslide, and it isn\'t expected to reopen until tomorrow evening.', '3 號國道 42 到 50 出口間因土石流封閉，預計明晚才會重新開放。'],
    ['A', 'If your deliveries are in Hsinchu, please take Highway 1 instead and allow an extra forty minutes.', '如果你的配送點在新竹，請改走 1 號國道，並多預留四十分鐘。'],
    ['A', 'Customers on your list have already been notified, so you don\'t need to call them. Just update your arrival times in the app.', '名單上的客戶都已收到通知，你們不必打電話，只要在 App 更新抵達時間即可。'],
  ], [
    ['Who is the message intended for?', '這則訊息是給誰的？', 'Delivery drivers|Hotel guests|Factory workers|Train passengers', 0, 'all drivers on the northern routes'],
    ['What are some listeners told to do?', '部分聽者被要求做什麼？', 'Take a different highway|Return to the warehouse|Wait until tomorrow|Cancel their deliveries', 0, 'please take Highway 1 instead'],
    ['What does the speaker imply about the customers?', '說話者暗示客戶怎樣？', 'They already know about the delays.|They will cancel orders.|They want refunds.|They have changed addresses.', 0, 'Customers…have already been notified'],
  ]),
  D('ld-27', 900, 3, '供應商談判', [
    ['A', 'Mr. Sato, we\'d like to place a larger order next quarter, about five thousand units.', '佐藤先生，我們下一季想下更大的訂單，大約五千個。'],
    ['B', 'That\'s great news. At that volume, we can offer a six percent discount.', '好消息，這個量我們可以給百分之六的折扣。'],
    ['A', 'We were hoping for something closer to ten, given that we\'ve been customers for eight years.', '考慮到我們合作八年了，我們希望能接近百分之十。'],
    ['B', 'I understand. I can\'t go that high on price, but I could include free express shipping, which is worth about three percent.', '我了解。價格沒辦法降那麼多，但我可以附上免費快遞，大約值百分之三。'],
  ], [
    ['What are the speakers mainly discussing?', '說話者主要在討論什麼？', 'The terms of an order|A job opening|A product defect|A trade show schedule', 0, '討論大訂單的折扣條件'],
    ['Why does the woman mention eight years?', '女子為什麼提到八年？', 'To ask for a better discount|To complain about service|To describe her career|To explain a delay', 0, '用長期合作要求更好的折扣'],
    ['What does the man offer?', '男子提供什麼？', 'Free express shipping|A ten percent discount|Extra units at no cost|A longer warranty', 0, 'I could include free express shipping'],
    ['How much of a price discount does the man first offer?', '男子一開始提出多少折扣？', 'Six percent|Three percent|Eight percent|Ten percent', 0, 'we can offer a six percent discount'],
  ]),
  D('ld-28', 900, 4, '新聞：本地企業擴廠', [
    ['A', 'In business news, Lumen Electronics announced today that it will build a second factory in the southern science park.', '商業新聞：明亮電子今天宣布將在南部科學園區興建第二座工廠。'],
    ['A', 'The facility, scheduled to open in two years, is expected to create about eight hundred jobs.', '新廠預計兩年後啟用，可望創造約八百個工作機會。'],
    ['A', 'The company says it chose the location because of its access to the port and a strong local talent pool.', '公司表示選擇此地是因為鄰近港口，且當地人才充足。'],
    ['A', 'Some residents, however, have raised concerns about traffic. A public meeting will be held next Tuesday at City Hall.', '不過部分居民擔心交通問題，下週二將在市政府舉行公開說明會。'],
  ], [
    ['What is the news report mainly about?', '這則新聞主要在講什麼？', 'A company building a new factory|A new port opening|A traffic accident|A job fair', 0, 'will build a second factory'],
    ['What is NOT mentioned about the new factory?', '關於新工廠，下列何者「沒有」被提到？', 'Its total cost|Its opening date|The number of jobs|Its location', 0, '有提開幕時間、工作數、地點，沒提總花費'],
    ['What will happen next Tuesday?', '下週二會發生什麼事？', 'A public meeting will be held.|The factory will open.|Hiring will begin.|A new road will be built.', 0, 'A public meeting will be held next Tuesday'],
  ]),
  D('ld-29', 900, 3, '客戶簡報前的準備', [
    ['A', 'Did you see that the client moved our presentation up to tomorrow morning?', '你有看到客戶把我們的簡報提前到明天早上嗎？'],
    ['B', 'I did. The design team still hasn\'t finished the final mock-ups.', '有，設計組還沒做完最終模型圖。'],
    ['A', 'We could present the early drafts and explain that the details are still being finalized.', '我們可以先展示初稿，說明細節還在定案中。'],
    ['B', 'That might work, but this client is pretty particular. Let me call Tomas and see if his team can work late tonight.', '也許可行，但這個客戶很挑剔。我打給 Tomas，看他的團隊今晚能不能加班。'],
  ], [
    ['What change did the client make?', '客戶做了什麼變更？', 'Moved a presentation earlier|Canceled a contract|Requested a new designer|Changed the budget', 0, 'moved our presentation up to tomorrow morning'],
    ['What does the man imply when he says "this client is pretty particular"?', '男子說「這個客戶很挑剔」暗示什麼？', 'Showing drafts may not satisfy the client.|The client is new.|The client likes simple designs.|The meeting will be short.', 0, '挑剔的客戶可能不滿意初稿'],
    ['What will the man most likely do next?', '男子接下來最可能做什麼？', 'Call a colleague|Email the client|Print the drafts|Book a meeting room', 0, 'Let me call Tomas'],
  ]),
  D('ld-30', 900, 4, '執行長致詞：年度表揚', [
    ['A', 'Before we start dinner, I want to recognize one person whose work made a real difference this year.', '開始用餐前，我想表揚一位今年工作成果非常關鍵的人。'],
    ['A', 'When our biggest client threatened to leave in March, Grace Liu flew to Singapore and rebuilt the relationship in just two weeks.', '三月我們最大的客戶揚言要離開時，Grace Liu 飛到新加坡，兩週內就修補了合作關係。'],
    ['A', 'Thanks to her, that account is now our fastest-growing one.', '多虧她，那個客戶現在是我們成長最快的客戶。'],
    ['A', 'Grace, please come up and accept this year\'s President\'s Award.', 'Grace，請上台領取今年的總裁獎。'],
  ], [
    ['What is the purpose of the speech?', '這段致詞的目的是什麼？', 'To honor an employee|To announce a merger|To introduce a new client|To explain a policy', 0, 'I want to recognize one person'],
    ['What happened in March?', '三月發生了什麼事？', 'A major client almost left.|A new office opened.|Grace was hired.|Sales doubled.', 0, 'our biggest client threatened to leave in March'],
    ['What is suggested about the Singapore account now?', '關於新加坡客戶現在的情況，暗示了什麼？', 'It is growing quickly.|It has been closed.|It needs a new manager.|It will move to Japan.', 0, 'now our fastest-growing one'],
    ['What will Grace most likely do next?', 'Grace 接下來最可能做什麼？', 'Go up to receive an award|Fly to Singapore|Serve dinner|Give a sales report', 0, 'please come up and accept this year’s President’s Award'],
  ]),
];

export const DIALOGUE_Q_MAP = new Map(DIALOGUES.flatMap((d) => d.questions.map((q) => [q.id, { dialogue: d, question: q }] as const)));
