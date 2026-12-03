// 文法刷題營：20 課 × 15 題＝300 題（每課 6 題四選一、5 題點句子找錯字、4 題點詞塊組句）
// 解說一律白話、一行（35 字以內），不用課本術語。
// 新增題目：在對應課程的陣列裡加一行即可；id 會自動編成 g1-d01、g1-d02……

export type DrillKind = 'choice' | 'spot_error' | 'build';

interface DrillBase {
  id: string;
  lessonId: string;
  kind: DrillKind;
  /** 整句的中文意思 */
  zh: string;
  /** 一行白話提示（答完顯示） */
  tip: string;
}
export interface ChoiceDrill extends DrillBase {
  kind: 'choice';
  /** 空格用 _____ */
  stem: string;
  options: string[];
  answer: number;
}
export interface SpotDrill extends DrillBase {
  kind: 'spot_error';
  /** 句子切成 4 段，其中一段有錯 */
  segments: string[];
  wrong: number;
  /** 錯的那段應該改成 */
  fix: string;
}
export interface BuildDrill extends DrillBase {
  kind: 'build';
  /** 正確順序的詞塊（畫面上會打亂） */
  tiles: string[];
}
export type GrammarDrill = ChoiceDrill | SpotDrill | BuildDrill;

type Raw =
  | ['c', string, string, number, string, string]
  | ['e', string, string, string, string]
  | ['b', string, string, string];

const c = (stem: string, opts: string, answer: number, zh: string, tip: string): Raw => ['c', stem, opts, answer, zh, tip];
/** 錯的那段前面加 * */
const e = (segs: string, fix: string, zh: string, tip: string): Raw => ['e', segs, fix, zh, tip];
const b = (tiles: string, zh: string, tip: string): Raw => ['b', tiles, zh, tip];

