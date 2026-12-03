# 多益 550 衝刺 📘🎧

專為「多益約 250 分 → 目標 550 分」打造的 60 天練習 App，並可一路升級到 **750 進階／900 金色**。
每天 1 小時、分成 3 個 20 分鐘任務，全部介面使用繁體中文（台灣用語），可同時打包成 **Android**、**iOS**，也能用瀏覽器（Web）預覽。

- 技術：Expo（React Native + TypeScript，SDK 58）
- 離線可用：所有單字與題目都內建，進度存在手機本機（AsyncStorage）
- 發音：使用手機內建英文語音（`expo-speech`，en-US），不需要網路、不需要額外音檔
- 每日複習提醒：`expo-notifications` 本機通知（手機版；網頁版會顯示說明，不會跳通知）
- 幾乎都是 Expo 官方模組，**Expo Go 可直接預覽**（唯一例外是「麥克風逐字糾正」要用的 `expo-speech-recognition`：Expo Go 裡沒有這個原生模組，App 會自動改顯示一行提示、不會當掉；其他功能照常使用。要在手機上用麥克風，請看下面「麥克風逐字糾正」）

---

## 功能一覽

| 分頁 | 內容 |
| --- | --- |
| **今日** | 等級切換 550 基礎／750 進階／900 金色（iOS 分段按鈕，會記住）；深色進度卡：第 N 天／60、進度條、連續天數／熟記單字／已做題數；今日待複習單字；1 小時計畫 3 個任務（圓形勾選）＋打卡；每日複習提醒（開關、08:00／12:30／20:00／21:30 快選、±15 分鐘微調）；右上角圓形搜尋鈕 |
| **單字** | 分段切換「單字 120／片語 30」＋一排篩選（全部／未熟記／到期複習／主題）；主動回憶：正面先聽、自己想中文，再翻面；背面用細線分段：記憶法、常見搭配、多益例句、生活例句（正常／慢速發音）；遺忘曲線複習：記住了 → 1→3→7→14 天後再出現。最上面有四個分頁：**單字卡**｜**多元快測**｜**7秒 PK**｜**貼文抽字**（說明見下方）；全部 140 個單字（550／750／900）都有日漫顏藝插畫，點插畫可放大 |
| **文法** | **20 堂小課、三段等級**：550 基礎 8 課、750 進階 6 課、900 金色 6 課；列表會跟著上面的等級切換（550 顯示 8 課、750 顯示 14 課、900 顯示 20 課，新解鎖的排最前面並標 750／900），進度也跟著算（已學會 X / 8、X / 14、X / 20）。每課都是 **5 步、一格一格點著學**，每一步一個畫面、不用捲動、字很少：① **一眼看懂**（上方一張日漫插畫，點了可放大；最多 2 行大字對照，英文說明預設收起）② **看例子**（2 個超短片語，每個英文字下面都有中文，可點播放）③ **生活中這樣說**（1 句日常句＋正常／0.75x 慢速＋錯句 vs 對句）④ **熱身二選一**（點了馬上對錯）⑤ **最後一題**（多益風格＋中文翻譯）→ 標成「已學會」，可直接按「下一課」。上課時底部分頁列會收起來，左上角 ✕ 隨時回列表。快查可搜尋全部 20 課。**文法刷題營（v1.1.0）**：每課 15 題、共 300 題（v1.2.0 起），混合三種題型——四選一、找錯字（點出唯一錯的那段，馬上看到改法）、組句子（看中文點詞塊排成英文，可拿回、可「重排」）；連擊計數、進度條，答錯的題會排到最後「錯題重考」直到答對；列表每課右邊有「刷題 X/15」，滿分變星星；上完第 5 步可按「馬上連刷這課 15 題」 |
| **練習（四技）** | 上方分段切換 聽力／口說／閱讀／寫作。聽力分成 **Part 2 單句問答**與 **Part 3/4 情境短對話**（12 組、30 題；A／B 兩人用不同音高播放，可停止、可切 0.75x／1.0x，作答後可展開逐字稿與中文）；口說有兩種模式：**換字練語感**（12 個高頻句型框，點不同的字，整句和中文意思一起換，並記錄今天練了幾句）與 **情境跟讀**（16 個情境、斷句節奏、簡單版＋可展開的進階版）；兩種模式都有**麥克風逐字糾正**；閱讀分成 **Part 5 單句**（207 題，可選順序刷題／無限隨機刷／只刷未答對）、**Part 6 短文**（10 篇 × 4 格，點文章裡的 [1]–[4] 作答，答案直接填回文章並自動跳下一格）、**Part 7 閱讀**、**限時模考**（10 分鐘 20 題或 20 分鐘 40 題，倒數計時、題號跳轉、時間到自動交卷；成績單有預估分數區間、答對率、每題平均秒數、各題型強弱與「一鍵收錄所有錯題」）；寫作 16 題（550 積木拼句、750／900 實戰短寫＋關鍵字檢查＋範文）。**Part 5 每題白話解析**：解題線索 → 一句話看懂 → 其他選項為什麼不行（一行）→「看英文解說 (English)」（預設收起，2–3 句簡單英文） |
| **錯題** | 最上方「弱點特訓」卡片列出最常錯的文法課（例如「第 4 課 3 題」），按「針對弱點開刷」直接進文法刷題；答錯的題目自動收進來，依 文法／單字／Part 2／3/4／5／6／7 分類；可看解析、重聽 Part 2、做「錯題重測」，答對就自動畢業；「單字」分類收的是多元快測／7 秒 PK 答錯的字（同時排進今天的到期複習），重測一樣是答對就畢業 |
| **快查解答** | 右上角圓形搜尋鈕：一次搜尋單字、片語、文法課、Part 5／Part 2 解析和 23 則新手常見問答（答案也都改成白話） |

