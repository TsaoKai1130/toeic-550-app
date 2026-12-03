// 口說跟讀：生活與職場情境，每題有「550 簡單好講版」和「900 道地進階版」
// rhythm 用「 / 」切出換氣、斷句的節奏，跟著節奏唸就會很自然。
import type { Level } from './levels';

export interface SpeakLine {
  en: string;
  zh: string;
  /** 斷句節奏，例如 Could I / get an iced latte / please? */
  rhythm: string;
}

export interface SpeakingItem {
  id: string;
  level: Level;
  emoji: string;
  scene: string;
  /** 情境說明（繁體中文） */
  situationZh: string;
  simple: SpeakLine;
  natural: SpeakLine;
  tip: string;
}

export const SPEAKING: SpeakingItem[] = [
  {
    id: 'sp01', level: 550, emoji: '☕', scene: '點咖啡',
    situationZh: '你在咖啡店，想點一杯冰拿鐵。',
    simple: { en: 'Can I have an iced latte, please?', zh: '可以給我一杯冰拿鐵嗎？', rhythm: 'Can I have / an iced latte, / please?' },
    natural: { en: 'Could I get a large iced latte with oat milk, please?', zh: '可以給我一杯大杯燕麥奶冰拿鐵嗎？', rhythm: 'Could I get / a large iced latte / with oat milk, / please?' },
    tip: 'Can I have…? 是點餐萬用句；道地一點可以說 Could I get…?',
  },
  {
    id: 'sp02', level: 550, emoji: '🍜', scene: '餐廳點餐',
    situationZh: '服務生來點餐，你想點今日特餐。',
    simple: { en: "I'd like the special, please.", zh: '我要今日特餐，謝謝。', rhythm: "I'd like / the special, / please." },
    natural: { en: "What do you recommend? I think I'll go with today's special.", zh: '你推薦什麼？我想我就點今日特餐吧。', rhythm: "What do you recommend? / I think I'll go with / today's special." },
    tip: "I'd like… 是最安全的點餐句；I'll go with… 是「我選…」的道地說法。",
  },
  {
    id: 'sp03', level: 550, emoji: '👋', scene: '認識新同事',
    situationZh: '第一天上班，跟新同事打招呼。',
    simple: { en: "Hi, I'm Kai. Nice to meet you.", zh: '嗨，我是 Kai，很高興認識你。', rhythm: "Hi, / I'm Kai. / Nice to meet you." },
    natural: { en: "Hi, I'm Kai from the sales team. It's great to finally meet you in person.", zh: '嗨，我是業務部的 Kai。終於見到你本人了，真開心。', rhythm: "Hi, I'm Kai / from the sales team. / It's great to finally / meet you in person." },
    tip: '自我介紹加上部門（from the sales team），對方馬上記得你。',
  },
  {
    id: 'sp04', level: 550, emoji: '📸', scene: '請人幫忙拍照',
    situationZh: '出去玩，想請路人幫你們拍照。',
    simple: { en: 'Excuse me, could you take a photo for us?', zh: '不好意思，可以幫我們拍張照嗎？', rhythm: 'Excuse me, / could you take a photo / for us?' },
    natural: { en: 'Sorry to bother you, but would you mind taking a quick photo of us?', zh: '不好意思打擾一下，可以幫我們快速拍張照嗎？', rhythm: 'Sorry to bother you, / but would you mind / taking a quick photo / of us?' },
    tip: 'Would you mind + V-ing? 是很有禮貌的請求，回答 Not at all 是「不介意，可以」。',
  },
  {
    id: 'sp05', level: 550, emoji: '🧳', scene: '機場報到',
    situationZh: '在航空公司櫃檯辦理登機報到。',
    simple: { en: "I'd like to check in, please. Here's my passport.", zh: '我要辦理報到，這是我的護照。', rhythm: "I'd like to check in, / please. / Here's my passport." },
    natural: { en: "Hi, I'm checking in for the 3 P.M. flight to Tokyo. Could I get a window seat?", zh: '嗨，我要報到下午三點飛東京的班機。可以給我靠窗的位子嗎？', rhythm: "Hi, I'm checking in / for the 3 P.M. flight / to Tokyo. / Could I get / a window seat?" },
    tip: '想要靠走道就說 an aisle seat（aisle 的 s 不發音）。',
  },
  {
    id: 'sp06', level: 550, emoji: '🏨', scene: '飯店入住',
    situationZh: '到飯店櫃檯辦理入住。',
    simple: { en: 'I have a reservation under Lin.', zh: '我有用「林」的名字訂房。', rhythm: 'I have a reservation / under Lin.' },
    natural: { en: 'Hi, I have a reservation under Lin for three nights. Is early check-in possible?', zh: '嗨，我用「林」訂了三晚。可以提早入住嗎？', rhythm: 'Hi, / I have a reservation / under Lin / for three nights. / Is early check-in / possible?' },
    tip: 'under + 名字＝用這個名字訂的。',
  },
  {
    id: 'sp07', level: 550, emoji: '🛍️', scene: '逛街問價格',
    situationZh: '看到一件喜歡的外套，想問價格和尺寸。',
    simple: { en: 'How much is this?', zh: '這個多少錢？', rhythm: 'How much / is this?' },
    natural: { en: 'Excuse me, how much is this jacket? Do you have it in a medium?', zh: '不好意思，這件外套多少錢？有 M 號嗎？', rhythm: 'Excuse me, / how much is this jacket? / Do you have it / in a medium?' },
    tip: 'Do you have it in + 尺寸／顏色？ 是逛街必備句。',
  },
  {
    id: 'sp08', level: 750, emoji: '📋', scene: '回報專案進度',
    situationZh: '主管問你專案進度，你要說明一切照進度進行。',
    simple: { en: 'The project is on schedule.', zh: '專案照進度進行中。', rhythm: 'The project / is on schedule.' },
    natural: { en: "We're right on schedule. The design is done, and we'll start testing next week.", zh: '我們完全照進度走。設計已完成，下週開始測試。', rhythm: "We're right on schedule. / The design is done, / and we'll start testing / next week." },
    tip: '先講結論（on schedule），再補兩個具體進度，聽起來就很專業。',
  },
  {
    id: 'sp09', level: 750, emoji: '📅', scene: '更改會議時間',
    situationZh: '臨時有事，想把會議改到週五。',
    simple: { en: 'Can we move our meeting to Friday?', zh: '我們的會議可以改到週五嗎？', rhythm: 'Can we move / our meeting / to Friday?' },
    natural: { en: 'Something came up on my end. Would it be possible to push our meeting to Friday afternoon?', zh: '我這邊臨時有事。會議有可能延到週五下午嗎？', rhythm: 'Something came up / on my end. / Would it be possible / to push our meeting / to Friday afternoon?' },
    tip: 'Something came up＝臨時有事，是很自然又不用多解釋的說法。',
  },
  {
    id: 'sp10', level: 750, emoji: '📞', scene: '電話留言',
    situationZh: '打電話找同事但他不在，請對方轉達。',
    simple: { en: 'Could you ask him to call me back?', zh: '可以請他回電給我嗎？', rhythm: 'Could you ask him / to call me back?' },
    natural: { en: 'Could you let him know I called? He can reach me at this number anytime after two.', zh: '可以跟他說我打來過嗎？兩點以後他隨時可以打這支電話找我。', rhythm: 'Could you let him know / I called? / He can reach me / at this number / anytime after two.' },
    tip: 'reach me＝聯絡到我，電話英文超常用。',
  },
  {
    id: 'sp11', level: 750, emoji: '💬', scene: '週一閒聊',
    situationZh: '週一早上在茶水間跟同事聊週末。',
    simple: { en: 'How was your weekend?', zh: '你週末過得如何？', rhythm: 'How was / your weekend?' },
    natural: { en: 'Did you do anything fun this weekend? I finally tried that new ramen place.', zh: '你週末有做什麼好玩的嗎？我終於去吃了那家新開的拉麵店。', rhythm: 'Did you do / anything fun / this weekend? / I finally tried / that new ramen place.' },
    tip: '問完對方，再分享一件自己的事，對話就能自然延續。',
  },
  {
    id: 'sp12', level: 750, emoji: '🙏', scene: '為晚回覆道歉',
    situationZh: '昨天請假，今天才回覆客戶。',
    simple: { en: 'Sorry for the late reply.', zh: '抱歉這麼晚回覆。', rhythm: 'Sorry / for the late reply.' },
    natural: { en: 'Apologies for the delayed response. I was out of the office yesterday.', zh: '抱歉回覆晚了，我昨天不在辦公室。', rhythm: 'Apologies / for the delayed response. / I was out of the office / yesterday.' },
    tip: 'out of the office＝不在公司（請假、出差都可以用）。',
  },
  {
    id: 'sp13', level: 900, emoji: '🤝', scene: '跟客戶議價',
    situationZh: '客戶報價偏高，你想用長期合約換更好的單價。',
    simple: { en: 'Can you give us a better price?', zh: '可以給我們更好的價格嗎？', rhythm: 'Can you give us / a better price?' },
    natural: { en: 'If we commit to a two-year contract, is there any flexibility on the unit price?', zh: '如果我們簽兩年合約，單價有沒有調整的空間？', rhythm: 'If we commit / to a two-year contract, / is there any flexibility / on the unit price?' },
    tip: '用「條件 + flexibility」議價，比直接要求降價更有禮貌、更有效。',
  },
  {
    id: 'sp14', level: 900, emoji: '📊', scene: '簡報開場',
    situationZh: '你要在會議上報告第三季業績。',
    simple: { en: 'Today I will talk about our sales.', zh: '今天我要談談我們的業績。', rhythm: 'Today / I will talk about / our sales.' },
    natural: { en: "Thanks for joining. Today I'd like to walk you through our third-quarter results and share a few key takeaways.", zh: '謝謝大家參加。今天我想帶大家看第三季的成果，並分享幾個重點。', rhythm: "Thanks for joining. / Today I'd like to / walk you through / our third-quarter results / and share / a few key takeaways." },
    tip: 'walk you through＝一步步帶你看；key takeaways＝重點結論。',
  },
  {
    id: 'sp15', level: 900, emoji: '🗣️', scene: '婉拒提案',
    situationZh: '對方的提案超出預算，你要有禮貌地拒絕。',
    simple: { en: "Sorry, we can't accept this offer.", zh: '抱歉，我們無法接受這個提案。', rhythm: "Sorry, / we can't accept / this offer." },
    natural: { en: "We appreciate the proposal, but unfortunately it doesn't quite fit our budget this quarter.", zh: '很感謝您的提案，但很可惜這一季的預算不太能配合。', rhythm: "We appreciate the proposal, / but unfortunately / it doesn't quite fit / our budget / this quarter." },
    tip: '先感謝、再用 unfortunately 婉轉說明原因，是商務拒絕的黃金公式。',
  },
  {
    id: 'sp16', level: 900, emoji: '✅', scene: '會議總結',
    situationZh: '會議快結束，你要總結並確認分工。',
    simple: { en: 'So, we agree on the next steps.', zh: '所以，我們對下一步達成共識了。', rhythm: 'So, / we agree / on the next steps.' },
    natural: { en: "To wrap things up, let's recap the action items and confirm who's responsible for each one.", zh: '最後收個尾，我們回顧一下待辦事項，並確認每一項由誰負責。', rhythm: "To wrap things up, / let's recap / the action items / and confirm / who's responsible / for each one." },
    tip: 'wrap up＝收尾；action items＝會後待辦事項。',
  },
];