const RAW: Record<string, Raw[]> = {
  g1: [
    c('The manager _____ the budget yesterday.', 'approved|approval|approving|to approve', 0, '經理昨天核准了預算。', '句子缺動作，昨天做的 → approved'),
    c("We are still waiting for the director's _____.", 'approve|approved|approval|approves', 2, '我們還在等主任的核准。', "'s 後面要放東西 → approval"),
    c('Ms. Lin _____ all new orders every morning.', 'check|checks|checking|to check', 1, '林小姐每天早上檢查所有新訂單。', '一個人、每天做 → checks'),
    c('Please make a _____ before Friday.', 'decide|decided|decision|decisive', 2, '請在週五前做出決定。', 'a 後面放東西 → decision'),
    e('The team|*discussion|the new plan|for an hour.', 'discussed', '團隊討論新計畫討論了一小時。', '這句缺動作 → discussed'),
    e('Our company|offers|*free deliver|to all members.', 'free delivery', '我們公司提供會員免運。', 'free 後面要放東西 → delivery'),
    e('Mr. Wu|*arrival|at the airport|at noon.', 'arrived', '吳先生中午抵達機場。', '缺「做了什麼」→ arrived'),
    b('The client|signed|the contract|this morning', '客戶今天早上簽了合約。', '誰＋做了什麼＋什麼東西＋時間'),
    b('We|need|your approval|by Monday', '我們週一前需要你的核准。', 'your 後面放東西 → approval'),
    b('The new manager|explained|the schedule|to everyone', '新經理向大家說明了時程。', '先找誰，再接做了什麼'),
    c('The shipping department _____ all orders before 3 P.M.', 'packs|packing|package|to pack', 0, '出貨部門下午三點前把所有訂單打包好。', '句子缺動作，一個部門固定做 → packs'),
    c('Our _____ will contact you within two business days.', 'representative|represent|representing|represented', 0, '我們的專員會在兩個工作天內聯絡您。', 'Our 後面要放「人」→ representative'),
    e('The hotel|*confirmation|our booking|by email.', 'confirmed', '飯店用電子郵件確認了我們的訂房。', '這句缺動作 → confirmed'),
    e('Ms. Chen|*request|a refund|for the broken lamp.', 'requested', '陳小姐要求為壞掉的檯燈退款。', '過去做的事要改成 requested'),
    b('The supplier|delivered|the parts|two days late', '供應商晚了兩天才交貨。', '誰＋做了什麼＋什麼東西＋補充'),
  ],
  g2: [
    c('Please drive _____ in the parking lot.', 'careful|carefully|care|carefulness', 1, '在停車場請小心開車。', '開車開得怎樣 → carefully（小心地）'),
    c('The hotel offers a _____ breakfast every day.', 'free|freely|freedom|freeing', 0, '飯店每天提供免費早餐。', '後面是東西 → 放「怎樣的」free'),
    c('Sales increased _____ last quarter.', 'quick|quickness|quickly|quickest', 2, '上一季業績快速成長。', '增加得怎樣 → quickly'),
    c('Ms. Park gave a very _____ presentation.', 'clearly|clear|clarity|clearness', 1, '朴小姐的簡報非常清楚。', '後面是東西 → 怎樣的 clear'),
    e('The staff|answered|the questions|*polite.', 'politely', '員工有禮貌地回答問題。', '回答得怎樣 → politely（有禮貌地）'),
    e('We need|*a quickly|answer|from the client.', 'a quick', '我們需要客戶快點回覆。', '後面是東西 answer → quick'),
    e('The new system|works|*good|for our team.', 'well', '新系統對我們團隊很好用。', '運作得好 → well，不是 good'),
    b('She|speaks|English|fluently', '她英文說得很流利。', '說得怎樣 → 放句尾 fluently'),
    b('The office|is|very|quiet|today', '今天辦公室很安靜。', 'is 後面描述狀態 → quiet'),
    b('Please|read|the instructions|carefully', '請仔細閱讀說明。', '讀得怎樣 → carefully 放最後'),
    c('The museum guide spoke _____ about the history of the city.', 'enthusiastically|enthusiastic|enthusiasm|enthusiast', 0, '導覽員熱情地介紹城市歷史。', '說明「怎麼說」→ -ly'),
    c('Please make sure the _____ is correct before you print.', 'information|inform|informative|informed', 0, '列印前請確認資料正確。', 'the 後面放東西 → information'),
    e('The new design|is|*simply and|easy to use.', 'simple and', '新設計簡單又好用。', 'is 後面形容東西 → simple'),
    e('We|received|*positively|feedback from clients.', 'positive', '我們收到客戶的正面回饋。', 'feedback 是東西，前面放 positive'),
    b('Our staff|responded|quickly|to the complaint', '我們的員工很快回應了客訴。', 'quickly 說明怎麼回應'),
  ],
  g3: [
    c('We _____ the client last Monday.', 'meet|met|will meet|meeting', 1, '我們上週一和客戶見面。', 'last Monday 已經過去 → met'),
    c('The new store _____ next week.', 'opened|has opened|will open|opening', 2, '新店下週開幕。', 'next week 還沒發生 → will'),
    c('Mr. Chen usually _____ to work by bus.', 'go|goes|went|going', 1, '陳先生通常搭公車上班。', 'usually 是習慣 → goes'),
    c('I _____ the report two days ago.', 'send|will send|sent|sending', 2, '我兩天前寄出報告。', 'ago 表示過去 → sent'),
    e('Yesterday|our team|*finish|the project.', 'finished', '昨天我們團隊完成了專案。', 'Yesterday 是過去 → finished'),
    e('The training|*was|next Friday|at 9 a.m.', 'will be', '訓練是下週五早上九點。', 'next Friday 還沒到 → will be'),
    e('She|*calls|the supplier|last night.', 'called', '她昨晚打給供應商。', 'last night 已過去 → called'),
    b('We|will move|to a new office|next month', '我們下個月會搬到新辦公室。', 'next month → will move'),
    b('I|visited|the factory|last week', '我上週參觀了工廠。', 'last week → visited'),
    b('The bus|leaves|at 8 a.m.|every day', '公車每天早上八點出發。', 'every day 是固定習慣 → leaves'),
    c('The store _____ a big sale every December.', 'holds|held|is holding|will have held', 0, '這家店每年十二月都辦大拍賣。', 'every December → 固定 → holds'),
    c('Mr. Park _____ the client when the fire alarm went off.', 'was calling|calls|has called|will call', 0, '火警響時朴先生正在打給客戶。', '過去那一刻正在做 → was calling'),
    e('Next week,|our team|*visited|the new factory.', 'will visit', '下週我們團隊會參觀新工廠。', 'Next week 是未來 → will visit'),
    e('The flight|*leaves|two hours ago,|so we missed it.', 'left', '班機兩小時前就飛了，我們錯過了。', 'ago 是過去 → left'),
    b('We|are preparing|the slides|right now', '我們現在正在準備投影片。', 'right now → are preparing'),
  ],
  g4: [
    c('The package was _____ to the wrong address.', 'send|sent|sending|sends', 1, '包裹被寄到錯的地址。', '包裹被寄 → was sent'),
    c('All meeting rooms _____ every evening.', 'clean|cleaning|are cleaned|are cleaning', 2, '所有會議室每天晚上都會被打掃。', '房間不會自己掃 → are cleaned'),
    c('The new rules will be _____ next week.', 'announce|announced|announcing|announces', 1, '新規定下週會公布。', 'will be 後面接 -ed → announced'),
    c('Our manager _____ the budget last week.', 'was approved|approved|approving|be approved', 1, '我們經理上週核准了預算。', '經理自己核准 → 不用「被」'),
    e('The invoice|*was send|to the client|yesterday.', 'was sent', '發票昨天寄給客戶了。', '被寄出 → was sent'),
    e('The printer|*repaired|by a technician|this morning.', 'was repaired', '印表機今早被技師修好了。', '印表機是被修 → was repaired'),
    e('These products|*are make|in Taiwan|by our partners.', 'are made', '這些產品是由夥伴在台灣製造。', '被製造 → are made'),
    b('The meeting|was canceled|because of|the storm', '會議因為暴風雨被取消。', '會議被取消 → was canceled'),
    b('Your order|will be shipped|within|three days', '你的訂單會在三天內出貨。', '訂單被寄出 → will be shipped'),
    b('The windows|are cleaned|every|Friday', '窗戶每週五都會被清潔。', '窗戶被清 → are cleaned'),
    c('The broken window _____ tomorrow morning.', 'will be fixed|will fix|fixes|fixing', 0, '破掉的窗戶明天早上會修好。', '窗戶不會自己修 → will be fixed'),
    c('All visitors _____ to sign in at the front desk.', 'are required|require|requiring|have required', 0, '所有訪客都必須在櫃台登記。', '訪客是「被要求」→ are required'),
    e('The new products|*displayed|near the entrance|last week.', 'were displayed', '新產品上週擺在入口附近。', '產品是被擺出來 → were displayed'),
    e('This bridge|*built|more than|fifty years ago.', 'was built', '這座橋是五十多年前蓋的。', '橋是被蓋的 → was built'),
    b('Your order|has been|shipped|to your office', '您的訂單已經寄到您的辦公室。', '訂單被寄出 → has been shipped'),
  ],
  g5: [
    c('The flight leaves _____ 7:30 p.m.', 'on|at|in|to', 1, '班機晚上七點半起飛。', '幾點幾分 → at'),
    c('Our office is closed _____ Sundays.', 'at|in|on|to', 2, '我們辦公室週日休息。', '星期幾 → on'),
    c('The company was founded _____ 2015.', 'in|on|at|to', 0, '公司成立於 2015 年。', '年份 → in'),
    c('The sale starts _____ July 1.', 'in|at|to|on', 3, '特賣從七月一日開始。', '某月某日 → on'),
    e('The meeting|starts|*on 10 a.m.|tomorrow.', 'at 10 a.m.', '會議明天早上十點開始。', '幾點 → at'),
    e('We|will launch|the product|*on March.', 'in March', '我們三月會推出產品。', '月份 → in'),
    e('I|was born|*in May 5|in Taichung.', 'on May 5', '我五月五日在台中出生。', '有日期 → on'),
    b('The store|opens|at 9 a.m.|on weekdays', '這家店平日早上九點開門。', '點用 at，天用 on'),
    b('We|moved|to Taipei|in 2020', '我們 2020 年搬到台北。', '年份 → in'),
    b('The report|is due|on Friday|at noon', '報告週五中午要交。', '天 on，正午 at noon'),
    c('The new café will open _____ June 15.', 'on|in|at|by the', 0, '新咖啡店 6 月 15 日開幕。', '有日期 → on'),
    c('Please wait for me _____ the lobby.', 'in|on|at the|to', 0, '請在大廳等我。', '在一個空間裡面 → in'),
    e('The workshop|starts|*on|9:30 A.M.', 'at', '工作坊九點半開始。', '幾點幾分 → at'),
    e('Our company|was founded|*on|2008.', 'in', '我們公司成立於 2008 年。', '年份 → in'),
    b('I will|meet you|at the gate|at noon', '我中午在登機門跟你碰面。', '地點一個點、時間一個點，都用 at'),
  ],
  g6: [
    c('_____ it was raining, the event was a success.', 'Although|Despite|Because of|In spite', 0, '雖然在下雨，活動還是很成功。', '後面有動作 was → Although'),
    c('_____ the heavy traffic, she arrived on time.', 'Although|Despite|Even|Though', 1, '雖然塞車很嚴重，她還是準時到。', '後面只有東西 traffic → Despite'),
    c('We finished the project _____ the short deadline.', 'although|even though|despite|though', 2, '儘管期限很短，我們還是完成了專案。', '後面只有東西 → despite'),
    c('_____ he was tired, he finished the report.', 'Despite|In spite of|Because of|Although', 3, '他雖然很累，還是完成了報告。', '後面有動作 was → Although'),
    e('*Despite it was late,|the store|was still|open.', 'Although it was late,', '雖然很晚了，店還開著。', '後面有動作 was → Although'),
    e('*Although the bad weather,|the flight|left|on time.', 'Despite the bad weather,', '儘管天氣差，班機還是準時起飛。', '後面只有東西 → Despite'),
    e('She|kept working|*although her cold|all week.', 'despite her cold', '儘管感冒，她整週都在工作。', '後面只有東西 her cold → despite'),
    b('Although|the price|is high,|many people|buy it', '雖然價格高，很多人還是買。', '有動作 is → Although'),
    b('Despite|the rain,|the event|continued', '儘管下雨，活動還是繼續。', '只有東西 the rain → Despite'),
    b('Although|we were busy,|we|helped|the new staff', '雖然我們很忙，還是幫了新同事。', '有動作 were → Although'),
    c('_____ the rain, the outdoor market was crowded.', 'Despite|Although|Because|However', 0, '儘管下雨，戶外市集還是很多人。', '後面只有東西（the rain）→ Despite'),
    c('_____ the room was small, it was very comfortable.', 'Although|Despite|In spite of|Even', 0, '雖然房間很小，但很舒服。', '後面有完整句子 → Although'),
    e('*Despite|the train was late,|we arrived|on time.', 'Although', '雖然火車誤點，我們仍準時到。', '後面有完整句子 → Although'),
    e('*Although|the high price,|many people|bought it.', 'Despite', '儘管價格很高，還是很多人買。', '後面只有東西 → Despite'),
    b('Despite|the delay,|the meeting|ended on time', '儘管延誤，會議仍準時結束。', 'Despite＋東西，後面再接完整句'),
  ],
  g7: [
    c('Ms. Wang fixed the printer by _____.', 'her|hers|herself|she', 2, '王小姐自己修好了印表機。', 'by + 自己 → herself'),
    c('Please give this form to Mr. Lin and _____ assistant.', 'he|his|him|himself', 1, '請把這張表交給林先生和他的助理。', '後面接東西 assistant → his'),
    c('The desk by the window is _____.', 'my|me|mine|myself', 2, '靠窗的那張桌子是我的。', '句尾單獨用 → mine（我的那個）'),
    c('Our manager asked _____ to join the meeting.', 'we|our|ourselves|us', 3, '經理請我們參加會議。', 'asked 後面接人 → us'),
    e('Mr. Lee|forgot|*him umbrella|at the office.', 'his umbrella', '李先生把傘忘在辦公室。', '後面接東西 → his'),
    e('The client|sent|*we|a thank-you card.', 'us', '客戶寄給我們一張感謝卡。', 'sent 後面接人 → us'),
    e('They|organized|the event|*by themself.', 'by themselves', '他們自己籌辦了活動。', '很多人自己 → themselves'),
    b('Please|check|your email|before|the meeting', '開會前請先看你的信件。', '後面接東西 email → your'),
    b('She|finished|the project|by herself', '她自己完成了專案。', '自己一個人 → by herself'),
    b('This is|their office,|not|ours', '這是他們的辦公室，不是我們的。', '句尾單獨用 → ours'),
    c('Mr. Ota and _____ team will visit Taipei next week.', 'his|him|he|himself', 0, '太田先生和他的團隊下週來台北。', '____ team → 誰的團隊 → his'),
    c('The guests enjoyed _____ at the welcome party.', 'themselves|them|their|they', 0, '客人們在歡迎會上玩得很開心。', 'enjoy 自己 → themselves'),
    e('Please give|*she|the report|before noon.', 'her', '請在中午前把報告交給她。', 'give 後面的人 → her'),
    e('That laptop|is not|*my,|it is Tom\'s.', 'mine', '那台筆電不是我的，是 Tom 的。', '句尾單獨說「我的」→ mine'),
    b('She|fixed|the printer|by herself', '她自己修好了印表機。', 'by herself ＝ 自己一個人'),
  ],
  g8: [
    c('This laptop is _____ than my old one.', 'light|lighter|lightest|more light', 1, '這台筆電比我的舊筆電輕。', '兩個比 → lighter than'),
    c('This is the _____ hotel in the city.', 'expensive|more expensive|most expensive|expensiver', 2, '這是市區最貴的飯店。', '長的字說「最」→ the most'),
    c('The new plan is _____ useful than the old one.', 'much|most|very|more', 3, '新計畫比舊計畫更有用。', '長的字比較 → more useful than'),
    c('Of all the staff, Ken works the _____.', 'hard|harder|hardest|more hard', 2, '所有員工中，Ken 最認真。', '所有人裡最 → the hardest'),
    e('The train|is|*more fast|than the bus.', 'faster', '火車比公車快。', '短的字比較 → faster'),
    e('Today|is|*the most hot|day this year.', 'the hottest', '今天是今年最熱的一天。', '短的字說「最」→ the hottest'),
    e('This chair|is|*comfortabler|than that one.', 'more comfortable', '這張椅子比那張舒服。', '長的字 → more comfortable'),
    b('Our new office|is|bigger|than|the old one', '我們的新辦公室比舊的大。', '兩個比 → bigger than'),
    b('This is|the best|restaurant|in town', '這是城裡最好的餐廳。', 'good 的「最」→ the best'),
    b('Online orders|are|more popular|than|phone orders', '網路訂單比電話訂單受歡迎。', '長的字 → more popular than'),
    c('This route is _____ than the highway during rush hour.', 'faster|fast|fastest|more faster', 0, '尖峰時段這條路比高速公路快。', '有 than → -er'),
    c('This is the _____ affordable plan we offer.', 'most|more|much|very', 0, '這是我們最實惠的方案。', 'the ＋ 最 → most'),
    e('The new office|is|*more big|than the old one.', 'bigger', '新辦公室比舊的大。', '短的字直接加 -er → bigger'),
    e('She is|the|*better|speaker in our team.', 'best', '她是我們團隊裡最會演講的人。', 'the ＋ 最好 → best'),
    b('Tickets|are cheaper|on weekdays|than on weekends', '平日票比週末便宜。', 'cheaper than 比較兩個時段'),
  ],
  g9: [
    c('We _____ in this building since 2018.', 'work|worked|have worked|will work', 2, '我們從 2018 年就在這棟大樓上班。', 'since 從以前到現在 → have worked'),
    c('I _____ the report yesterday.', 'have finished|finished|finish|have finish', 1, '我昨天完成了報告。', 'yesterday 講得很明確 → finished'),
    c('She has _____ to Japan three times.', 'be|was|being|been', 3, '她去過日本三次。', 'has 後面接 → been'),
    c('The client _____ already signed the contract.', 'has|have|is|was', 0, '客戶已經簽好合約了。', '一個人 + 已經 → has'),
    e('They|*have opened|a new branch|last year.', 'opened', '他們去年開了新分店。', 'last year 已結束 → opened'),
    e('I|*know|Ms. Lin|for ten years.', 'have known', '我認識林小姐十年了。', 'for 十年到現在 → have known'),
    e('He|has|*finish|the slides already.', 'finished', '他已經做好投影片了。', 'has 後面 → finished'),
    b('We|have lived|in Taipei|for five years', '我們住在台北五年了。', '一直到現在 → have lived'),
    b('Have you|ever|visited|our factory?', '你參觀過我們的工廠嗎？', '問「有沒有過」→ Have you ever'),
    b('The package|has|already|arrived', '包裹已經到了。', '已經 → has already arrived'),
    c('We _____ three new clients since January.', 'have gained|gained|gain|are gaining', 0, '從一月起我們已經拿到三個新客戶。', 'since → 從過去到現在 → have gained'),
    c('I _____ in this city for ten years.', 'have lived|live|am living|lived in', 0, '我住在這個城市十年了。', 'for ten years 到現在 → have lived'),
    e('She|*has finished|the report|yesterday.', 'finished', '她昨天寫完了報告。', '有 yesterday 不用 has → finished'),
    e('We|*know|each other|since 2015.', 'have known', '我們從 2015 年就認識了。', 'since 到現在 → have known'),
    b('Have you|ever|been|to Japan?', '你去過日本嗎？', 'ever ＝ 到目前為止曾經'),
  ],
  g10: [
    c('We decided _____ the meeting.', 'postpone|to postpone|postponing|postponed', 1, '我們決定延後會議。', 'decide 後面接 to'),
    c('Would you mind _____ the window?', 'close|to close|closing|closed', 2, '你介意關一下窗戶嗎？', 'mind 後面接 -ing'),
    c('I hope _____ you at the conference.', 'seeing|to see|see|seen', 1, '希望在研討會上見到你。', 'hope 後面接 to'),
    c('He finished _____ the report at noon.', 'writing|to write|write|written', 0, '他中午寫完報告。', 'finish 後面接 -ing'),
    e('She|enjoys|*to work|with customers.', 'working', '她喜歡和客人一起工作。', 'enjoy 後面接 -ing'),
    e('We|plan|*opening|a new store.', 'to open', '我們計畫開一家新店。', 'plan 後面接 to'),
    e('Please|avoid|*to park|near the entrance.', 'parking', '請避免在入口附近停車。', 'avoid 後面接 -ing'),
    b('I|want|to learn|more about|the job', '我想多了解這份工作。', 'want 後面接 to'),
    b('They|stopped|selling|that product', '他們不再賣那個產品了。', 'stop -ing ＝ 不再做'),
    b('We|expect|to finish|by Friday', '我們預計週五前完成。', 'expect 後面接 to'),
    c('We hope _____ the project by May.', 'to finish|finishing|finish|finished', 0, '我們希望五月前完成專案。', 'hope 後面接 to 做'),
    c('Mr. Wu suggested _____ the meeting to Friday.', 'moving|to move|move|moved', 0, '吳先生建議把會議改到週五。', 'suggest 後面接 -ing'),
    e('Please|avoid|*to park|in front of the gate.', 'parking', '請避免在大門前停車。', 'avoid 後面接 -ing'),
    e('They|agreed|*lowering|the price.', 'to lower', '他們同意降價。', 'agree 後面接 to 做'),
    b('I|plan|to visit|the factory|next month', '我計畫下個月參觀工廠。', 'plan 後面接 to 做'),
  ],
  g11: [
    c('The woman _____ called you is my manager.', 'which|who|whose|what', 1, '打給你的那位女士是我的經理。', '補充說明人 → who'),
    c('This is the printer _____ we bought last year.', 'who|whom|which|where', 2, '這是我們去年買的印表機。', '補充說明東西 → which'),
    c('Do you know anyone _____ speaks Japanese?', 'who|which|whose|what', 0, '你認識會說日文的人嗎？', 'anyone 是人 → who'),
    c('The hotel _____ we stayed at was very clean.', 'who|whose|whom|which', 3, '我們住的那家飯店很乾淨。', '飯店是東西 → which'),
    e('The engineer|*which|fixed the server|is very skilled.', 'who', '修好伺服器的工程師很厲害。', '工程師是人 → who'),
    e('The laptop|*who|I ordered|arrived today.', 'which', '我訂的筆電今天到了。', '筆電是東西 → which'),
    e('We hired|a designer|*which|has ten years of experience.', 'who', '我們請了一位有十年經驗的設計師。', '設計師是人 → who'),
    b('The man|who|is standing there|is our CEO', '站在那裡的男士是我們的執行長。', '人 → who'),
    b('Here is|the file|which|you asked for', '這是你要的檔案。', '東西 → which'),
    b('I|met|a client|who|loves our product', '我遇到一位很愛我們產品的客戶。', '人 → who'),
    c('The man _____ is talking to Ms. Lee is our new manager.', 'who|which|whose|where', 0, '正在跟李小姐說話的男子是我們的新經理。', '說明人 → who'),
    c('This is the report _____ I mentioned yesterday.', 'that|who|whose|what', 0, '這就是我昨天提到的報告。', '說明東西 → that'),
    e('The laptop|*who|I bought|is very light.', 'that', '我買的那台筆電很輕。', '東西不用 who → that／which'),
    e('Ms. Ruiz,|*which|leads the team,|is on leave.', 'who', '帶領團隊的 Ruiz 小姐在休假。', '說明人 → who'),
    b('The hotel|which|we booked|is near the station', '我們訂的飯店在車站附近。', 'which 補充說明飯店'),
  ],
  g12: [
    c('_____ you send me the price list, please?', 'Could|Should|Must|Did', 0, '可以請你寄價目表給我嗎？', '客氣請人幫忙 → Could'),
    c('_____ you like some coffee?', 'Could|Should|Would|Do', 2, '你要喝點咖啡嗎？', '問對方要不要 → Would you like'),
    c('You _____ check the address before you send it.', 'would|should|could|did', 1, '寄出前你應該確認地址。', '給建議 → should'),
    c('I _____ like to book a table for two.', 'will|should|could|would', 3, '我想訂兩人的位子。', '客氣說「我想要」→ would like'),
    e('Could you|*to send|the file|again?', 'send', '可以請你再寄一次檔案嗎？', 'Could you 後面直接接動作'),
    e('I|would like|*book|a meeting room.', 'to book', '我想預約一間會議室。', 'would like 後面接 to'),
    e('You|*should to|wear|a badge here.', 'should', '在這裡你應該配戴識別證。', 'should 後面直接接動作'),
    b('Could you|tell me|where|the restroom|is?', '可以告訴我洗手間在哪嗎？', '客氣問路 → Could you'),
    b('Would you|like|a window seat|or an aisle seat?', '您要靠窗還是靠走道的位子？', '問要不要 → Would you like'),
    b('You|should|arrive|ten minutes early', '你應該提早十分鐘到。', '給建議 → should'),
    c('_____ you send me the file again?', 'Could|Should|Must|May I', 0, '你可以再寄一次檔案給我嗎？', '客氣請人幫忙 → Could you'),
    c('You _____ book early. The hotel fills up fast.', 'should|would|could have|might not', 0, '你應該早點訂，飯店很快就滿。', '給建議 → should'),
    e('*Would|I borrow|your pen|for a minute?', 'Could', '我可以借你的筆一下嗎？', '請求允許 → Could I／May I'),
    e('You|*should to|check|the address first.', 'should', '你應該先確認地址。', 'should 後面直接接動作，不加 to'),
    b('Would you|like|some coffee|before the meeting?', '開會前要喝點咖啡嗎？', 'Would you like ＝ 客氣地問要不要'),
  ],
  g13: [
    c('If it _____ tomorrow, we will cancel the picnic.', 'rains|will rain|rained|raining', 0, '如果明天下雨，我們就取消野餐。', 'if 後面不放 will → rains'),
    c('If you order today, you _____ a 10% discount.', 'get|got|will get|getting', 2, '今天訂購就能打九折。', '後半句講結果 → will get'),
    c('We will call you if the item _____ in stock.', 'will be|is|was|be', 1, '商品有貨時我們會打給你。', 'if 後面不放 will → is'),
    c('Unless you _____ by Friday, the offer will end.', 'will reply|replied|replying|reply', 3, '你週五前沒回覆的話，優惠就結束。', 'unless 後面也不放 will'),
    e('If the client|*will agree,|we will start|next week.', 'agrees,', '如果客戶同意，我們下週開始。', 'if 後面不放 will → agrees'),
    e('If you|press this button,|the machine|*stop.', 'will stop', '你按這個鈕，機器就會停。', '後半句講結果 → will stop'),
    e('If we|*will miss|the bus,|we will be late.', 'miss', '如果錯過公車，我們就會遲到。', 'if 後面不放 will → miss'),
    b('If you|have time,|please|call me', '你有空的話請打給我。', 'if 後面用一般說法 have'),
    b('If the price|goes up,|we|will buy|less', '如果漲價，我們會少買一點。', 'if 用 goes，結果用 will'),
    b('We|will start|if|everyone|is here', '大家到齊我們就開始。', 'if 後面用 is，不用 will be'),
    c('If it _____ tomorrow, the event will move indoors.', 'rains|will rain|rained|would rain', 0, '如果明天下雨，活動會移到室內。', 'If 這半句用現在 → rains'),
    c('If you order today, you _____ a free gift.', 'will receive|received|receive to|would have received', 0, '如果今天訂購，您會收到一份贈品。', '另一半說結果 → will receive'),
    e('If|the price|*will go up,|we will buy less.', 'goes up', '如果漲價，我們會少買一點。', 'If 這半句不用 will → goes up'),
    e('If you|need help,|please|*will call me.', 'call me', '如果需要幫忙，請打給我。', 'please 後面直接接動作'),
    b('If|you are late,|the bus|will leave without you', '如果你遲到，巴士會先開走。', 'If 用現在，結果用 will'),
  ],
  g14: [
    c('The long meeting was really _____.', 'bored|boring|bore|bores', 1, '那場長會議真的很無聊。', '會議讓人無聊 → boring'),
    c('I was _____ by the good news.', 'surprising|surprise|surprised|surprises', 2, '我被好消息嚇了一跳。', '人覺得驚訝 → surprised'),
    c('Everyone felt _____ after the trip.', 'tired|tiring|tire|tires', 0, '旅行後大家都覺得很累。', '人覺得累 → tired'),
    c('The results are very _____.', 'encouraged|encourage|encourages|encouraging', 3, '結果非常激勵人心。', '結果讓人振奮 → encouraging'),
    e('The customers|were|*confusing|by the new menu.', 'confused', '客人被新菜單搞糊塗了。', '人覺得困惑 → confused'),
    e('It was|an|*excited game|last night.', 'exciting game', '昨晚那場比賽很刺激。', '比賽讓人興奮 → exciting'),
    e('I|am|*interesting|in this job.', 'interested', '我對這份工作有興趣。', '人覺得有興趣 → interested'),
    b('The new movie|was|really|amazing', '新電影真的很精彩。', '東西讓人驚豔 → amazing'),
    b('We|were|disappointed|with|the service', '我們對服務很失望。', '人覺得失望 → disappointed'),
    b('This|is|a very|relaxing|place', '這是一個很放鬆的地方。', '地方讓人放鬆 → relaxing'),
    c('The tour of the factory was very _____.', 'interesting|interested|interest|interests', 0, '工廠參觀非常有趣。', '事情讓人覺得有趣 → -ing'),
    c('The staff were _____ by the long meeting.', 'tired|tiring|tire|tires', 0, '員工被冗長的會議弄得很累。', '人覺得累 → -ed'),
    e('I was|*confusing|by the|new instructions.', 'confused', '我被新說明搞糊塗了。', '人覺得困惑 → confused'),
    e('The results|were|*disappointed|for the team.', 'disappointing', '結果讓團隊很失望。', '結果讓人失望 → disappointing'),
    b('The guests|were|amazed|by the view', '客人被景色驚豔。', '人覺得驚豔 → amazed'),
  ],
  g15: [
    c('If I _____ you, I would accept the offer.', 'am|will be|were|be', 2, '如果我是你，我會接受這個提議。', '其實不是你 → If I were'),
    c('If we had booked earlier, we _____ a cheaper ticket.', 'will get|would get|would have gotten|got', 2, '早點訂的話，我們就能買到更便宜的票。', '過去其實沒做到 → would have'),
    c('If I had more time, I _____ join the club.', 'would|will|have|had', 0, '如果我有更多時間，我會參加社團。', '現在其實沒空 → would'),
    c('_____ I known about the sale, I would have bought two.', 'If|Have|Had|Did', 2, '要是我早知道特價，就會買兩個。', 'Had 放前面 ＝ If I had'),
    e('If I|*have|a car,|I would drive to work.', 'had', '如果我有車，我會開車上班。', '其實沒車 → had'),
    e('If she had studied,|she|*would pass|the test.', 'would have passed', '如果她當時有讀書，就會考過。', '過去沒發生 → would have passed'),
    e("If it|*didn't rain|yesterday,|we would have gone hiking.", "hadn't rained", '昨天要是沒下雨，我們就去爬山了。', "講過去的「要是」→ hadn't rained"),
    b('If I|were|the manager,|I would|change this', '如果我是經理，我會改掉這個。', '其實不是 → were＋would'),
    b('If we|had left|earlier,|we would have|caught the train', '早點出門的話就趕上火車了。', '過去沒做到 → had left'),
    b('I would|travel more|if I|had|more money', '如果我錢多一點，就會多旅行。', '現在其實沒錢 → had'),
    c('If she _____ closer to the office, she would walk to work.', 'lived|lives|will live|has lived', 0, '如果她住得離公司近，她會走路上班。', '其實住很遠 → lived'),
    c('If we had left earlier, we _____ the train.', 'would have caught|would catch|will catch|caught', 0, '要是我們早點出門，就趕上火車了。', '過去沒做到 → would have caught'),
    e('If I|*have|more time,|I would learn Japanese.', 'had', '如果我有更多時間，我會學日文。', '其實沒有時間 → had'),
    e('If she|*has known,|she would have|called you.', 'had known', '要是她早知道，就會打給你了。', '過去沒發生 → had known'),
    b('If|the store|were open,|we would go now', '如果店有開，我們現在就去。', '現在其實沒開 → were'),
  ],
  g16: [
    c('The documents _____ to you yesterday are important.', 'sending|sent|send|sends', 1, '昨天寄給你的文件很重要。', '文件被寄 → sent'),
    c('People _____ in this area must wear a helmet.', 'work|worked|works|working', 3, '在這區工作的人必須戴安全帽。', '人自己在做 → working'),
    c('The man _____ next to Ms. Lin is our new CEO.', 'sitting|sit|sat|sits', 0, '坐在林小姐旁邊的是新執行長。', '人正在坐 → sitting'),
    c('Please follow the steps _____ in the manual.', 'list|listing|listed|lists', 2, '請照手冊上列出的步驟做。', '步驟被列出 → listed'),
    e('The products|*making|in this factory|are sold abroad.', 'made', '這間工廠做的產品賣到國外。', '產品被做 → made'),
    e('Anyone|*wanted|to join|should sign up today.', 'wanting', '想參加的人今天就要報名。', '人自己想要 → wanting'),
    e('The report|*writing|by Ms. Chen|is excellent.', 'written', '陳小姐寫的報告很棒。', '報告被寫 → written'),
    b('The car|parked|outside|is mine', '停在外面的車是我的。', '車被停 → parked'),
    b('Staff|working|late|can order dinner', '加班的員工可以訂晚餐。', '人自己在做 → working'),
    b('The items|shown|in the photo|are on sale', '照片上的商品正在特價。', '商品被展示 → shown'),
    c('_____ the email, Mr. Kim called the client.', 'After reading|After read|After to read|After reads', 0, '金先生看完信後打給客戶。', 'After 後面接 -ing'),
    c('The products _____ in this factory are sold worldwide.', 'made|making|make|makes', 0, '這家工廠做的產品賣到全世界。', '產品是被做的 → made'),
    e('The man|*sit|by the window|is my boss.', 'sitting', '坐在窗邊的男子是我老闆。', '正在坐著的人 → sitting'),
    e('The letter|*send|yesterday|has arrived.', 'sent', '昨天寄出的信已經到了。', '信是被寄的 → sent'),
    b('Before|leaving,|please|turn off the lights', '離開前請關燈。', 'Before 後面接 -ing'),
  ],
  g17: [
    c('You can pay either by card _____ in cash.', 'and|or|nor|but', 1, '你可以刷卡或付現。', 'either 跟 or 一組'),
    c('The hotel is not only clean _____ also cheap.', 'and|or|but|so', 2, '這家飯店不只乾淨，還很便宜。', 'not only 跟 but also 一組'),
    c('_____ the manager nor her assistant was at the desk.', 'Either|Both|Not|Neither', 3, '經理和助理都不在座位上。', 'nor 跟 neither 一組'),
    c('Both the CEO _____ the CFO will attend.', 'and|or|nor|but', 0, '執行長和財務長都會出席。', 'both 跟 and 一組'),
    e('We can meet|either today|*and|tomorrow.', 'or', '我們可以今天或明天見面。', 'either 跟 or 一組'),
    e('She speaks|not only English|*and also|Japanese.', 'but also', '她不只會說英文，也會說日文。', 'not only 跟 but also 一組'),
    e('Neither|the phone|*or the laptop|is working.', 'nor the laptop', '電話和筆電都壞了。', 'neither 跟 nor 一組'),
    b('You can|either|call us|or|email us', '你可以打電話或寄信給我們。', 'either … or 二選一'),
    b('The plan|is|both|cheap|and fast', '這個方案又便宜又快。', 'both … and 兩個都'),
    b('He is|not only|smart|but also|kind', '他不只聰明，也很親切。', 'not only … but also'),
    c('You can contact us _____ by phone or by email.', 'either|neither|both|not only', 0, '你可以打電話或寄信聯絡我們。', 'either A or B ＝ 兩個選一個'),
    c('_____ the manager nor her assistant was in the office.', 'Neither|Either|Both|Not only', 0, '經理和她的助理都不在辦公室。', 'Neither A nor B ＝ 兩個都不'),
    e('The hotel|is|*both cheap|or clean.', 'both cheap and', '這家飯店又便宜又乾淨。', 'both 配 and'),
    e('The hotel offers|not only free Wi-Fi|*and also|free breakfast.', 'but also', '飯店不只提供免費網路，也有免費早餐。', 'not only 配 but also'),
    b('Both|the price|and|the quality|are good', '價格和品質都很好。', 'Both A and B ＝ 兩個都'),
  ],
  g18: [
    c('Please call me as soon as you _____ the airport.', 'reach|will reach|reached|reaching', 0, '你一到機場就打給我。', 'as soon as 後面不放 will'),
    c('You can borrow my car as long as you _____ it back by noon.', 'will bring|bring|brought|brings', 1, '只要中午前還車，你就可以借。', 'as long as 後面不放 will'),
    c('_____ I get the data, I will send you the chart.', 'As long|So that|As soon as|Even', 2, '我一拿到資料就寄圖表給你。', '一……就…… → As soon as'),
    c('We will wait here until the bus _____.', 'will come|came|coming|comes', 3, '我們會在這等到公車來。', 'until 後面也不放 will'),
    e('I will reply|as soon as|*I will get|your email.', 'I get', '我一收到你的信就回覆。', 'as soon as 後面不放 will'),
    e('We will start|the meeting|when everyone|*will arrive.', 'arrives', '大家一到我們就開會。', 'when 講未來也不放 will'),
    e('As soon as|the price|*will drop,|we will buy more.', 'drops,', '一降價我們就多買。', 'as soon as 後面不放 will'),
    b('Call me|as soon as|the package|arrives', '包裹一到就打給我。', 'as soon as＋arrives'),
    b('You can|join us|as long as|you|are on time', '只要準時，你就可以加入。', 'as long as＝只要'),
    b('I will|wait|until|you|come back', '我會等到你回來。', 'until 後面用 come，不加 will'),
    c('Please call me _____ you arrive at the airport.', 'as soon as|as long as|as well as|so that', 0, '你一到機場就打給我。', '一……就 → as soon as'),
    c('You can stay _____ you keep the room clean.', 'as long as|as soon as|unless|so that', 0, '只要你保持房間乾淨，就可以住下來。', '只要……就 → as long as'),
    e('*As long as|the meeting ended,|everyone|left the room.', 'As soon as', '會議一結束大家就離開了。', '一……就 → As soon as'),
    e('Once|*you will sign|the contract,|we can start.', 'you sign', '你一簽約，我們就能開始。', 'Once 那半句用現在，不加 will'),
    b('As soon as|I get|the results,|I will|email you', '我一拿到結果就寄信給你。', 'As soon as 那半句用現在'),
  ],
  g19: [
    c("We don't have _____ time before the deadline.", 'many|much|few|a few', 1, '截止前我們沒有很多時間。', '時間數不出來 → much'),
    c('How _____ people will attend the event?', 'much|little|many|less', 2, '會有多少人參加活動？', '人數得出來 → many'),
    c('There are only _____ seats left on the bus.', 'a little|little|much|a few', 3, '公車上只剩幾個位子。', '位子數得出來 → a few'),
    c('Could I have _____ water, please?', 'a little|a few|many|few', 0, '可以給我一點水嗎？', '水數不出來 → a little'),
    e('There|is|*many|information on the website.', 'much', '網站上有很多資訊。', '資訊數不出來 → much'),
    e('We|received|*much|complaints last week.', 'many', '我們上週收到很多抱怨。', '抱怨數得出來 → many'),
    e('I have|*a few|money|left this month.', 'a little', '我這個月只剩一點錢。', '錢數不出來 → a little'),
    b('We|have|a few|questions|about the plan', '我們對計畫有幾個問題。', '問題數得出來 → a few'),
    b('There is|only|a little|milk|in the fridge', '冰箱裡只剩一點牛奶。', '牛奶數不出來 → a little'),
    b('How much|does|this jacket|cost?', '這件外套多少錢？', '問價錢 → How much'),
    c('We don\'t have _____ time before the flight.', 'much|many|a few|several', 0, '登機前我們沒剩多少時間。', 'time 數不出來 → much'),
    c('There are only _____ seats left for the concert.', 'a few|a little|much|little', 0, '音樂會只剩幾個座位。', 'seats 數得出來 → a few'),
    e('How|*many|money|do you need?', 'much', '你需要多少錢？', '錢數不出來 → much'),
    e('There|is|*a few|coffee left.', 'a little', '還剩一點咖啡。', '咖啡數不出來 → a little'),
    b('How many|people|will attend|the seminar?', '研討會有多少人參加？', '人數得出來 → How many'),
  ],
  g20: [
    c('Should you _____ further information, please contact us.', 'needs|need|needed|needing', 1, '如果您需要更多資訊，請聯絡我們。', 'Should you 後面直接接動作'),
    c('_____ you have any questions, call our help desk.', 'Would|Could|Should|Did', 2, '如果您有任何問題，請打給服務台。', 'Should 放前面 ＝ 如果'),
    c('Should the item _____ damaged, we will replace it.', 'is|was|being|be', 3, '如果商品有損壞，我們會更換。', 'Should 後面用原本的 be'),
    c('_____ you require a receipt, please ask the cashier.', 'Should|Must|Unless|Will', 0, '如果您需要收據，請洽收銀員。', '信件客氣說「如果」→ Should'),
    e('Should you|*needs|any help,|please let us know.', 'need', '如果您需要協助，請告訴我們。', 'Should you 後面不加 s'),
    e('Should|the order|*arrives|late, please call us.', 'arrive', '如果訂單晚到，請來電。', 'Should 後面不加 s'),
    e('*Should you will|have questions,|feel free|to email me.', 'Should you', '如果有問題，歡迎寄信給我。', 'Should 已經有「如果」，不放 will'),
    b('Should you|have|any questions,|please|contact us', '如果您有任何問題，請聯絡我們。', 'Should you ＝ If you'),
    b('Should|the meeting|be canceled,|we will|email you', '如果會議取消，我們會寄信通知。', 'Should 放前面 ＝ 如果'),
    b('Please|call me|should you|need|more details', '如果您需要更多細節，請來電。', 'should you 也可放後半句'),
    c('Should the package _____ late, please contact us.', 'arrive|arrives|arrived|arriving', 0, '如果包裹晚到，請聯絡我們。', 'Should 後面用原本的動作'),
    c('_____ you wish to cancel, please call 48 hours in advance.', 'Should|Would|Must|Could', 0, '如果您想取消，請提前 48 小時來電。', 'Should 放前面 ＝ 如果'),
    e('Should you|*wanted|a different room,|let us know.', 'want', '如果您想換房，請告訴我們。', 'Should you 後面用原本的動作'),
    e('*Should|you will need|a taxi,|ask the front desk.', 'Should you need', '如果需要計程車，請洽櫃台。', 'Should you 已經是「如果」，不加 will'),
    b('Should you|have|any problems,|please|call us', '如果您有任何問題，請來電。', 'Should you ＝ If you'),
  ],
};

