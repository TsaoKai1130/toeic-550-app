import type { Level } from './levels';

// Part 6 商務短文填空：10 篇 × 4 格＝40 題（550×4、750×3、900×3）
// 文章裡用 [1]–[4] 標出空格；每格 4 個選項＋一行白話解析。

export interface Part6Blank {
  /** 題目 id，例如 p6-01-1 */
  id: string;
  n: number;
  options: string[];
  answer: number;
  /** 一行白話解析 */
  explain: string;
}
export interface Part6Passage {
  id: string;
  level: Level;
  kind: string;
  title: string;
  /** 含 [1]–[4] 的英文全文 */
  text: string;
  /** 中文大意 */
  zh: string;
  blanks: Part6Blank[];
}

type RawBlank = [string, number, string];
const P = (id: string, level: Level, kind: string, title: string, text: string, zh: string, blanks: RawBlank[]): Part6Passage => ({
  id,
  level,
  kind,
  title,
  text,
  zh,
  blanks: blanks.map(([opts, answer, explain], i) => {
    // 把正確答案輪流放到不同位置
    const list = opts.split('|');
    const correct = list[answer];
    const target = (Number(id.slice(-2)) + i) % list.length;
    const others = list.filter((_, k) => k !== answer);
    others.splice(target, 0, correct);
    return { id: `${id}-${i + 1}`, n: i + 1, options: others, answer: target, explain };
  }),
});