### 單字分頁的四種玩法

- **單字卡**：原本的主動回憶＋遺忘曲線。全部 140 個單字（550／750／900）卡片正面都有 16:9 日漫顏藝插畫，圖裡沒有任何文字。插畫在 `assets/vocab/<id>.jpg`（640×360、每張約 40–50 KB），對照表在 `src/data/vocabImages.ts`；想換插畫，用同尺寸的 JPG 覆蓋同名檔案就好。20 堂文法課也各有一張同風格插畫：列表每課左邊是圓角縮圖，進課第 1 步上方是插畫橫幅（點一下放大），檔案在 `assets/grammar/<id>.jpg`，對照表在 `src/data/grammarImages.ts`。
- **多元快測**：四種題型（英翻中、中翻英、聽力選義、字母塊拼字），每輪 10 題。出題範圍可選 550／750／900（先出那個等級的字，不夠再用低一級的字補），或選任何一本「我的單字本」。拼字不用叫出鍵盤：點字母塊依序填入、點已填的格子拿回來，還有「重拼」「提示一字」。答錯的字自動進錯題本＋今天的到期複習。
- **7秒 PK**：選電腦對手（550 陪練員／750 挑戰者／900 魔王），10 題、每題 7 秒，越快答對分數越高（40 + 剩餘秒數比例 × 60，最高 +100）。電腦對手的作答速度與答對率：550 約 3.0–5.8 秒、65%；750 約 2.2–4.5 秒、80%；900 約 1.4–3.3 秒、92%。結束後顯示勝負、比分、最高連對和沒答對的字（可點喇叭聽，也已收進錯題本）。切到別的分頁會自動中止對戰並清掉計時器。
- **貼文抽字**：貼任何英文（或按「多益公告範例」「國際貨運 Email」一鍵帶入），完全離線比對內建 140 個單字＋36 個片語，會認得常見變化（-s／-es／-ies、-ed／-d／-ied、-ing、cancelled→cancel、shipping→ship、sent→send、paid→pay），另外列出題庫外 6 個字母以上的「文章延伸字」。「看文章」把多益字畫上藍色底線，點一下看中文、記憶法、例句和發音；「看單字」列出全部字，可「存成我的單字本」（存在手機裡，可隨時打開或刪除）或「直接考這批單字」。程式在 `src/utils/articleExtractor.ts`（純函式，有單元測試）。