function build(): GrammarDrill[] {
  const out: GrammarDrill[] = [];
  for (const [lessonId, rows] of Object.entries(RAW)) {
    rows.forEach((r, i) => {
      const id = `${lessonId}-d${String(i + 1).padStart(2, '0')}`;
      if (r[0] === 'c') {
        let options = r[2].split('|');
        let answer = r[3];
        if (i >= 10) {
          // 第二批：正解寫在第一個，依序輪流放到不同位置
          const target = (i + Number(lessonId.slice(1))) % options.length;
          const correct = options[answer];
          const others = options.filter((_, k) => k !== answer);
          others.splice(target, 0, correct);
          options = others;
          answer = target;
        }
        out.push({ id, lessonId, kind: 'choice', stem: r[1], options, answer, zh: r[4], tip: r[5] });
      } else if (r[0] === 'e') {
        const parts = r[1].split('|');
        const wrong = parts.findIndex((p) => p.startsWith('*'));
        out.push({ id, lessonId, kind: 'spot_error', segments: parts.map((p) => p.replace(/^\*/, '')), wrong, fix: r[2], zh: r[3], tip: r[4] });
      } else {
        out.push({ id, lessonId, kind: 'build', tiles: r[1].split('|'), zh: r[2], tip: r[3] });
      }
    });
  }
  return out;
}

export const GRAMMAR_DRILLS: GrammarDrill[] = build();
export const DRILL_MAP = new Map(GRAMMAR_DRILLS.map((d) => [d.id, d]));
export const drillsFor = (lessonId: string): GrammarDrill[] => GRAMMAR_DRILLS.filter((d) => d.lessonId === lessonId);

/** 句子完整版（給錯題本／解析顯示） */
export function drillSentence(d: GrammarDrill): string {
  if (d.kind === 'choice') return d.stem.replace('_____', d.options[d.answer]);
  if (d.kind === 'spot_error') return d.segments.map((s, i) => (i === d.wrong ? d.fix : s)).join(' ');
  return d.tiles.join(' ');
}

/** 用 id 當種子把詞塊打亂（同一題每次順序一樣，而且一定跟正確順序不同） */
export function shuffledTiles(d: BuildDrill): number[] {
  let seed = 0;
  for (const ch of d.id) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const idx = d.tiles.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const j = seed % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  if (idx.every((v, i) => v === i)) idx.push(idx.shift() as number);
  return idx;
}

export const DRILL_KIND_LABEL: Record<DrillKind, string> = {
  choice: '四選一',
  spot_error: '找錯字',
  build: '組句子',
};
