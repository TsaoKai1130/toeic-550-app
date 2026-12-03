import type { Level } from './levels';

// 母語換字練語感：一個「句型框」＋ 4 個可以換的字。
// template 裡的 {} 是會被換掉的位置；zhTemplate 的 {} 會換成對應的中文。
// 例：Could you send me {}? ＋ the file／檔案 → Could you send me the file?／可以請你寄檔案給我嗎？
// 不用文法術語，只教「這句話怎麼開口」。

export interface PatternOption {
  en: string;
  zh: string;
}

export interface PatternFrame {
  id: string;
  level: Level;
  /** 白話情境名稱 */
  title: string;
  template: string;
  zhTemplate: string;
  options: PatternOption[];
  /** 一行小提醒 */
  tip: string;
}

export const PATTERNS: PatternFrame[] = [
  {
    "id": "pt1",
    "level": 550,
    "title": "請別人寄東西",
    "template": "Could you send me {}?",
    "zhTemplate": "可以請你寄{}給我嗎？",
    "options": [
      {
        "en": "the file",
        "zh": "檔案"
      },
      {
        "en": "the photo",
        "zh": "照片"
      },
      {
        "en": "the address",
        "zh": "地址"
      },
      {
        "en": "the receipt",
        "zh": "收據"
      }
    ],
    "tip": "Could you…? 比 Can you…? 更客氣。"
  },
  {
    "id": "pt2",
    "level": 550,
    "title": "說出你想做的事",
    "template": "I'd like to {}.",
    "zhTemplate": "我想要{}。",
    "options": [
      {
        "en": "order coffee",
        "zh": "點咖啡"
      },
      {
        "en": "check in",
        "zh": "辦理入住"
      },
      {
        "en": "confirm the time",
        "zh": "確認時間"
      },
      {
        "en": "ask a question",
        "zh": "問個問題"
      }
    ],
    "tip": "I'd like to ＝ 我想要，更有禮貌。"
  },
  {
    "id": "pt3",
    "level": 550,
    "title": "改時間",
    "template": "Can we move {} to Friday?",
    "zhTemplate": "我們可以把{}改到週五嗎？",
    "options": [
      {
        "en": "the meeting",
        "zh": "會議"
      },
      {
        "en": "the delivery",
        "zh": "送貨"
      },
      {
        "en": "our dinner",
        "zh": "晚餐"
      },
      {
        "en": "the deadline",
        "zh": "截止日"
      }
    ],
    "tip": "move A to B ＝ 把 A 改到 B。"
  },
  {
    "id": "pt4",
    "level": 550,
    "title": "說謝謝",
    "template": "Thank you for {}.",
    "zhTemplate": "謝謝{}。",
    "options": [
      {
        "en": "your help",
        "zh": "你的幫忙"
      },
      {
        "en": "waiting",
        "zh": "等待"
      },
      {
        "en": "the quick reply",
        "zh": "快速回覆"
      },
      {
        "en": "coming today",
        "zh": "今天來"
      }
    ],
    "tip": "for 後面放東西，或動作加 -ing。"
  },
  {
    "id": "pt5",
    "level": 550,
    "title": "問在哪裡做",
    "template": "Where can I {}?",
    "zhTemplate": "我可以在哪裡{}？",
    "options": [
      {
        "en": "buy a ticket",
        "zh": "買票"
      },
      {
        "en": "park my car",
        "zh": "停車"
      },
      {
        "en": "find the manager",
        "zh": "找到經理"
      },
      {
        "en": "pay the bill",
        "zh": "付帳"
      }
    ],
    "tip": "Where can I…? 問路、問櫃台都適用。"
  },
  {
    "id": "pt6",
    "level": 550,
    "title": "說你在找什麼",
    "template": "I'm looking for {}.",
    "zhTemplate": "我在找{}。",
    "options": [
      {
        "en": "the exit",
        "zh": "出口"
      },
      {
        "en": "a gift",
        "zh": "禮物"
      },
      {
        "en": "the restroom",
        "zh": "洗手間"
      },
      {
        "en": "my phone",
        "zh": "我的手機"
      }
    ],
    "tip": "look for ＝ 找。"
  },
  {
    "id": "pt7",
    "level": 750,
    "title": "請對方告知",
    "template": "Could you let me know {}?",
    "zhTemplate": "可以請你告訴我{}嗎？",
    "options": [
      {
        "en": "when it arrives",
        "zh": "什麼時候到"
      },
      {
        "en": "what time it starts",
        "zh": "幾點開始"
      },
      {
        "en": "how much it costs",
        "zh": "要多少錢"
      },
      {
        "en": "where to sign",
        "zh": "在哪裡簽名"
      }
    ],
    "tip": "let me know ＝ 讓我知道，職場信件很常用。"
  },
  {
    "id": "pt8",
    "level": 750,
    "title": "約好回覆時間",
    "template": "I will get back to you {}.",
    "zhTemplate": "我會{}回覆你。",
    "options": [
      {
        "en": "by Friday",
        "zh": "在週五前"
      },
      {
        "en": "tomorrow morning",
        "zh": "明天早上"
      },
      {
        "en": "as soon as I can",
        "zh": "儘快"
      },
      {
        "en": "after the meeting",
        "zh": "會議後"
      }
    ],
    "tip": "get back to you ＝ 回覆你。"
  },
  {
    "id": "pt9",
    "level": 750,
    "title": "誠懇道歉",
    "template": "We are sorry for {}.",
    "zhTemplate": "我們為{}道歉。",
    "options": [
      {
        "en": "the delay",
        "zh": "延誤"
      },
      {
        "en": "the mistake",
        "zh": "錯誤"
      },
      {
        "en": "the trouble",
        "zh": "造成的麻煩"
      },
      {
        "en": "the late reply",
        "zh": "太晚回覆"
      }
    ],
    "tip": "sorry for ＋ 事情。"
  },
  {
    "id": "pt10",
    "level": 900,
    "title": "禮貌請求",
    "template": "I would appreciate it if you could {}.",
    "zhTemplate": "若您能{}，我會很感激。",
    "options": [
      {
        "en": "confirm by noon",
        "zh": "中午前確認"
      },
      {
        "en": "send the invoice",
        "zh": "寄出請款單"
      },
      {
        "en": "review the contract",
        "zh": "看過合約"
      },
      {
        "en": "join the call",
        "zh": "加入通話"
      }
    ],
    "tip": "比 Please 更客氣的高分說法。"
  },
  {
    "id": "pt11",
    "level": 900,
    "title": "提供協助",
    "template": "Please let us know if you need {}.",
    "zhTemplate": "如果您需要{}，請告訴我們。",
    "options": [
      {
        "en": "more time",
        "zh": "更多時間"
      },
      {
        "en": "any changes",
        "zh": "任何修改"
      },
      {
        "en": "further details",
        "zh": "更多細節"
      },
      {
        "en": "a refund",
        "zh": "退款"
      }
    ],
    "tip": "if 後面不放 will。"
  },
  {
    "id": "pt12",
    "level": 900,
    "title": "信件結尾",
    "template": "We look forward to {}.",
    "zhTemplate": "我們期待{}。",
    "options": [
      {
        "en": "working with you",
        "zh": "與您合作"
      },
      {
        "en": "hearing from you",
        "zh": "收到您的回覆"
      },
      {
        "en": "seeing you soon",
        "zh": "很快見到您"
      },
      {
        "en": "your visit",
        "zh": "您的來訪"
      }
    ],
    "tip": "to 後面接 -ing 或東西。"
  }
];

/** 把選到的字填進英文句型 */
export function fillEn(p: PatternFrame, i: number): string {
  return p.template.replace('{}', p.options[i].en);
}

/** 把選到的字填進中文意思 */
export function fillZh(p: PatternFrame, i: number): string {
  return p.zhTemplate.replace('{}', p.options[i].zh);
}
