import type { Level } from './levels';

// Part 6 商務短文填空：20 篇 × 4 格＝80 題（含「整句插入」題）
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
  // ================= 第二批：10 篇（每篇都有一格「整句插入」） =================
  P('p6-11', 550, '電子郵件', 'Welcome to the Team',
    'Dear Mr. Okafor,\n\nWelcome to Harbor Foods! Your first day will be Monday, July 1. Please [1] to the reception desk on the first floor at 8:45 A.M. [2] There, you will receive your ID card and a parking permit. Our HR assistant, Ms. Yeh, will then [3] you around the building. Lunch on your first day will be provided [4] the company.\n\nWe look forward to working with you.\n\nSandra Lopez, HR Manager',
    '歡迎加入 Harbor Foods；7 月 1 日週一第一天上班，8:45 到一樓櫃台報到、領識別證與停車證，人資助理會帶你參觀，第一天午餐由公司提供。',
    [
      ['report|reported|reporting|reports', 0, 'Please 後面直接接動作 → report'],
      ['Please bring a photo ID and your bank details.|Your ID card was mailed to your home last week.|Your first training session went very well.|Please tell us which department you would like to join.', 0, '下一句說「在那裡領識別證」，前面請他帶證件最順；識別證已寄出、訓練已結束都跟後文矛盾'],
      ['show|tell|lead to|explain', 0, 'show someone around ＝ 帶人參觀'],
      ['by|from|with|at', 0, '由公司提供 → provided by'],
    ]),
  P('p6-12', 550, '公告', 'Water Service Interruption',
    'Notice to All Residents\n\nThe water supply to Greenview Apartments will be turned off on Wednesday from 9:00 A.M. to 3:00 P.M. Workers need to [1] an old pipe in the basement. [2] We recommend that you store some water [3] use during this time. If the work finishes early, we will [4] the water immediately.\n\nThank you for your patience.\nBuilding Management',
    'Greenview 公寓週三早上九點到下午三點停水，工人要更換地下室舊水管；建議事先儲水，提早完工會立即恢復供水。',
    [
      ['replace|replacing|replaced|replacement', 0, 'need to 後面接動作原樣 → replace'],
      ['During this time, taps and toilets in all units will not work.|The new pipe was installed successfully last Wednesday.|Residents may use the laundry room as usual during the work.|Please pay your water bill by the end of the month.', 0, '先說「水龍頭和馬桶都不能用」，下一句才建議儲水；洗衣間照常用與停水矛盾'],
      ['for|to|of|on', 0, '留水「以供」使用 → for use'],
      ['restore|remove|reduce|return to', 0, '恢復供水 → restore'],
    ]),
  P('p6-13', 550, '廣告', 'Spring Sale at Lane Furniture',
    'Lane Furniture\'s Spring Sale starts this Saturday! All sofas and dining tables will be [1] up to 40 percent. [2] Shoppers who spend more than $500 will also receive free delivery anywhere in the city. Our store is open from 10 A.M. to 9 P.M., [3] the sale ends on April 30. Don\'t miss this chance to give your home a fresh [4]!',
    'Lane 家具春季特賣本週六開始，沙發與餐桌最低六折；消費滿 500 元市區免運；營業至晚上九點，特賣到 4 月 30 日。',
    [
      ['reduced by|reduced at|reducing for|reduce to', 0, '價格「被降低」多少 → reduced by'],
      ['Mattresses and bed frames are also on sale at 25 percent off.|Unfortunately, this year\'s sale has been canceled.|Delivery charges start at $80 for all orders.|All furniture is made to order and takes six weeks.', 0, '前後都在列優惠，接「床墊也打折」最順；運費起跳 80 元和後面免運矛盾'],
      ['and|but|so|because', 0, '把兩個資訊並列 → and'],
      ['look|looking|looked|looks', 0, 'a fresh 後面放東西 → look'],
    ]),
  P('p6-14', 750, '電子郵件', 'Change to Conference Venue',
    'Dear Participants,\n\nPlease note that the Asia Retail Summit has been [1] to a new venue. Because of unexpected repairs at the Grand Palace Hotel, all sessions will now take place at the Riverside Convention Center. [2] The dates and times of the event remain [3]. Shuttle buses will run every 20 minutes [4] the center and the main train station.\n\nWe apologize for any inconvenience.\nEvent Organizing Committee',
    '亞洲零售高峰會因飯店臨時維修改到河濱會議中心；已報名者不需重新報名，日期時間不變；會議中心與火車站間每 20 分鐘有接駁車。',
    [
      ['moved|moving|move|movement', 0, '活動「被移到」新地點 → has been moved'],
      ['Your registration will be transferred automatically, so no action is needed.|The Grand Palace Hotel has now finished its repairs.|Registration for the summit will open next month.|Speakers must shorten their talks to twenty minutes.', 0, '改地點後告訴參加者「報名自動轉移」最自然；飯店已修好與前文矛盾'],
      ['unchanged|unchanging|change|changes', 0, '保持「沒變」→ remain unchanged'],
      ['between|among|from|along', 0, 'between A and B'],
    ]),
  P('p6-15', 750, '內部備忘', 'New Expense Reporting System',
    'To: All Staff\nFrom: Finance Department\n\nStarting next month, all expense reports must be submitted [1] through the new FinTrack system. Paper forms will no longer be accepted. [2] Employees who have not yet attended the training should [3] for one of the sessions listed on the intranet. Please contact Lucas Chen [4] you have trouble logging in.',
    '下個月起，所有費用報告都要透過 FinTrack 系統線上提交，不再收紙本；系統可直接拍照上傳收據；未受訓者請到內網報名課程，登入有問題請找 Lucas Chen。',
    [
      ['electronically|electronic|electron|electronics', 0, '修飾 submitted（怎麼交）→ electronically'],
      ['The system also lets you upload photos of receipts directly from your phone.|Paper forms should be sent to Finance by Friday.|The FinTrack system was removed last year.|Travel expenses will no longer be paid back.', 0, '介紹新系統後補充功能最自然；寄紙本與「不再收紙本」矛盾'],
      ['register|registers|registered|registration', 0, 'should 後面接動作原樣 → register'],
      ['if|unless|whether|so', 0, '「如果」登入有問題 → if'],
    ]),
  P('p6-16', 750, '客服信件', 'Your Recent Order',
    'Dear Ms. Patel,\n\nThank you for your order of a Zento 500 coffee grinder. Unfortunately, this model is currently out of stock [1] high demand. We expect new stock to arrive within two weeks. [2] Alternatively, we can send you the Zento 600, a more advanced model, at the [3] price. Please reply to this email to let us know which option you [4].\n\nKind regards,\nZento Customer Support',
    '您訂的 Zento 500 磨豆機因需求高缺貨，預計兩週內到貨；您可以等候並保留原訂單，或以同樣價格改寄更高階的 Zento 600，請回信告知選擇。',
    [
      ['due to|because|so that|in order to', 0, '後面只有東西（high demand）→ due to'],
      ['If you are willing to wait, your order will be shipped as soon as it arrives.|Your grinder was shipped yesterday and should arrive soon.|We no longer sell coffee equipment of any kind.|The Zento 600 is also out of stock at this time.', 0, '先給「等候」選項，下一句 Alternatively 才接另一個選項；其他三句都和前後文矛盾'],
      ['same|similar|equal|alike', 0, 'at the same price ＝ 同樣價格'],
      ['prefer|preferred|preferring|preference', 0, 'you 後面接動作 → prefer'],
    ]),
  P('p6-17', 750, '新聞稿', 'City Bike Program Expands',
    'The city of Lanport announced on Monday that its public bike-sharing program will [1] to five new neighborhoods this fall. Since its launch two years ago, the program has recorded more than one million rides. [2] The new stations will be located near schools, parks, and train stations, [3] residents easier access to public transport. Officials say the expansion will be funded [4] through advertising on the bikes.',
    'Lanport 市宣布公共單車將在今年秋天擴展到五個新社區；上線兩年騎乘已破百萬次，使用者多為通勤族；新站設在學校、公園、車站附近，經費主要來自單車廣告。',
    [
      ['expand|expanding|expanded|expansion', 0, 'will 後面接動作原樣 → expand'],
      ['Most of these trips were made by commuters traveling to work.|The program was canceled last year because of low demand.|The new neighborhoods do not have any schools or parks.|Each ride currently costs $50 per hour.', 0, '前句講百萬次騎乘，接「多數是通勤族」最連貫；停辦、沒有學校公園都和前後文矛盾'],
      ['giving|gave|given|to giving', 0, '順著前面補充結果 → giving residents easier access'],
      ['mainly|main|mains|mainland', 0, '修飾 funded → mainly（主要地）'],
    ]),
  P('p6-18', 900, '內部信件', 'Quarterly Results and Next Steps',
    'Dear Colleagues,\n\nI am pleased to report that our third-quarter revenue exceeded projections by 8 percent. This growth was driven [1] by strong online sales in Southeast Asia. [2] To build on this momentum, we will open a regional fulfillment center in Kuala Lumpur early next year, [3] should shorten delivery times considerably. Department heads will receive detailed targets for the fourth quarter [4] the end of this week.\n\nBest regards,\nMaya Hart, CEO',
    '第三季營收超出預估 8%，主要來自東南亞線上銷售；實體店業績則持平；將在明年初於吉隆坡設立區域物流中心以縮短配送時間；部門主管本週末前會收到第四季目標。',
    [
      ['largely|large|larger|largest', 0, '修飾 driven（主要被什麼推動）→ largely'],
      ['In contrast, sales at our physical stores remained flat.|As a result, we will close our Southeast Asia operations.|Online sales in the region fell for the third straight quarter.|Our revenue fell short of expectations this quarter.', 0, '前面講線上成長，接 In contrast 實體店持平最合理；其他三句都和「成長」矛盾'],
      ['which|what|who|where', 0, '補充說明前面整件事 → which'],
      ['by|until|since|during', 0, '最晚期限 → by the end of this week'],
    ]),
  P('p6-19', 900, '合約通知', 'Notice of Lease Renewal',
    'Dear Mr. Brandt,\n\nYour current lease for Unit 12B at Parkside Business Tower is set to expire on September 30. We would be pleased to offer you a renewal for a [1] two-year term. Please be advised that the monthly rent will increase by 3 percent, in line with [2] market rates. [3] To secure the renewal, please sign and return the enclosed agreement no later than August 15. Should we not receive a response by then, the unit [4] available to other tenants.\n\nSincerely,\nParkside Property Management',
    'Parkside 商辦 12B 租約 9 月 30 日到期，提供再續兩年；月租依市場行情調漲 3%，但續約可免費升級停車位；請於 8 月 15 日前簽回，否則單位將開放給其他租戶。',
    [
      ['further|farther|furthest|furthermore', 0, '再一段 → a further two-year term'],
      ['current|currency|currently|currents', 0, '目前的市場行情 → current market rates'],
      ['However, renewing tenants will receive a free upgrade to covered parking.|As a result, your rent will stay the same as last year.|Your lease has already been renewed automatically.|The building will be torn down next spring.', 0, '前面說漲租金，接 However 給續約優惠最合理；租金不變、已自動續約都矛盾'],
      ['will be made|will make|is making|has made', 0, '單位「被開放」給別人 → will be made available'],
    ]),
  P('p6-20', 900, '招募公告', 'Position Available: Logistics Coordinator',
    'TransAsia Freight is seeking an experienced Logistics Coordinator to join its Taipei office. The successful candidate will [1] shipments across six countries and serve as the main contact for our partner warehouses. [2] Applicants should have at least three years of experience in freight forwarding and be [3] in both English and Mandarin. To apply, please submit a résumé and a brief cover letter [4] your relevant experience by May 20.',
    'TransAsia 貨運徵求台北辦公室物流專員，負責協調六國貨運並擔任合作倉庫主要窗口；職位需經常出差；需三年以上貨代經驗、英中流利；5 月 20 日前寄履歷與說明相關經驗的求職信。',
    [
      ['coordinate|coordinates|coordinated|coordination', 0, 'will 後面接動作原樣 → coordinate'],
      ['This position requires frequent travel within the region.|The position has already been filled by a current employee.|Applicants with no experience are especially welcome.|The Taipei office will close at the end of this year.', 0, '描述職務後補充「需經常出差」最自然；沒經驗也歡迎和下一句要求三年經驗矛盾'],
      ['fluent|fluency|fluently|fluid', 0, 'be 後面形容人 → fluent'],
      ['describing|described|describes|to describing', 0, '說明經驗的求職信 → a cover letter describing'],
    ]),
];


export const P6_Q_MAP = new Map(PART6.flatMap((p) => p.blanks.map((b) => [b.id, { passage: p, blank: b }] as const)));

/** 整句插入題：四個選項都是完整句子（以句號／問號結尾、至少 4 個字） */
export function isInsertBlank(b: Part6Blank): boolean {
  return b.options.every((o) => /[.?!]$/.test(o.trim()) && o.trim().split(/\s+/).length >= 4);
}