### 麥克風逐字糾正（免費）

「換字練語感」和「情境跟讀」都有 **唸給我聽** 按鈕：唸一句英文，系統把你唸的和目標句一個字一個字比對（大小寫、標點、縮寫 I'm ↔ I am、don't ↔ do not、I'd ↔ I would、it's ↔ it is、can't ↔ cannot 都會先統一）。每個字會變成一顆小膠囊：**綠色**＝唸對，**紅色**＝漏掉或唸錯，**點紅色的字就會用 0.75x 慢速只唸那一個字**；另外會顯示「唸對 5 / 6 個字」、「系統聽到：…」和一行小提示。

- **網頁版（Chrome）**：使用瀏覽器內建的 Web Speech API（`SpeechRecognition` / `webkitSpeechRecognition`，`lang = en-US`），完全免費，第一次會跳出麥克風權限。
- **iOS／Android 打包版**：使用 `expo-speech-recognition`（已加進 `package.json`，權限文字在 `app.json` 的 plugin 設定，都是繁體中文）。這個是原生模組，所以要用 EAS 打包版或 development build（`eas build -p ios --profile development`／`-p android`）。
- **Expo Go**：沒有這個原生模組。App 會用 `try/catch` 安全載入，**不會當掉**，只會在按鈕位置顯示一行「麥克風辨識需用打包版 App 或 Chrome 網頁版，Expo Go 可先聽音跟讀」。
- 程式位置：`src/utils/speechDiff.ts`（逐字比對，純函式、有單元測試，跑 `npm run check-data` 會一起檢查）、`src/utils/speechRecognition.ts`（跨平台辨識介面）、`src/components/SpeechCheckPanel.tsx`（畫面）。想換成別的辨識服務，只要改 `speechRecognition.ts` 的 `getRecognizer()` 就好。

### 介面設計

- 不用系統 emoji，圖示全部用 Ionicons（淡色圓形底）
- 淺灰底 `#F5F6F8`＋白色卡片（1px 細框、很淡的陰影），內容用細分隔線分段，不再有一層層彩色框
- 只有一個強調色（藍 `#2563EB`）；綠色只代表「答對」、紅色只代表「答錯」；深色只用在今日進度卡和主要按鈕

### 三段等級怎麼運作？

- **550 基礎**（預設）：只顯示打底內容，畫面最單純。
- **750 進階**：再加上商務字彙、片語、間接回答的 Part 2、連接詞題、較長文章、750 口說與短寫。
- **900 金色**：再加上高階字彙（consolidate、discrepancy…）、假設語氣題、商務書信、議價／簡報口說。
- 切換等級**不會**刪掉任何紀錄；高等級會「累加」低等級內容，新解鎖的題目排在最前面。各等級的刷題進度分開記。

---

## 1. 最快上手：用 Expo Go 在手機預覽

