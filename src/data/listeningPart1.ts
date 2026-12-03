import type { Level } from './levels';
import type { Letter4 } from './part5';

// Part 1 照片描述：看圖、聽四句英文，選最符合照片的一句（共 30 題）
// 圖片沿用單字插畫（assets/vocab/<image>.jpg）。新增題目：複製一列，正解寫在第一個，程式會自動輪流換位置。

export interface Part1Question {
  id: string;
  level: Level;
  /** 圖片代號，對應 VOCAB_IMAGES 的 key */
  image: string;
  /** 照片重點（中文，作答後才顯示） */
  scene: string;
  options: Record<Letter4, string>;
  optionsZh: Record<Letter4, string>;
  answer: Letter4;
  explanation: string;
}

type Row = [Level, string, string, string, string, string];
// [程度, 圖片, 照片重點, '正解|錯1|錯2|錯3', '中文正解|中文錯1|中文錯2|中文錯3', 解析]

const ROWS: Row[] = [
  [550, 'v014', '工人拿扳手修機器', 'A worker is using a tool on a machine.|A worker is putting on a helmet.|A machine is being loaded onto a truck.|Some tools are hanging on a wall.', '工人正在用工具修機器。|工人正在戴安全帽。|機器正被搬上卡車。|有些工具掛在牆上。', '照片重點是「正在用工具修機器」。戴帽、搬上卡車、工具掛牆都沒出現。'],
  [550, 'v012', '男子打開放文具的櫃子', 'A man is opening a cabinet.|A man is closing a window.|Some boxes are stacked on the floor.|A man is writing on a notepad.', '男子正在打開櫃子。|男子正在關窗。|有些箱子疊在地上。|男子正在記事本上寫字。', '看動作：他在「開櫃子」。closing 是相反動作，地上的箱子和寫字都沒看到。'],
  [550, 'v021', '多人坐在會議桌旁，一位男子站著', 'Some people are seated around a table.|Everyone is standing in a line.|The chairs are all empty.|Some people are leaving the room.', '有些人圍著桌子坐。|大家都站成一排。|椅子全都是空的。|有些人正在離開房間。', '大部分人坐在桌邊。站成一排、椅子全空、離開房間都和照片不符。'],
  [550, 'v028', '男子指著螢幕上的圖表，台下有聽眾', 'A man is pointing at a screen.|A man is turning off a computer.|A screen is being carried out.|The audience is walking toward the stage.', '男子正指著螢幕。|男子正在關電腦。|螢幕正被搬出去。|觀眾正走向舞台。', '看手的動作：指著螢幕。小心 screen 也出現在錯的選項裡，要聽整句。'],
  [550, 'v032', '大禮堂裡觀眾坐著面向螢幕', 'An audience is facing a screen.|Workers are setting up chairs.|The hall is completely empty.|People are buying tickets at a counter.', '觀眾面向螢幕。|工人正在擺椅子。|大廳完全沒人。|人們正在櫃台買票。', '照片是很多人坐著看螢幕。擺椅子、空無一人、買票都沒出現。'],
  [550, 'v041', '堆高機載著一板箱子，旁邊有卡車', 'A forklift is carrying some boxes.|Some boxes have fallen on the ground.|A truck is being washed.|A man is driving a bus.', '堆高機正載著箱子。|有些箱子掉在地上。|一台卡車正在被清洗。|男子正在開公車。', '堆高機正在載箱子。箱子沒掉、卡車沒在洗，也不是公車。'],
  [550, 'v042', '快遞員抱著包裹在跑', 'A man is running with a package.|A man is opening a package.|A man is sitting at a desk.|Some packages are being weighed.', '男子抱著包裹在跑。|男子正在拆包裹。|男子坐在桌前。|有些包裹正在秤重。', '動作是 running。opening 是拆，照片沒有；秤重也沒出現。'],
  [550, 'v046', '倉庫走道兩旁高架子放滿箱子', 'Boxes have been stored on tall shelves.|Some shelves are being painted.|A worker is climbing a ladder.|The shelves are completely empty.', '箱子被放在高高的架子上。|有些架子正在上漆。|工人正在爬梯子。|架子上什麼都沒有。', '沒有人的照片，常考「東西放在哪裡」。架子滿滿都是箱子，不是空的。'],
  [550, 'v049', '男孩抱著包好的禮物', 'A boy is holding a wrapped package.|A boy is wrapping a gift.|A boy is throwing a box.|A boy is mailing a letter.', '男孩抱著一個包好的包裹。|男孩正在包禮物。|男孩正在丟箱子。|男孩正在寄信。', '禮物已經包好、他抱著。wrapping 是「正在包」，動作不對。'],
  [550, 'v071', '女子把卡遞給收銀員', 'A woman is handing a card to a cashier.|A woman is counting coins.|A cashier is stocking shelves.|A woman is trying on a jacket.', '女子正把卡遞給收銀員。|女子正在數零錢。|收銀員正在補貨。|女子正在試穿外套。', '女子遞卡給收銀員。數零錢、補貨、試穿都沒發生。'],
  [550, 'v102', '乘客坐在飛機靠窗座位', 'A passenger is sitting by a window.|A passenger is boarding a bus.|A pilot is walking down the aisle.|The seats are being cleaned.', '乘客坐在窗邊。|乘客正在上公車。|機師正走在走道上。|座位正在被清潔。', '照片是飛機上靠窗坐著的乘客。bus 和 pilot 都是混淆用的字。'],
  [550, 'v107', '男子拿著護照', 'A man is holding a passport.|A man is signing a contract.|A man is reading a newspaper.|A man is taking a photo.', '男子拿著護照。|男子正在簽合約。|男子正在看報紙。|男子正在拍照。', '手上拿的是護照。passport 和 photo 都跟證件有關，別被 photo 騙。'],
  [550, 'v118', '高速公路上車子塞成一排', 'Cars are lined up on a highway.|A car is being repaired.|People are crossing the street.|A road is closed for construction.', '高速公路上車子排成一排。|一台車正在被修理。|人們正在過馬路。|道路因施工封閉。', '重點是很多車排在一起（塞車）。修車、過馬路、施工都沒看到。'],
  [550, 'v120', '公車司機握著方向盤，後面有乘客', 'A driver is behind the wheel.|A driver is fixing a tire.|Passengers are getting off a train.|The bus is being parked in a garage.', '司機坐在駕駛座上。|司機正在修輪胎。|乘客正在下火車。|公車正被停進車庫。', 'behind the wheel ＝ 在開車。修輪胎、火車、車庫都不符合照片。'],
  [550, 'v121', '兩位男子握手，其中一人拿著紙', 'Two men are shaking hands.|Two men are waving goodbye.|Two men are moving a desk.|One man is tearing up a paper.', '兩位男子正在握手。|兩位男子正在揮手道別。|兩位男子正在搬桌子。|一位男子正在撕紙。', '動作是 shaking hands。揮手、搬桌子、撕紙都沒出現。'],
  [750, 'v047', '工人拿著板夾站在放盒子的架子旁', 'A worker is holding a clipboard near some shelves.|A worker is sweeping the floor.|Some bins are being emptied into a truck.|A worker is reaching for a ladder.', '工人拿著板夾站在架子旁。|工人正在掃地。|有些盒子正被倒進卡車。|工人正伸手拿梯子。', '他拿著板夾（像在點貨）。掃地、倒東西、拿梯子都是照片沒有的動作。'],
  [750, 'v043', '男子用望遠鏡看一台卡車', 'A man is looking through binoculars.|A man is wearing sunglasses.|A truck is being unloaded.|A man is reading a map.', '男子正用望遠鏡看。|男子戴著太陽眼鏡。|卡車正在卸貨。|男子正在看地圖。', '他用望遠鏡在看。sunglasses 也是戴在眼睛上的東西，容易混淆。'],
  [750, 'v052', '男子看著一箱破掉的陶器', 'A man is looking into a box.|A man is sealing a box with tape.|Some dishes are being washed.|A man is carrying a vase upstairs.', '男子正往箱子裡看。|男子正用膠帶封箱。|有些碗盤正在被洗。|男子正把花瓶搬上樓。', '他在往箱子裡看（裡面的東西破了）。封箱、洗碗、搬上樓都不是照片內容。'],
  [750, 'v053', '海上一艘載滿貨櫃的貨船', 'A ship is loaded with containers.|A ship is docked in a repair shop.|Some people are swimming near a boat.|Containers are being stacked in a warehouse.', '船上載滿貨櫃。|船停在修理廠。|有些人在船附近游泳。|貨櫃正被疊在倉庫裡。', '船在海上、載著貨櫃。warehouse（倉庫）和 swimming 都沒出現。'],
  [750, 'v073', '男子抱著箱子走向店裡的櫃台', 'A man is carrying a box toward a counter.|A man is paying with a credit card.|A clerk is opening the front door.|Some boxes are being stacked by the entrance.', '男子正抱著箱子走向櫃台。|男子正在用信用卡付款。|店員正在開大門。|有些箱子正被疊在門口。', '男子抱著箱子往櫃台走。付款、開門、疊箱子都不是照片裡的動作。'],
  [750, 'v085', '應徵者坐在桌前，對面有三位面試官', 'A candidate is facing three interviewers.|Some people are standing in a waiting room.|A woman is handing out name tags.|The interviewers are leaving the office.', '應徵者面對三位面試官。|有些人站在等候室。|一位女子正在發名牌。|面試官正在離開辦公室。', '一人對三人坐著，是面試。等候室、發名牌、離開都沒出現。'],
  [750, 'v103', '男子拉著行李在月台上跑，旁邊有火車', 'A man is hurrying along a platform.|A man is sleeping on a bench.|A train is being repaired.|A man is buying a ticket from a machine.', '男子正沿著月台趕路。|男子正睡在長椅上。|火車正在被修理。|男子正在售票機買票。', 'hurrying ＝ 匆忙趕路。睡覺、修火車、買票都和照片不合。'],
  [750, 'v106', '男子舉著登機證，旁邊有地勤人員', 'A man is showing a boarding pass.|A man is boarding a plane.|An agent is printing a receipt.|A man is packing his suitcase.', '男子正出示登機證。|男子正在登機。|地勤正在印收據。|男子正在整理行李箱。', '小心 boarding pass 和 boarding a plane 長得很像。照片是「出示登機證」，還沒上飛機。'],
  [750, 'v111', '男子把行李箱放上報到櫃台的輸送帶', 'A man is placing a suitcase on a belt.|A man is opening a suitcase.|Some suitcases have been left on a cart.|An agent is weighing a package at a post office.', '男子正把行李箱放上輸送帶。|男子正在打開行李箱。|有些行李箱被放在推車上。|郵局人員正在秤包裹。', '動作是「放上輸送帶」。開箱、推車、郵局都是混淆用的。'],
  [750, 'v114', '月台上的人在揮手，火車停著', 'Some people are waving on a platform.|A train is pulling into a tunnel.|Passengers are buying snacks.|Some people are seated inside a bus.', '月台上有些人在揮手。|火車正開進隧道。|乘客正在買零食。|有些人坐在公車裡。', '人們在月台上揮手，火車是停著的。開進隧道是錯的。'],
  [900, 'v105', '男子用繩子拖著一大堆行李，遠處是機場塔台', 'A man is pulling a large pile of luggage.|Some luggage is being loaded onto a ship.|A man is pushing a shopping cart.|The luggage has been neatly arranged on shelves.', '男子正拉著一大堆行李。|有些行李正被搬上船。|男子正在推購物車。|行李被整齊放在架子上。', 'pulling 是「拉」，pushing 是「推」，聽清楚。行李也不在架子上。'],
  [900, 'v113', '男子在紅色敞篷車旁把鑰匙交給女子', 'A man is handing some keys to a woman.|A woman is getting out of a taxi.|A car is being towed away.|A man is locking a door.', '男子正把鑰匙交給女子。|女子正從計程車下來。|一台車正被拖走。|男子正在鎖門。', '交鑰匙是重點。拖車（towed）和鎖門都是聽起來有關、但照片沒有的事。'],
  [900, 'v117', '擁擠的車廂，乘客站著', 'Passengers are standing in a crowded train.|Every seat on the train is empty.|Some passengers are boarding an airplane.|A conductor is checking tickets on a platform.', '擁擠的車廂裡乘客站著。|車上每個座位都是空的。|有些乘客正在登機。|車長正在月台上查票。', '車廂很擠、大家站著。座位全空剛好相反，airplane 和 platform 也不對。'],
  [900, 'v048', '海關人員檢查打開的行李箱', 'An officer is inspecting an open suitcase.|An officer is directing traffic.|A suitcase is being wrapped in plastic.|A traveler is closing a suitcase.', '官員正在檢查打開的行李箱。|官員正在指揮交通。|一個行李箱正被包上塑膠膜。|旅客正在關上行李箱。', '行李箱是「打開」被檢查。closing 是相反動作，常見陷阱。'],
  [900, 'v064', '男子和女子各舉著一件毛衣', 'They are each holding up a sweater.|They are folding some towels.|Some sweaters are being hung in a closet.|A woman is sewing a button.', '他們各舉著一件毛衣。|他們正在摺毛巾。|有些毛衣正被掛進衣櫃。|女子正在縫釦子。', '兩人都把毛衣舉起來看。摺毛巾、掛衣櫃、縫釦子都沒發生。'],
];

const LETTERS: Letter4[] = ['A', 'B', 'C', 'D'];
// 正解位置（打散，避免規律）
const SPOTS = 'CADBBDACDCABACBDBADCCDABDBCAAD';

export const PART1: Part1Question[] = ROWS.map(([level, image, scene, en, zh, explanation], i) => {
  const enArr = en.split('|');
  const zhArr = zh.split('|');
  const target = LETTERS.indexOf(SPOTS[i % SPOTS.length] as Letter4);
  const order = [1, 2, 3];
  order.splice(target, 0, 0);
  const options = {} as Record<Letter4, string>;
  const optionsZh = {} as Record<Letter4, string>;
  order.forEach((src, k) => {
    options[LETTERS[k]] = enArr[src];
    optionsZh[LETTERS[k]] = zhArr[src];
  });
  return {
    id: `p1-${String(i + 1).padStart(2, '0')}`,
    level,
    image,
    scene,
    options,
    optionsZh,
    answer: LETTERS[target],
    explanation,
  };
});
