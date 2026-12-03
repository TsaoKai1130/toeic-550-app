// 寫作練習：Lv.1（550）積木拼句；Lv.2／Lv.3（750／900）實戰訊息與 Email 短寫
import type { Level } from './levels';

export interface TileTask {
  id: string;
  level: 550;
  mode: 'tiles';
  promptZh: string;
  /** 正確句子，用空白切成積木 */
  answer: string;
  tip: string;
}

export interface WriteTask {
  id: string;
  level: Exclude<Level, 550>;
  mode: 'write';
  title: string;
  promptZh: string;
  /** 必備關鍵字（檢查有沒有用到，不分大小寫） */
  keywords: string[];
  sample550: { en: string; zh: string };
  sample900: { en: string; zh: string };
}

export type WritingTask = TileTask | WriteTask;

export const WRITING: WritingTask[] = [
  { id: 'wr01', level: 550, mode: 'tiles', promptZh: '我想要一杯咖啡。', answer: 'I would like a cup of coffee.', tip: 'I would like ＝ 我想要（比 I want 更客氣）。' },
  { id: 'wr02', level: 550, mode: 'tiles', promptZh: '會議在下午三點開始。', answer: 'The meeting starts at 3 P.M.', tip: '時刻用 at；主詞 the meeting 是單數，動詞加 s。' },
  { id: 'wr03', level: 550, mode: 'tiles', promptZh: '請在週五前寄出報告。', answer: 'Please send the report by Friday.', tip: 'by + 時間＝在…之前（截止日）。' },
  { id: 'wr04', level: 550, mode: 'tiles', promptZh: '我昨天收到你的電子郵件了。', answer: 'I received your email yesterday.', tip: 'yesterday → 動詞用過去式 received。' },
  { id: 'wr05', level: 550, mode: 'tiles', promptZh: '你可以幫我搬這個箱子嗎？', answer: 'Can you help me with this box?', tip: 'help + 人 + with + 東西＝幫某人處理某事。' },
  { id: 'wr06', level: 550, mode: 'tiles', promptZh: '這家餐廳的食物非常好吃。', answer: 'The food at this restaurant is very good.', tip: 'be 動詞 + 形容詞：is very good。' },
  { id: 'wr07', level: 550, mode: 'tiles', promptZh: '我們的班機延誤了兩個小時。', answer: 'Our flight was delayed by two hours.', tip: '被動語態 was delayed；by + 時間長度＝延誤了多久。' },
  { id: 'wr08', level: 550, mode: 'tiles', promptZh: '我每天搭捷運上班。', answer: 'I take the MRT to work every day.', tip: 'every day 是習慣，用現在式。' },
  { id: 'wr09', level: 550, mode: 'tiles', promptZh: '包裹明天會送到。', answer: 'The package will arrive tomorrow.', tip: 'tomorrow → will + 原形動詞。' },
  {
    id: 'wr10', level: 750, mode: 'write', title: '回覆朋友的晚餐邀約',
    promptZh: '朋友傳訊息問你週六要不要一起吃晚餐。請回覆答應，並問幾點、在哪裡。',
    keywords: ['Saturday', 'what time', 'where'],
    sample550: { en: 'Sure! Dinner on Saturday sounds great. What time and where?', zh: '好啊！週六吃晚餐聽起來很棒。幾點、在哪裡？' },
    sample900: { en: "I'd love to! Saturday works perfectly for me. Just let me know what time and where you'd like to meet.", zh: '我很樂意！週六我完全可以，再跟我說幾點、想在哪裡碰面就好。' },
  },
  {
    id: 'wr11', level: 750, mode: 'write', title: '確認出貨',
    promptZh: '客戶問訂單何時出貨。請回覆：今天已出貨，預計週四送達，並提供追蹤編號 TW1234。',
    keywords: ['shipped', 'Thursday', 'tracking number'],
    sample550: { en: 'Your order was shipped today. It will arrive on Thursday. The tracking number is TW1234.', zh: '您的訂單今天已出貨，週四會送達。追蹤編號是 TW1234。' },
    sample900: { en: "I'm pleased to confirm that your order was shipped today and is expected to arrive on Thursday. You can track it with the following tracking number: TW1234.", zh: '很高興通知您，您的訂單已於今天出貨，預計週四送達。您可以用以下追蹤編號查詢：TW1234。' },
  },
  {
    id: 'wr12', level: 750, mode: 'write', title: '會議改期',
    promptZh: '你明天上午 10 點的會議無法參加，請寫訊息給同事道歉，並提議改到週五。',
    keywords: ['sorry', 'reschedule', 'Friday'],
    sample550: { en: "Sorry, I can't make the meeting tomorrow at 10. Can we reschedule to Friday?", zh: '抱歉，我明天十點的會議沒辦法參加。可以改到週五嗎？' },
    sample900: { en: "I'm sorry, but something has come up and I won't be able to attend tomorrow's 10 A.M. meeting. Would it be possible to reschedule for Friday at the same time?", zh: '很抱歉，我臨時有事，無法參加明天上午十點的會議。有可能改到週五同一時間嗎？' },
  },
  {
    id: 'wr13', level: 750, mode: 'write', title: '向主管請假',
    promptZh: '寫給主管：下週一想請一天假去看醫生。',
    keywords: ['day off', 'Monday', 'appointment'],
    sample550: { en: "Could I take a day off next Monday? I have a doctor's appointment.", zh: '我下週一可以請一天假嗎？我要去看醫生。' },
    sample900: { en: "I'd like to request a day off next Monday for a medical appointment. I'll make sure my tasks are covered before I leave.", zh: '我想申請下週一請假一天去看診。離開前我會確保工作都有人接手。' },
  },
  {
    id: 'wr14', level: 900, mode: 'write', title: '處理客訴',
    promptZh: '客戶抱怨收到的商品損壞。請道歉，並提供免費換貨或全額退款兩個選擇。',
    keywords: ['apologize', 'replacement', 'full refund'],
    sample550: { en: 'We apologize that the item was damaged. We can send you a replacement or give you a full refund.', zh: '很抱歉商品損壞了。我們可以寄新品給您，或是全額退款。' },
    sample900: { en: 'We sincerely apologize for the damaged item. We would be happy to send you a replacement at no extra cost or issue a full refund, whichever you prefer.', zh: '對於商品損壞，我們深感抱歉。我們很樂意免費為您寄送替換品，或辦理全額退款，依您的偏好決定。' },
  },
  {
    id: 'wr15', level: 900, mode: 'write', title: '跟進報價',
    promptZh: '上週你寄了報價給潛在客戶，請寫一封簡短 Email 跟進，詢問對方是否有任何問題。',
    keywords: ['follow up', 'quote', 'questions'],
    sample550: { en: 'I want to follow up on the quote I sent last week. Do you have any questions?', zh: '我想跟進上週寄給您的報價。請問您有任何問題嗎？' },
    sample900: { en: "I'm writing to follow up on the quote I sent last week. Please let me know if you have any questions or if there's anything else we can provide to support your decision.", zh: '我來信跟進上週寄出的報價。若您有任何問題，或需要我們提供其他資料協助您決策，請隨時告訴我。' },
  },
  {
    id: 'wr16', level: 900, mode: 'write', title: '撰寫會議摘要',
    promptZh: '寫一段會議摘要：大家同意把新品上市延到 6 月，由 Amy 負責更新時程。',
    keywords: ['agreed', 'postpone', 'June', 'responsible'],
    sample550: { en: 'We agreed to postpone the launch to June. Amy is responsible for updating the schedule.', zh: '我們同意把上市延到六月。Amy 負責更新時程。' },
    sample900: { en: "During today's meeting, we unanimously agreed to postpone the product launch until June. Amy will be responsible for updating the project timeline and sharing it with the team by Friday.", zh: '在今天的會議中，我們一致同意將產品上市延至六月。Amy 將負責更新專案時程，並在週五前分享給團隊。' },
  },
];