1. 電腦先安裝 [Node.js](https://nodejs.org/)（建議 LTS 版本，Node 20 以上）。
2. 手機到 App Store／Google Play 安裝 **Expo Go**（請更新到最新版，才支援這個專案的 SDK 58）。
3. 在專案資料夾打開終端機（Windows 可用 PowerShell），執行：

   ```bash
   npm install
   npx expo start
   ```

4. 終端機會出現一個 QR code：
   - **iPhone**：用內建「相機」掃描 QR code，點跳出的連結開啟 Expo Go。
   - **Android**：打開 Expo Go，點「Scan QR code」掃描。
5. 手機和電腦要連同一個 Wi-Fi。如果連不上，改用 `npx expo start --tunnel`。

### 用瀏覽器預覽（Web）

```bash
npx expo start --web
```

會自動開啟瀏覽器。建議用 Chrome 開發者工具切成手機尺寸（例如 iPhone 390×844）。
網頁版可以完整操作，但「每日複習提醒」只在手機 App 有效；發音使用瀏覽器內建語音。

### 發音（語音）小提醒

- **iPhone**：請把側邊的「靜音開關」切到有聲音的位置（不要看到橘色），也要把媒體音量開大，否則聽不到。
- **Android**：需要安裝 **Google 文字轉語音（Text-to-speech）** 並下載「英文（美國）」語音；到「設定 → 系統 → 語言與輸入 → 文字轉語音」可以檢查。

---

## 2. 打包 Android APK（可直接安裝在手機）

使用 Expo 的雲端打包服務 **EAS Build**，不用在自己電腦安裝 Android Studio。

```bash
# 只需做一次
npm install -g eas-cli
eas login            # 沒有帳號請先到 https://expo.dev 免費註冊
eas init             # 把這個專案連到你的 Expo 帳號（會自動寫入 projectId）

# 打包可安裝的 APK
eas build -p android --profile preview
```

- 打包約需 10–20 分鐘，完成後終端機會給你一個下載連結（也可在 expo.dev 的專案頁找到）。
- 用手機瀏覽器打開連結下載 `.apk`，安裝時如果提醒「未知來源」，依指示允許即可。
- `eas.json` 的 `preview` 設定就是專門輸出 **APK**（直接安裝用）；要上架 Google Play 則用 `production`（輸出 AAB）。

---

## 3. 打包 iOS App

```bash
eas build -p ios --profile production
```

- ✅ **EAS 是在雲端打包，所以 Windows 使用者不需要 Mac 也能打包 iOS。**
- ⚠️ 要產生可以裝到真實 iPhone 的檔案，**必須有付費的 Apple Developer 帳號**（每年 US$99）。第一次執行時，EAS 會引導你登入 Apple 帳號，並自動幫你建立憑證和描述檔。
- 打包完成後，可以用 `eas submit -p ios` 上傳到 App Store Connect／TestFlight，再用 TestFlight 安裝到自己的 iPhone。
- 只想先在 iPhone 上試用、不想付費？直接用上面的 **Expo Go** 就可以完整使用所有功能。
- 想在 iOS 模擬器試跑（需 Mac）：`eas build -p ios --profile development`。

---

## 4. 如何擴充單字與題庫

所有內容都在 `src/data/`，是純 TypeScript 陣列，**複製一筆、改內容、存檔**就會自動出現在 App 裡（Expo 會即時重新載入）。

| 檔案 | 內容 | 新增時注意 |
| --- | --- | --- |
| `vocab.ts` | 單字卡 | `id` 不可重複（例如 `v121`）；`category` 必須是 `office / meeting / logistics / service / hr / travel` 其中之一；需要新主題就在 `CATEGORIES` 加一筆並擴充 `CategoryKey` |
| `part2.ts` | Part 2 聽力問答 | 3 個選項 `A/B/C`，`answer` 填 `'A'`、`'B'` 或 `'C'`；`optionsZh` 是選項中文翻譯 |
| `part5.ts` | Part 5 文法與單字 | 題幹的空格請用 `____`；`topic` 可填 `vocab / pos / tense / prep / conj / cond`；`answer` 填 `'A'`–`'D'` |
| `part7.ts` | Part 7 短篇閱讀 | 一篇文章配 2–3 題；`text` 用 `\n` 換行；`zh` 是全文翻譯；每題要有 `explanation` 和 `tip` |
| `phrases.ts` | 必背片語 | `memoryTip` 記憶規律＋多益例句＋生活例句（都要有中文） |
| `grammar.ts` | 文法白話課 20 課（每課要有 `level`；`steps` 是 5 步驟內容：`core`／`mapping`／`daily`／`warmup`／`final`，用 `**字**` 標藍色重點） | `plain` 是 3 秒大白話（可用 `**粗體**`）；`visualPairs` 是中英對照積木，`key: true` 的那塊會標藍；`compare` 是錯句／對句；`summaryEn` 是收起來的英文版；`quickCheck.answer` 是選項的索引（0 開始） |
| `qa.ts` | 快查常見問答 | `keywords` 是搜尋關鍵字；`lessonId` 可連到文法課 |
| `speaking.ts` | 口說情境 | `simple`（550）和 `natural`（900）都要有 `en / zh / rhythm`；`rhythm` 用 ` / ` 斷句，而且字要跟 `en` 一模一樣 |
| `vocabImages.ts` | 單字插畫對照表（140 張） | 一行一張：`v001: require('../../assets/vocab/v001.jpg')`；`check-data` 會檢查 140 個單字都有對應、檔案存在、是 JPEG、不是空檔 |
| `grammarImages.ts` | 文法插畫對照表（20 張） | 一行一張：`g1: require('../../assets/grammar/g1.jpg')`；`check-data` 同樣逐張檢查 |
| `samplePassages.ts` | 貼文抽字的一鍵範例 | `label` 是按鈕文字；`check-data` 會確認每篇至少對到 15 個多益字 |
| `patterns.ts` | 換字練語感句型框 | `template` 裡用一個 `{}` 當換字位置，`zhTemplate` 也要有一個 `{}`；每個句型 4 個換字選項（`en` ＋ `zh`）；550／750／900 各 6／3／3 個；`check-data` 會檢查 |
| `writing.ts` | 寫作 | `mode: 'tiles'`（550 積木，`answer` 會用空白切成積木）或 `mode: 'write'`（750／900，`keywords` 必須出現在兩篇範文裡） |

**每一筆都有 `level`：`550`、`750` 或 `900`。** 550 基礎題數有固定檢查（單字 120、片語 30、Part 2 25、Part 5 30、Part 7 6 篇 15 題）；進階內容可以自由加。Part 5 另外要有 `grammarRule`（解題線索，白話）、`explanation`（一句話看懂，可用 `**粗體**`）、`whyNot`（其他選項為什麼不行，一行）、`explanationEn`（2–3 句簡單英文）。`npm run check-data` 會擋下「主詞、受詞、過去分詞、子句…」這類術語，也會檢查字數上限（例如 5 步驟的小提示 ≤ 15 字、對錯回饋 ≤ 20 字、Part 5「一句話看懂」≤ 30 字），避免文字牆又跑回來。

改完後執行下面兩個指令檢查有沒有打錯：

```bash
npm run check-data   # 檢查題數、ID 是否重複、答案格式、必填欄位、等級標籤
npm run typecheck    # TypeScript 型別檢查
```

> 小提醒：App 會用題目 `id` 記錄錯題。已經上線／使用中的題目請不要改 `id`，否則舊的錯題紀錄會對不上。

---

## 5. 專案結構

```text
App.tsx                 # 進入點：自訂底部分頁列（5 個分頁）＋快查視窗
app.json / eas.json     # Expo 與 EAS Build 設定
assets/                 # App 圖示、啟動畫面（PNG）
assets/vocab/           # 140 張日漫顏藝單字插畫（v001.jpg–v140.jpg）
assets/grammar/         # 20 張日漫顏藝文法插畫（g1.jpg–g20.jpg）
scripts/check-data.mjs  # 題庫檢查腳本
src/
  data/                 # 內容：vocab / phrases / part2 / part5 / part7 / grammar / qa / speaking / writing / levels
  screens/              # 五個分頁畫面（今日／單字／文法／練習／錯題）
  components/           # 共用元件（題目卡、口說、寫作、快查、單字快測 VocabQuiz、7 秒 PK VocabPK、貼文抽字 ArticleExtract…）
  utils/                # 純函式：articleExtractor（抽字）、vocabQuiz（出題／PK 計分）、speechDiff（逐字比對）、speechRecognition
  vocabBank.ts          # 單字＋片語索引（抽字、快測、PK、錯題本共用）
  store.tsx             # 全域狀態 + AsyncStorage 存檔（等級、打卡、熟記＋遺忘曲線、錯題、口說／寫作、提醒、進度）
  search.ts             # 快查搜尋
  notifications.ts      # 每日複習提醒（expo-notifications）
  audio.ts              # expo-speech 發音（慢速／正常、依序朗讀）
  theme.ts              # 顏色與字型
```

---

## 6. 常見問題

- **想重新開始？** 在「今日任務」最下方按「重設全部進度」。
- **想改 App 名稱／圖示？** 名稱改 `app.json` 的 `name`，圖示換掉 `assets/` 裡的 PNG（`icon.png` 1024×1024）。
- **想改 App 的識別碼？** 改 `app.json` 裡 `ios.bundleIdentifier` 和 `android.package`（目前是 `com.kai.toeic550`）；要上架商店前建議換成你自己的。
- **沒收到每日提醒？** 第一次開啟提醒時要按「允許通知」；如果按了不允許，請到手機「設定 → 通知 → 多益550衝刺」打開。若在 Expo Go 測試不穩定，改用 EAS 打包的 APK／TestFlight 版本最準確。
- **想換回基礎題？** 在「今日」最上面點「🌱 550 基礎」即可，紀錄都會保留。
- **套件版本不一致的警告？** 執行 `npx expo install --fix`，Expo 會自動調整成相容版本。

加油，Kai！每天 1 小時，60 天後見 550 分 🎯

## 線上版（PWA）與 Android 安裝檔

- 目前版本：**v1.2.0**（Android versionCode 3，套件名稱 `com.kai.toeic550` 不變，可直接覆蓋安裝 v1.0.0／v1.1.0）。

### v1.2.0：題庫大擴充＋自動更新

| 題型 | 數量 |
|---|---|
| Part 1 照片描述 | 30 題（看圖、聽 (A)–(D)，0.75x／1.0x，作答前不顯示選項） |
| Part 2 應答 | 80 題 |
| Part 3/4 對話與獨白 | 30 組／90 題（含廣播、留言、導覽等獨白；推論、NOT、說話者意圖題） |
| Part 5 單句填空 | 411 題（順序／無限隨機／只刷未答對） |
| Part 6 短文填空 | 20 篇／80 格（新 10 篇各有一格「整句插入」） |
| Part 7 閱讀 | 20 組／62 題（簡訊串、表格／發票、雙篇「文章一／文章二」、NOT／推論／同義字題） |
| 文法刷題營 | 300 題（20 課 × 15） |

**自動更新**（`src/utils/updater.ts` 純邏輯＋`src/contentSync.ts` 執行期）：
- **題庫熱更新**：App 啟動時與按「今日 → 檢查更新」時，下載 `https://tsaokai1130.github.io/toeic-550-app/content-pack.json`（4–5 秒逾時）。`packVersion` 比手機裡存的（AsyncStorage `toeic_remote_pack_v1`）新，就把 `part1/part2/part5/part6/part7/dialogues/grammarDrills` 依 id 去重併進題庫，不用重裝 App。要加新題：改 `public/content-pack.json`、把 `packVersion` 往上加，推到 `main` 即可。
- **APK 新版提示**：讀 GitHub `releases/latest`，`tag_name` 比 App 版本新就在「今日」最上面顯示藍色橫幅「發現新版本 vX.Y.Z · 點此下載更新」，點了直接下載 APK（網頁版改顯示「重新整理網頁即可更新」）。
- `vocab` 欄位目前只併進單字清單，不會進快測／PK 的題庫索引。


- **網頁版／PWA**：推到 `main` 會自動跑 `.github/workflows/deploy-pages.yml`，用 `EXPO_BASE_URL=/toeic-550-app` 匯出網頁版，再由 `scripts/pwa-postexport.mjs` 加上 `manifest.json`、192／512 圖示與主畫面安裝標籤，部署到 GitHub Pages。手機 Chrome 開網址 → 選單「加到主畫面」即可全螢幕使用。
  - `app.config.js` 只有在 `EXPO_BASE_URL` 有值時才設定 `experiments.baseUrl`，所以平常的 `expo start`、Android／iOS 建置都不受影響。
- **Android APK**：`.github/workflows/build-android-apk.yml` 會 `expo prebuild` → `./gradlew assembleRelease`（JS bundle 與 160 張插畫都打包在 APK 裡，不需要電腦或網路）→ `zipalign`＋`apksigner` 簽章，產物在 Actions 的 `toeic-550-app-apk`。
  - 簽章金鑰放在 repo secrets：`ANDROID_KEYSTORE_BASE64`（PKCS12 的 base64）與 `ANDROID_KEYSTORE_PASSWORD`。沒設定時會臨時產生一把金鑰（之後更新得先解除安裝舊版）。