export const PART6: Part6Passage[] = [
  P('p6-01', 550, '電子郵件', 'Order Confirmation',
    'Dear Ms. Chen,\n\nThank you for your order. Your items will [1] within three business days. You can track your package [2] our website. [3] If you have any questions, please [4] us at 02-2345-6789.\n\nBest regards,\nCustomer Service',
    '感謝訂購；三個工作天內出貨，可上網追蹤包裹，有問題請來電。',
    [
      ['ship|be shipped|shipping|shipped', 1, '商品是「被寄出」→ be shipped'],
      ['on|at|in|by', 0, '在網站上 → on our website'],
      ['A tracking number has been sent to your email.|Our store opened in 1998.|The weather was nice yesterday.|Please bring an umbrella.', 0, '前面講追蹤包裹，接「追蹤號碼已寄到信箱」最順'],
      ['call|calling|to call|called', 0, 'please 後面直接接動作 → call'],
    ]),
  P('p6-02', 550, '公告', 'Elevator Maintenance',
    'Notice to All Staff\n\nThe elevators in Building A will be closed [1] Saturday, June 8. A technician will check and [2] all machines. During this time, please use the stairs [3] the main lobby. We are sorry for any [4].\n\nFacilities Team',
    'A 棟電梯 6 月 8 日週六停用維修，請改走大廳旁樓梯，造成不便敬請見諒。',
    [
      ['at|in|on|to', 2, '星期幾＋日期 → on'],
      ['repair|repairs|repaired|repairing', 0, 'will check and repair，和 check 一樣用原本的樣子'],
      ['near|between|during|under', 0, '樓梯在大廳「附近」→ near'],
      ['convenient|inconvenience|inconveniently|conveniently', 1, 'any 後面要放東西 → inconvenience（不便）'],
    ]),
  P('p6-03', 550, '電子郵件', 'Lunch Meeting',
    'Hi team,\n\nOur monthly lunch meeting is tomorrow [1] 12:30 p.m. in Room 5. We [2] pizza and salad. [3] Please let me know by 10 a.m. if you [4] come.\n\nThanks,\nAmy',
    '月會午餐明天 12:30 在 5 號室，會訂披薩沙拉，不能來的人請早上十點前告知。',
    [
      ['at|on|in|for', 0, '幾點 → at'],
      ['ordered|will order|order|ordering', 1, '明天的事 → will order'],
      ['Vegetarian options will also be available.|The printer is out of paper.|Our sales went down last year.|The bus is late again.', 0, '前面講餐點，接「也有素食」最順'],
      ["can't|don't can|won't can|not can", 0, '不能來 → can\'t come'],
    ]),
  P('p6-04', 550, '廣告', 'Summer Sale',
    'Big Summer Sale at Green Home!\n\nThis week only, all chairs and tables are 30% [1]. Our store is open [2] 10 a.m. to 9 p.m. every day. Members can get free [3]. [4] Visit us soon!',
    'Green Home 夏季特賣：本週桌椅七折，每天 10 點到 9 點，會員免運，歡迎光臨。',
    [
      ['off|of|out|over', 0, '打折 → 30% off'],
      ['since|from|at|in', 1, 'from … to … → from 10 a.m. to 9 p.m.'],
      ['deliver|delivered|delivery|delivering', 2, 'free 後面放東西 → delivery'],
      ['Sign up for a membership at any counter.|We are closed on weekends.|The sale ended last month.|Prices will go up today.', 0, '前一句講會員，接「到櫃台加入會員」最合理'],
    ]),
  P('p6-05', 750, '電子郵件', 'Interview Invitation',
    'Dear Mr. Lin,\n\nThank you for applying for the sales assistant position. We would like to [1] you for an interview on Monday, March 3, at 2 p.m. [2] Please bring a copy of your résumé and a photo ID. If this time is not convenient, please [3] me by Friday so we can [4] another time.\n\nSincerely,\nGrace Wu, HR Department',
    '邀請林先生 3 月 3 日週一下午兩點面試，請帶履歷與證件；時間不便請週五前告知以另約時間。',
    [
      ['invite|invitation|invited|inviting', 0, 'would like to 後面直接接動作 → invite'],
      ['The interview will last about 30 minutes.|We are not hiring at this time.|Your order has been shipped.|The office is closed for repairs.', 0, '邀請面試後，說明面試多久最順'],
      ['inform|informs|information|informed', 0, 'please 後面接動作 → inform'],
      ['arrange|arranges|arranged|arrangement', 0, 'can 後面接原本的動作 → arrange'],
    ]),
  P('p6-06', 750, '公告', 'New Expense Policy',
    'To: All Employees\n\nStarting May 1, all travel expenses must be submitted [1] the new online system. Paper forms will no longer be [2]. Receipts should be uploaded within 14 days of the trip. [3] Training sessions on the system will be held next week, [4] attendance is strongly recommended.\n\nFinance Department',
    '5 月 1 日起差旅費須用新線上系統申請，不再收紙本，收據 14 天內上傳；下週有系統訓練，強烈建議參加。',
    [
      ['through|among|beside|onto', 0, '透過系統 → through'],
      ['accept|accepted|accepting|acceptance', 1, '紙本表格「被接受」→ be accepted'],
      ['Late submissions may not be paid.|The cafeteria serves lunch at noon.|Our new logo is blue.|Thank you for shopping with us.', 0, '前面講期限，接「逾期可能不給付」最合理'],
      ['and|but|or|so that', 0, '前後同方向補充 → and'],
    ]),
  P('p6-07', 750, '電子郵件', 'Shipping Delay',
    'Dear Valued Customer,\n\nWe regret to inform you that your order #4821 has been [1] due to a shortage at our warehouse. We now expect it to arrive [2] April 15. [3] As an apology, we have added a 10% discount to your account, which you can use on your [4] purchase.\n\nCustomer Care Team',
    '訂單 #4821 因倉庫缺貨延遲，預計 4 月 15 日前送達；為表歉意，已在帳戶加 9 折優惠，可用於下次購物。',
    [
      ['delayed|delaying|delay|delays', 0, '訂單「被延誤」→ has been delayed'],
      ['by|until|since|during', 0, '最晚期限 → by April 15'],
      ['We apologize for any inconvenience this may cause.|Your order was delivered yesterday.|We are hiring new drivers.|The warehouse is very large.', 0, '告知延誤後，先道歉最自然'],
      ['next|last|previous|past', 0, '可用在「下一次」購物 → next'],
    ]),
  P('p6-08', 900, '內部備忘', 'Office Relocation',
    'MEMO\n\nAs you know, our headquarters will relocate to the Riverside Tower in October. [1] the move, all departments are asked to pack their files by September 25. Movers will arrive [2] on the morning of September 28. [3] Employees are reminded that personal items will not be transported; [4], please take them home in advance.\n\nOperations Office',
    '總部十月搬到 Riverside Tower；搬遷前各部門須在 9 月 25 日前打包，搬家公司 9 月 28 日早上到；個人物品不負責搬運，請提前帶回家。',
    [
      ['Ahead of|Instead of|Because|Although', 0, '搬家「之前」先打包 → Ahead of'],
      ['prompt|promptly|promptness|prompted', 1, '修飾 arrive → promptly（準時地）'],
      ['IT staff will disconnect all computers the day before.|The new tower has a nice café.|Sales rose by 5% last quarter.|Please enjoy your holiday.', 0, '講搬遷流程，接 IT 前一天拆電腦最連貫'],
      ['therefore|however|otherwise|meanwhile', 0, '因為不搬個人物品，所以請帶回家 → therefore'],
    ]),
  P('p6-09', 900, '客服回覆', 'Response to Complaint',
    'Dear Ms. Ho,\n\nThank you for bringing the issue with your coffee machine to our attention. We have reviewed your case and agree that the unit was [1] when it arrived. [2] you would prefer a refund, we will gladly provide a full [3] of the purchase price. Alternatively, we can send a replacement [4] no additional cost.\n\nWarm regards,\nAlan Kuo, Customer Relations',
    '感謝何小姐反映咖啡機問題；確認到貨時已故障，若想退款可全額退費，或免費換新。',
    [
      ['defect|defective|defectively|defects', 1, 'was 後面描述機器 → defective（有瑕疵的）'],
      ['Should|Would|Unless|Whether', 0, 'Should 放前面 ＝ 如果（信件寫法）'],
      ['refund|refunds|refunded|refunding', 0, 'a full 後面放東西 → refund'],
      ['at|in|on|for', 0, '不另收費 → at no additional cost'],
    ]),
  P('p6-10', 900, '新聞稿', 'Product Launch',
    'FOR IMMEDIATE RELEASE\n\nNovaTech announced today that it will [1] its latest smartwatch in Asian markets next month. The device, [2] by a team in Hsinchu, offers a battery life of up to ten days. [3] Analysts expect strong sales, [4] the price is slightly higher than that of competing models.\n\nMedia Contact: press@novatech.com',
    'NovaTech 下個月在亞洲推出新款智慧手錶，由新竹團隊開發，續航最長十天；分析師看好銷量，雖然價格略高於對手。',
    [
      ['launch|lunch|launder|lounge', 0, '推出產品 → launch'],
      ['developed|developing|develops|development', 0, '手錶「被開發」→ developed（省掉 which was）'],
      ['Pre-orders will open on the company website this Friday.|The company was founded by two brothers in 1920.|Smartwatches are not popular in Asia.|The battery cannot be charged.', 0, '上市消息後接「本週五開放預購」最順'],
      ['even though|because|so that|unless', 0, '看好銷量但價格偏高 → even though（雖然）'],
    ]),
];


export const P6_Q_MAP = new Map(PART6.flatMap((p) => p.blanks.map((b) => [b.id, { passage: p, blank: b }] as const)));
