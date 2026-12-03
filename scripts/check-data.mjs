// 檢查題庫：數量、ID 重複、答案格式、必填欄位、等級標籤。用法：npm run check-data
import { VOCAB, CATEGORIES } from '../src/data/vocab.ts';
import { PHRASES } from '../src/data/phrases.ts';
import { PART2 } from '../src/data/part2.ts';
import { PART5 as PART5_BASE, PART5_TOPIC_LABEL } from '../src/data/part5.ts';
import { PART5_EXTRA } from '../src/data/readingExtra.ts';
import { PART5_EXTRA2 } from '../src/data/readingExtra2.ts';
import { GRAMMAR_DRILLS, drillSentence, shuffledTiles } from '../src/data/grammarDrills.ts';
import { PART6 } from '../src/data/part6.ts';
import { DIALOGUES } from '../src/data/listeningDialogues.ts';
import { PART7 } from '../src/data/part7.ts';
import { PART1 } from '../src/data/listeningPart1.ts';
import { isInsertBlank } from '../src/data/part6.ts';
import { compareSemver, isNewer, parseSemver, mergeById, mergeContentPack, isContentPack, parseRelease, totalAdded, APK_FALLBACK_URL, fetchJson } from '../src/utils/updater.ts';
import { GRAMMAR } from '../src/data/grammar.ts';
import { PATTERNS, fillEn, fillZh } from '../src/data/patterns.ts';
import { diffSpeech, normalizeWords, speechTip } from '../src/utils/speechDiff.ts';
import { QA_BANK } from '../src/data/qa.ts';
import { SAMPLE_PASSAGES } from '../src/data/samplePassages.ts';
import { buildBank, extractArticle, lemmaCandidates } from '../src/utils/articleExtractor.ts';
import { makeChoices, makeTiles, pickRound, pkPoints, aiTurn, AI_PROFILES, canSpell } from '../src/utils/vocabQuiz.ts';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { SPEAKING } from '../src/data/speaking.ts';
import { WRITING } from '../src/data/writing.ts';

// 與 src/data/reading.ts 的 PART5_ALL 相同
const PART5 = [...PART5_BASE, ...PART5_EXTRA, ...PART5_EXTRA2];
const errors = [];
const err = (m) => errors.push(m);
const dups = (ids, label) => {
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) err(`${label} 重複 id：${id}`);
    seen.add(id);
  }
};
const nonEmpty = (v) => typeof v === 'string' && v.trim().length > 0;
const LEVELS = [550, 750, 900];
const checkLevel = (id, lv) => {
  if (!LEVELS.includes(lv)) err(`${id} level 必須是 550 / 750 / 900（目前：${lv}）`);
};
const expect = (label, actual, want) => {
  if (actual !== want) err(`${label} 數量應為 ${want}，目前 ${actual}`);
};
const atLeast = (label, actual, min) => {
  if (actual < min) err(`${label} 至少要 ${min}，目前 ${actual}`);
};
const byLevel = (arr) => arr.reduce((m, x) => ((m[x.level] = (m[x.level] ?? 0) + 1), m), {});
const lv550 = (arr) => arr.filter((x) => x.level === 550);

// ---------- 單字 ----------
const catKeys = new Set(CATEGORIES.map((c) => c.key));
dups(VOCAB.map((w) => w.id), 'vocab');
dups(VOCAB.map((w) => w.word.toLowerCase()), 'vocab 單字');
for (const w of VOCAB) {
  checkLevel(w.id, w.level);
  for (const f of ['id', 'word', 'pos', 'zh', 'example', 'exampleZh', 'dailyExample', 'dailyExampleZh', 'memoryHook', 'category', 'tip']) {
    if (!nonEmpty(w[f])) err(`vocab ${w.id} 缺少欄位 ${f}`);
  }
  if (!catKeys.has(w.category)) err(`vocab ${w.id} 分類不存在：${w.category}`);
  if (!Array.isArray(w.phrases) || w.phrases.length < 1 || w.phrases.length > 2) err(`vocab ${w.id} phrases 應為 1–2 個`);
  else for (const p of w.phrases) if (!nonEmpty(p.en) || !nonEmpty(p.zh)) err(`vocab ${w.id} 片語缺少 en/zh`);
}
expect('550 基礎單字', lv550(VOCAB).length, 120);
for (const c of CATEGORIES) expect(`550 單字分類 ${c.key}`, lv550(VOCAB).filter((w) => w.category === c.key).length, 20);
atLeast('750 單字', VOCAB.filter((w) => w.level === 750).length, 5);
atLeast('900 單字', VOCAB.filter((w) => w.level === 900).length, 5);

// ---------- 片語 ----------
dups(PHRASES.map((p) => p.id), 'phrases');
dups(PHRASES.map((p) => p.phrase.toLowerCase()), 'phrases 片語');
for (const p of PHRASES) {
  checkLevel(p.id, p.level);
  for (const f of ['phrase', 'zh', 'memoryTip', 'toeicExample', 'toeicExampleZh', 'dailyExample', 'dailyExampleZh']) {
    if (!nonEmpty(p[f])) err(`phrase ${p.id} 缺少欄位 ${f}`);
  }
}
expect('550 必背片語', lv550(PHRASES).length, 30);

// ---------- 題目 ----------
const checkQ = (id, options, answer, letters, extra) => {
  if (!letters.includes(answer)) err(`${id} answer 格式錯誤：${answer}`);
  for (const L of letters) if (!nonEmpty(options?.[L])) err(`${id} 缺少選項 ${L}`);
  if (new Set(letters.map((L) => options?.[L])).size !== letters.length) err(`${id} 選項文字重複`);
  for (const f of extra) if (!nonEmpty(f[1])) err(`${id} 缺少欄位 ${f[0]}`);
};
dups(PART2.map((q) => q.id), 'part2');
for (const q of PART2) {
  checkLevel(q.id, q.level);
  checkQ(q.id, q.options, q.answer, ['A', 'B', 'C'], [['question', q.question], ['questionZh', q.questionZh], ['explanation', q.explanation], ['type', q.type]]);
  for (const L of ['A', 'B', 'C']) if (!nonEmpty(q.optionsZh?.[L])) err(`${q.id} 缺少 optionsZh.${L}`);
}
atLeast('550 Part 2', lv550(PART2).length, 25);
atLeast('Part 2 總題數', PART2.length, 80);
dups(PART2.map((q) => q.question.toLowerCase()), 'part2 題目');

const lessonIds = new Set(GRAMMAR.map((g) => g.id));
const JARGON = ['主詞', '受詞', '補語', '過去分詞', '現在分詞', '及物', '子句', '先行詞', '分詞構句', '假設語氣'];
const jargonIn = (id, field, text) => {
  for (const j of JARGON) if (text.includes(j)) err(`${id} ${field} 出現術語「${j}」，請改成白話`);
};
dups(PART5.map((q) => q.id), 'part5');
for (const q of PART5) {
  checkLevel(q.id, q.level);
  checkQ(q.id, q.options, q.answer, ['A', 'B', 'C', 'D'], [
    ['stem', q.stem], ['stemZh', q.stemZh], ['explanation', q.explanation], ['explanationEn', q.explanationEn], ['grammarRule', q.grammarRule],
  ]);
  if (!q.stem.includes('____')) err(`${q.id} 題幹沒有空格 ____`);
  if (!(q.topic in PART5_TOPIC_LABEL)) err(`${q.id} topic 錯誤：${q.topic}`);
  if (q.lessonId && !lessonIds.has(q.lessonId)) err(`${q.id} lessonId 不存在：${q.lessonId}`);
  if (!nonEmpty(q.whyNot)) err(`${q.id} 缺少 whyNot`);
  if (q.explanationEn.split(/[.!?](\s|$)/).filter((x) => x && x.trim()).length > 4) err(`${q.id} explanationEn 太長，請保持 2–3 句`);
  jargonIn(q.id, 'explanation', q.explanation);
}
for (const q of PART2) jargonIn(q.id, 'explanation', q.explanation);
atLeast('550 Part 5', lv550(PART5).length, 30);
atLeast('Part 5 總題數', PART5.length, 400);
dups(PART5.map((q) => q.stem.toLowerCase()), 'part5 題幹');

dups(PART7.map((p) => p.id), 'part7 passage');
const p7q = PART7.flatMap((p) => p.questions);
dups(p7q.map((q) => q.id), 'part7 question');
for (const p of PART7) {
  checkLevel(p.id, p.level);
  for (const f of ['kind', 'title', 'text', 'zh']) if (!nonEmpty(p[f])) err(`${p.id} 缺少 ${f}`);
  if (p.format === 'double') {
    if (p.questions.length !== 5) err(`${p.id} 雙篇要 5 題`);
    if (!p.docs || p.docs.length !== 2 || p.docs[0].label !== '文章一' || p.docs[1].label !== '文章二') err(`${p.id} 雙篇要有「文章一」「文章二」`);
  } else if (p.questions.length < 2 || p.questions.length > 4) err(`${p.id} 題數應為 2–4 題`);
  if (p.format === 'chain') {
    const msgs = (p.docs ?? []).flatMap((d) => d.messages ?? []);
    if (msgs.length < 4) err(`${p.id} 簡訊串至少 4 則`);
    for (const m of msgs) if (!/^\d{1,2}:\d{2} [AP]M$/.test(m.time) || !nonEmpty(m.who) || !nonEmpty(m.text)) err(`${p.id} 簡訊要有時間＋發送者＋內容`);
  }
  if (p.format === 'table') {
    const t = (p.docs ?? []).find((d) => d.table)?.table;
    if (!t) err(`${p.id} 表格題缺少表格`);
    else {
      if (t.head.length < 2 || t.head.length > 4) err(`${p.id} 表格欄數要 2–4（窄螢幕）`);
      for (const r of t.rows) if (r.length !== t.head.length) err(`${p.id} 表格列欄數不一致`);
    }
  }
  for (const q of p.questions) jargonIn(q.id, 'explanation', q.explanation);
  for (const q of p.questions) checkQ(q.id, q.options, q.answer, ['A', 'B', 'C', 'D'], [['question', q.question], ['questionZh', q.questionZh], ['explanation', q.explanation], ['tip', q.tip]]);
}
atLeast('550 Part 7 篇數', lv550(PART7).length, 6);
expect('550 Part 7 題數前 6 篇', lv550(PART7).slice(0, 6).flatMap((p) => p.questions).length, 15);
atLeast('Part 7 篇數', PART7.length, 20);
atLeast('Part 7 題數', p7q.length, 60);
atLeast('Part 7 雙篇', PART7.filter((p) => p.format === 'double').length, 3);
atLeast('Part 7 簡訊串', PART7.filter((p) => p.format === 'chain').length, 3);
atLeast('Part 7 表格／帳單', PART7.filter((p) => p.format === 'table').length, 3);
atLeast('Part 7 NOT 題', p7q.filter((q) => /\bNOT\b/.test(q.question)).length, 2);
atLeast('Part 7 推論題', p7q.filter((q) => /suggested|implied|most likely|inferred|concluded/i.test(q.question)).length, 4);
atLeast('Part 7 同義字題', p7q.filter((q) => /closest in meaning/i.test(q.question)).length, 2);

// ---------- Part 1 照片描述 ----------
dups(PART1.map((q) => q.id), 'part1');
atLeast('Part 1 題數', PART1.length, 30);
{
  const vimg = readFileSync(new URL('../src/data/vocabImages.ts', import.meta.url), 'utf8');
  const seenSent = new Set();
  for (const q of PART1) {
    checkLevel(q.id, q.level);
    checkQ(q.id, q.options, q.answer, ['A', 'B', 'C', 'D'], [['scene', q.scene], ['explanation', q.explanation]]);
    for (const L of ['A', 'B', 'C', 'D']) {
      if (!nonEmpty(q.optionsZh?.[L])) err(`${q.id} 缺少 optionsZh.${L}`);
      const t = q.options[L].toLowerCase();
      if (seenSent.has(t)) err(`${q.id} 句子和別題重複：${q.options[L]}`);
      seenSent.add(t);
    }
    if (!new RegExp(`^\\s*${q.image}: require`, 'm').test(vimg)) err(`${q.id} 圖片 ${q.image} 不存在`);
    jargonIn(q.id, 'explanation', q.explanation);
  }
  dups(PART1.map((q) => q.image), 'part1 圖片');
}

// ---------- 文法 ----------
dups(GRAMMAR.map((g) => g.id), 'grammar');
expect('文法課總數', GRAMMAR.length, 20);
expect('550 文法課', GRAMMAR.filter((g) => g.level === 550).length, 8);
expect('750 文法課', GRAMMAR.filter((g) => g.level === 750).length, 6);
expect('900 文法課', GRAMMAR.filter((g) => g.level === 900).length, 6);
GRAMMAR.forEach((g, i) => { if (g.id !== `g${i + 1}`) err(`文法課順序錯誤：第 ${i + 1} 課應為 g${i + 1}，實際 ${g.id}`); });
for (const g of GRAMMAR) checkLevel(g.id, g.level);
for (const g of GRAMMAR) {
  for (const f of ['titleZh', 'titleEn', 'textbookName', 'hook', 'plain', 'summaryEn']) if (!nonEmpty(g[f])) err(`${g.id} 缺少 ${f}`);
  jargonIn(g.id, 'plain', g.plain);
  jargonIn(g.id, 'hook', g.hook);
  jargonIn(g.id, 'titleZh', g.titleZh);
  if (!Array.isArray(g.tips) || g.tips.length < 2) err(`${g.id} tips 至少 2 條`);
  if (!Array.isArray(g.visualPairs) || g.visualPairs.length < 2) err(`${g.id} visualPairs 至少 2 組`);
  for (const v of g.visualPairs ?? []) {
    if (!nonEmpty(v.caption) || !Array.isArray(v.parts) || v.parts.length < 2) err(`${g.id} visualPair 格式錯誤`);
    for (const pt of v.parts ?? []) if (!nonEmpty(pt.en) || !nonEmpty(pt.zh)) err(`${g.id} visualPair 缺少 en/zh`);
  }
  if (g.examples.length < 2 || g.examples.length > 3) err(`${g.id} 例句應為 2–3 句`);
  if (!Array.isArray(g.dailyExamples) || g.dailyExamples.length < 2) err(`${g.id} dailyExamples 至少 2 句`);
  for (const f of ['wrong', 'right', 'whyZh']) if (!nonEmpty(g.compare?.[f])) err(`${g.id} compare 缺少 ${f}`);
  const qc = g.quickCheck;
  if (!qc || qc.answer < 0 || qc.answer >= qc.options.length) err(`${g.id} quickCheck 答案錯誤`);
  if (!nonEmpty(qc?.explanationZh) || !nonEmpty(qc?.explanationEn)) err(`${g.id} quickCheck 缺少中英解析`);
}

// ---------- 文法 5 步驟（一格一格點著學）：字要少、不能有術語 ----------
const plainLen = (t) => String(t ?? '').replace(/\*\*/g, '').length;
const maxLen = (id, field, text, n) => {
  if (!nonEmpty(text)) err(`${id} 缺少 ${field}`);
  else if (plainLen(text) > n) err(`${id} ${field} 太長（${plainLen(text)} 字，上限 ${n}）：${text}`);
};
for (const g of GRAMMAR) {
  const s = g.steps;
  const id = `${g.id} steps`;
  if (!s) { err(`${g.id} 缺少 steps（5 步驟）`); continue; }
  // Step 1 一眼看懂
  if (!Array.isArray(s.core?.rows) || s.core.rows.length < 1 || s.core.rows.length > 2) err(`${id} core.rows 要 1–2 行`);
  for (const r of s.core?.rows ?? []) {
    maxLen(id, 'core.en', r.en, 28);
    maxLen(id, 'core.zh', r.zh, 14);
    jargonIn(id, 'core.zh', r.zh);
  }
  maxLen(id, 'core.note', s.core?.note, 15);
  jargonIn(id, 'core.note', s.core?.note ?? '');
  maxLen(id, 'core.noteEn', s.core?.noteEn, 120);
  // Step 2 看例子
  if (!Array.isArray(s.mapping) || s.mapping.length !== 2) err(`${id} mapping 要剛好 2 個片語`);
  for (const ph of s.mapping ?? []) {
    if (ph.length < 2 || ph.length > 5) err(`${id} mapping 每個片語 2–5 塊`);
    if (!ph.some((w) => w.key)) err(`${id} mapping 每個片語要有一個重點字 key`);
    for (const w of ph) {
      maxLen(id, 'mapping.en', w.en, 14);
      maxLen(id, 'mapping.zh', w.zh, 6);
      jargonIn(id, 'mapping.zh', w.zh ?? '');
    }
  }
  // Step 3 生活中這樣說
  maxLen(id, 'daily.en', s.daily?.en, 40);
  maxLen(id, 'daily.zh', s.daily?.zh, 16);
  maxLen(id, 'daily.wrong', s.daily?.wrong, 32);
  maxLen(id, 'daily.right', s.daily?.right, 32);
  if (s.daily && s.daily.wrong === s.daily.right) err(`${id} daily 錯句和對句一樣`);
  // Step 4 熱身二選一
  const w = s.warmup;
  maxLen(id, 'warmup.zh', w?.zh, 12);
  if (!Array.isArray(w?.options) || w.options.length !== 2 || w.options[0] === w.options[1]) err(`${id} warmup 要 2 個不同選項`);
  if (w && w.answer !== 0 && w.answer !== 1) err(`${id} warmup.answer 要是 0 或 1`);
  maxLen(id, 'warmup.right', w?.right, 20);
  maxLen(id, 'warmup.wrong', w?.wrong, 20);
  jargonIn(id, 'warmup', `${w?.zh}${w?.right}${w?.wrong}`);
  // Step 5 實戰一題
  const f = s.final;
  if (!f?.stem?.includes('____')) err(`${id} final.stem 沒有空格 ____`);
  maxLen(id, 'final.stem', f?.stem, 48);
  maxLen(id, 'final.zh', f?.zh, 18);
  if (!Array.isArray(f?.options) || f.options.length < 2 || f.options.length > 3 || new Set(f.options).size !== f.options.length) err(`${id} final 要 2–3 個不同選項`);
  if (!f || f.answer < 0 || f.answer >= (f.options?.length ?? 0)) err(`${id} final.answer 超出範圍`);
  maxLen(id, 'final.right', f?.right, 20);
  maxLen(id, 'final.wrong', f?.wrong, 20);
  jargonIn(id, 'final', `${f?.zh}${f?.right}${f?.wrong}`);
}

// Part 5「一句話看懂」要 2 秒看完
for (const q of PART5) {
  maxLen(q.id, 'explanation（一句話看懂）', q.explanation, 30);
  maxLen(q.id, 'whyNot（其他選項）', q.whyNot, 40);
}

// ---------- 換字練語感（句型框） ----------
dups(PATTERNS.map((p) => p.id), 'patterns');
expect('句型框總數', PATTERNS.length, 12);
expect('550 句型框', PATTERNS.filter((p) => p.level === 550).length, 6);
expect('750 句型框', PATTERNS.filter((p) => p.level === 750).length, 3);
expect('900 句型框', PATTERNS.filter((p) => p.level === 900).length, 3);
for (const p of PATTERNS) {
  checkLevel(p.id, p.level);
  for (const f of ['title', 'template', 'zhTemplate', 'tip']) if (!nonEmpty(p[f])) err(`${p.id} 缺少 ${f}`);
  if ((p.template.match(/\{\}/g) ?? []).length !== 1) err(`${p.id} template 要剛好 1 個 {}`);
  if ((p.zhTemplate.match(/\{\}/g) ?? []).length !== 1) err(`${p.id} zhTemplate 要剛好 1 個 {}`);
  if (p.options.length !== 4) err(`${p.id} 要有 4 個換字選項`);
  if (new Set(p.options.map((o) => o.en)).size !== p.options.length) err(`${p.id} 換字選項重複`);
  for (const o of p.options) {
    if (!nonEmpty(o.en) || !nonEmpty(o.zh)) err(`${p.id} 選項缺 en/zh`);
    else if (o.en.length > 26 || o.zh.length > 8) err(`${p.id} 選項太長：${o.en} / ${o.zh}`);
  }
  if (p.tip.length > 28) err(`${p.id} tip 太長（${p.tip.length} 字，上限 28）`);
  jargonIn(p.id, 'tip/zh', `${p.tip}${p.zhTemplate}${p.title}`);
  for (let i = 0; i < p.options.length; i++) {
    const en = fillEn(p, i);
    if (en.includes('{}') || fillZh(p, i).includes('{}')) err(`${p.id} 換字後還有 {}`);
    if (en.length > 60) err(`${p.id} 換字後句子太長：${en}`);
  }
}

// ---------- speechDiff 單元測試（逐字比對） ----------
{
  const eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) err(`speechDiff：${name} → ${JSON.stringify(got)}，應為 ${JSON.stringify(want)}`); };
  const flags = (t, h) => diffSpeech(t, h).tokens.map((x) => (x.ok ? 1 : 0)).join('');
  eq('標準化縮寫', normalizeWords("I'm sure, don't worry. It's OK; I'd go; can't stop; we've won"), ['i', 'am', 'sure', 'do', 'not', 'worry', 'it', 'is', 'ok', 'i', 'would', 'go', 'cannot', 'stop', 'we', 'have', 'won']);
  eq('全對', flags('Could you send me the file?', 'could you send me the file'), '111111');
  eq('標點與大小寫', flags('Thank you for your help.', 'THANK YOU, for your help!'), '11111');
  eq('漏一個字', flags('Could you send me the file?', 'could you send the file'), '111011');
  eq('唸錯一個字', flags('Where can I park my car?', 'where can I pack my car'), '111011');
  eq('縮寫對展開', flags("I'm looking for the exit.", 'I am looking for the exit'), '11111');
  eq('展開對縮寫', flags('I am looking for the exit.', "I'm looking for the exit"), '111111');
  eq("I'd ↔ I would", flags("I'd like to order coffee.", 'I would like to order coffee'), '11111');
  eq("don't ↔ do not", flags("Please don't wait.", 'please do not wait'), '111');
  eq("can't ↔ can not", flags("I can't go.", 'I can not go'), '111');
  eq("it's ↔ it is", flags("It's ready.", 'it is ready'), '11');
  eq('數字', flags('We have 5 questions.', 'we have five questions'), '1111');
  eq('完全沒聽到', flags('Thank you.', ''), '00');
  eq('多唸的字不影響', flags('See you on Friday.', 'well see you on friday ok'), '1111');
  const r = diffSpeech('Could you send me the file?', 'could you send the file');
  eq('分數', [r.correct, r.total], [5, 6]);
  eq('紅色字', r.tokens.filter((t) => !t.ok).map((t) => t.text), ['me']);
  eq('提示非空', speechTip(r).length > 0, true);
}

// ---------- 常見問答 ----------
dups(QA_BANK.map((q) => q.id), 'qa');
atLeast('常見問答', QA_BANK.length, 20);
for (const q of QA_BANK) {
  jargonIn(q.id, 'answerZh', q.answerZh ?? '');
  if (!nonEmpty(q.q) || !nonEmpty(q.answerZh) || !nonEmpty(q.answerEn)) err(`${q.id} 問答缺少欄位`);
  if (q.lessonId && !lessonIds.has(q.lessonId)) err(`${q.id} lessonId 不存在：${q.lessonId}`);
}

// ---------- 口說 ----------
dups(SPEAKING.map((s) => s.id), 'speaking');
atLeast('口說情境', SPEAKING.length, 15);
for (const s of SPEAKING) {
  checkLevel(s.id, s.level);
  for (const f of ['scene', 'situationZh', 'tip']) if (!nonEmpty(s[f])) err(`${s.id} 缺少 ${f}`);
  for (const v of ['simple', 'natural']) {
    const line = s[v];
    if (!nonEmpty(line?.en) || !nonEmpty(line?.zh) || !nonEmpty(line?.rhythm)) err(`${s.id}.${v} 缺少 en/zh/rhythm`);
    else {
      if (!line.rhythm.includes('/')) err(`${s.id}.${v} rhythm 要用 / 斷句`);
      const strip = (t) => t.replace(/[^a-z0-9]/gi, '').toLowerCase();
      if (strip(line.rhythm) !== strip(line.en)) err(`${s.id}.${v} rhythm 跟 en 句子不一致`);
    }
  }
}
for (const lv of LEVELS) atLeast(`口說 ${lv}`, SPEAKING.filter((s) => s.level === lv).length, 3);

// ---------- 寫作 ----------
dups(WRITING.map((w) => w.id), 'writing');
atLeast('寫作題', WRITING.length, 15);
for (const w of WRITING) {
  checkLevel(w.id, w.level);
  if (!nonEmpty(w.promptZh)) err(`${w.id} 缺少 promptZh`);
  if (w.mode === 'tiles') {
    if (w.level !== 550) err(`${w.id} 積木題應為 550`);
    if (!nonEmpty(w.answer) || w.answer.split(' ').length < 4) err(`${w.id} 積木句子至少 4 個字`);
    if (!nonEmpty(w.tip)) err(`${w.id} 缺少 tip`);
  } else if (w.mode === 'write') {
    if (w.level === 550) err(`${w.id} 短寫題應為 750 或 900`);
    if (!nonEmpty(w.title) || !Array.isArray(w.keywords) || w.keywords.length < 2) err(`${w.id} 缺少 title 或 keywords`);
    for (const s of ['sample550', 'sample900']) if (!nonEmpty(w[s]?.en) || !nonEmpty(w[s]?.zh)) err(`${w.id} 缺少 ${s}`);
    for (const k of w.keywords ?? []) {
      if (!w.sample900.en.toLowerCase().includes(k.toLowerCase())) err(`${w.id} 900 範文沒用到關鍵字 ${k}`);
      if (!w.sample550.en.toLowerCase().includes(k.toLowerCase())) err(`${w.id} 550 範文沒用到關鍵字 ${k}`);
    }
  } else err(`${w.id} mode 錯誤`);
}


// ---------- 插畫：140 個單字＋20 課文法，每張都要存在、是 JPEG、大小合理 ----------
function checkImages(label, tsFile, folder, idPattern, wantIds) {
  const src = readFileSync(new URL(`../src/data/${tsFile}`, import.meta.url), 'utf8');
  const re = new RegExp(`^\\s*(${idPattern}): require\\('\\.\\.\\/\\.\\.\\/assets\\/${folder}\\/(${idPattern})\\.jpg'\\)`, 'gm');
  const found = [...src.matchAll(re)];
  expect(label, found.length, wantIds.length);
  const keys = new Set(found.map((m) => m[1]));
  for (const id of wantIds) if (!keys.has(id)) err(`${label}：${id} 沒有對應插畫`);
  for (const [, key, file] of found) {
    if (key !== file) err(`${label} ${key} 對到的檔名是 ${file}`);
    if (!wantIds.includes(key)) err(`${label} ${key} 不是有效的 id`);
    const f = new URL(`../assets/${folder}/${file}.jpg`, import.meta.url);
    if (!existsSync(f)) { err(`缺少插畫檔 assets/${folder}/${file}.jpg`); continue; }
    const size = statSync(f).size;
    if (size < 5000) err(`插畫 ${folder}/${file}.jpg 太小（${size} bytes），可能是空檔`);
    if (size > 80 * 1024) err(`插畫 ${folder}/${file}.jpg 太大（${size} bytes），請壓縮`);
    const head = readFileSync(f).subarray(0, 3);
    if (!(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) err(`插畫 ${folder}/${file}.jpg 不是 JPEG`);
  }
  return found.length;
}
const vocabImgCount = checkImages('單字插畫', 'vocabImages.ts', 'vocab', 'v\\d+', VOCAB.map((v) => v.id));
const grammarImgCount = checkImages('文法插畫', 'grammarImages.ts', 'grammar', 'g\\d+', GRAMMAR.map((g) => g.id));

// ---------- articleExtractor 單元測試（貼文抽字） ----------
{
  const bank = buildBank(VOCAB, PHRASES);
  const eq = (name, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) err(`articleExtractor：${name} → ${JSON.stringify(got)}，應為 ${JSON.stringify(want)}`); };
  const has = (name, list, x) => { if (!list.includes(x)) err(`articleExtractor：${name} 應包含 ${x}（實際：${list.join(', ')}）`); };
  expect('抽字題庫條目（140 單字＋36 片語）', bank.entries.length, VOCAB.length + PHRASES.length);
  // 字尾變化
  const L = (w, base) => has(`${w} → ${base}`, lemmaCandidates(w), base);
  L('cancelled', 'cancel'); L('shipping', 'ship'); L('shipped', 'ship'); L('sent', 'send'); L('paid', 'pay');
  L('copies', 'copy'); L('applied', 'apply'); L('arrived', 'arrive'); L('arriving', 'arrive'); L('boxes', 'box');
  L('delays', 'delay'); L('booked', 'book'); L('Orders', 'order');
  const text = 'The shipment was delayed, so we cancelled two orders. Our team is shipping the copies today. ' +
    'Supplies arrived late. We look forward to working with you. Please confirm the tracking numbers. ' +
    'He applied for the position and was able to attend. Logistics coordinators handle containers.';
  const r = extractArticle(text, bank);
  const words = r.words.map((m) => m.entry.en);
  const phrases = r.phrases.map((m) => m.entry.en);
  for (const w of ['shipment', 'delay', 'cancel', 'order', 'ship', 'copy', 'supplies', 'arrive', 'confirm', 'tracking number', 'apply', 'position', 'attend']) has('抽到單字', words, w);
  for (const p of ['look forward to', 'be able to']) has('抽到片語', phrases, p);
  has('延伸字', r.extra.map((x) => x.word), 'coordinators');
  has('延伸字', r.extra.map((x) => x.word), 'containers');
  if (r.extra.some((x) => x.word.length < 6)) err('articleExtractor：延伸字必須 6 個字母以上');
  if (r.extra.some((x) => bank.single.has(x.word))) err('articleExtractor：延伸字不可以是題庫字');
  eq('分段接回原文', r.segments.map((x) => x.text).join(''), text);
  eq('look forward to 整段畫底色', r.segments.find((x) => x.id && /look forward/i.test(x.text))?.text, 'look forward to');
  // 片語不可跨句
  const r2 = extractArticle('Please look. Forward to me.', bank);
  eq('片語不跨句', r2.phrases.length, 0);
  // 空字串
  eq('空字串', extractArticle('', bank).segments.length, 0);
  // 兩篇範例文章
  expect('範例文章', SAMPLE_PASSAGES.length, 2);
  for (const p of SAMPLE_PASSAGES) {
    const rr = extractArticle(p.text, bank);
    if (rr.words.length + rr.phrases.length < 15) err(`範例 ${p.id} 對到的多益字太少（${rr.words.length + rr.phrases.length}）`);
    if (rr.phrases.length < 3) err(`範例 ${p.id} 片語太少`);
    if (rr.extra.length < 6) err(`範例 ${p.id} 延伸字太少`);
    eq(`範例 ${p.id} 分段接回原文`, rr.segments.map((x) => x.text).join(''), p.text);
  }
  const fr = extractArticle(SAMPLE_PASSAGES[1].text, bank);
  for (const w of ['shipment', 'customs', 'invoice', 'warehouse', 'tracking number', 'delay']) has('貨運 Email', fr.words.map((m) => m.entry.en), w);
  if (fr.extra.some((x) => /^(rotterdam|kaohsiung)$/i.test(x.word))) err('articleExtractor：地名不應該算延伸字');
}

// ---------- vocabQuiz 單元測試（快測／PK） ----------
{
  const items = buildBank(VOCAB, PHRASES).entries.map((e) => ({ id: e.id, kind: e.kind, en: e.en, zh: e.zh, level: e.level }));
  const target = items.find((x) => x.en === 'deadline');
  const ch = makeChoices(target, items, 'zh');
  expect('快測選項', ch.length, 4);
  if (!ch.some((c) => c.id === target.id)) err('vocabQuiz：選項沒有正解');
  if (new Set(ch.map((c) => c.zh)).size !== 4) err('vocabQuiz：選項中文重複');
  const tiles = makeTiles('deadline');
  if (tiles.map((t) => t.ch).sort().join('') !== 'eadline'.split('').sort().join('')) err('vocabQuiz：字母塊字母不對');
  if (!canSpell(target) || canSpell(items.find((x) => x.en === 'tracking number'))) err('vocabQuiz：canSpell 判斷錯誤');
  const r750 = pickRound(items.filter((x) => x.kind === 'word'), 750, 10);
  if (r750.length !== 10 || !r750.every((x) => x.level === 750)) err('vocabQuiz：750 回合應先出 750 的字');
  if (pkPoints(7000) !== 100 || pkPoints(0) !== 40 || pkPoints(3500) !== 70) err('vocabQuiz：PK 計分錯誤');
  for (const p of AI_PROFILES) {
    for (let i = 0; i < 50; i++) {
      const t = aiTurn(p);
      if (t.delayMs < p.minMs || t.delayMs > p.maxMs || t.delayMs >= 7000) err(`vocabQuiz：${p.name} 作答時間超出範圍`);
    }
  }
}

// ---------- 文法刷題營（300 題：20 課 × 15） ----------
dups(GRAMMAR_DRILLS.map((d) => d.id), 'grammarDrills');
dups(GRAMMAR_DRILLS.map((d) => drillSentence(d).toLowerCase()), 'grammarDrills 句子');
expect('文法刷題總數', GRAMMAR_DRILLS.length, 300);
for (const g of GRAMMAR) {
  const list = GRAMMAR_DRILLS.filter((d) => d.lessonId === g.id);
  expect(`${g.id} 刷題數`, list.length, 15);
  for (const k of ['choice', 'spot_error', 'build']) if (!list.some((d) => d.kind === k)) err(`${g.id} 缺少題型 ${k}`);
}
for (const d of GRAMMAR_DRILLS) {
  if (!lessonIds.has(d.lessonId)) err(`${d.id} lessonId 不存在`);
  if (!nonEmpty(d.zh) || !nonEmpty(d.tip)) err(`${d.id} 缺少 zh/tip`);
  maxLen(d.id, 'tip', d.tip, 35);
  jargonIn(d.id, 'tip', d.tip);
  jargonIn(d.id, 'zh', d.zh);
  if (d.kind === 'choice') {
    if (!d.stem.includes('_____')) err(`${d.id} 題幹沒有空格`);
    if (d.options.length !== 4 || new Set(d.options).size !== 4) err(`${d.id} 選項要 4 個且不重複`);
    if (!(d.answer >= 0 && d.answer < 4)) err(`${d.id} answer 超出範圍`);
  } else if (d.kind === 'spot_error') {
    if (d.segments.length !== 4) err(`${d.id} 要剛好 4 段`);
    if (!(d.wrong >= 0 && d.wrong < 4)) err(`${d.id} wrong 超出範圍`);
    if (!nonEmpty(d.fix) || d.fix === d.segments[d.wrong]) err(`${d.id} fix 無效`);
  } else if (d.kind === 'build') {
    if (d.tiles.length < 4 || d.tiles.length > 6) err(`${d.id} 詞塊要 4–6 個（目前 ${d.tiles.length}）`);
    const order = shuffledTiles(d);
    if (order.length !== d.tiles.length || new Set(order).size !== d.tiles.length) err(`${d.id} 洗牌結果錯誤`);
    if (order.every((x, i) => x === i)) err(`${d.id} 洗牌後還是原順序`);
  } else err(`${d.id} 題型錯誤`);
  if (!nonEmpty(drillSentence(d))) err(`${d.id} 句子是空的`);
}
const drillAns = GRAMMAR_DRILLS.filter((d) => d.kind === 'choice').map((d) => d.answer);

// ---------- Part 6（20 篇 × 4 格，每篇一格整句插入） ----------
dups(PART6.map((p) => p.id), 'part6');
atLeast('Part 6 篇數', PART6.length, 20);
for (const p of PART6.slice(10)) if (p.blanks.filter(isInsertBlank).length !== 1) err(`${p.id} 要剛好一格整句插入`);
atLeast('Part 6 整句插入格', PART6.flatMap((p) => p.blanks).filter(isInsertBlank).length, 10);
const p6b = PART6.flatMap((p) => p.blanks);
dups(p6b.map((b) => b.id), 'part6 blank');
for (const p of PART6) {
  checkLevel(p.id, p.level);
  for (const f of ['kind', 'title', 'text', 'zh']) if (!nonEmpty(p[f])) err(`${p.id} 缺少 ${f}`);
  expect(`${p.id} 空格數`, p.blanks.length, 4);
  for (let n = 1; n <= 4; n++) if (p.text.split(`[${n}]`).length !== 2) err(`${p.id} 文章要剛好一個 [${n}]`);
  if (/\[[05-9]\]/.test(p.text)) err(`${p.id} 有多餘的空格記號`);
  for (const b of p.blanks) {
    if (b.options.length !== 4 || new Set(b.options).size !== 4) err(`${b.id} 選項要 4 個且不重複`);
    if (!(b.answer >= 0 && b.answer < 4)) err(`${b.id} answer 超出範圍`);
    if (!nonEmpty(b.explain)) err(`${b.id} 缺少解析`);
    jargonIn(b.id, 'explain', b.explain);
  }
}

// ---------- Part 3/4 情境對話與獨白（30 組／90 題） ----------
dups(DIALOGUES.map((d) => d.id), 'dialogues');
atLeast('短對話組數', DIALOGUES.length, 30);
const dq = DIALOGUES.flatMap((d) => d.questions);
atLeast('短對話題數', dq.length, 90);
atLeast('Part 4 獨白組數', DIALOGUES.filter((d) => d.part === 4).length, 8);
dups(dq.map((q) => q.id), 'dialogue question');
for (const d of DIALOGUES) {
  checkLevel(d.id, d.level);
  if (d.lines.length < (d.part === 3 ? 3 : 1)) err(`${d.id} 句子太少`);
  if (d.part === 3 && !(d.lines.some((l) => l.s === 'A') && d.lines.some((l) => l.s === 'B'))) err(`${d.id} Part 3 要有兩位說話者`);
  for (const l of d.lines) if (!nonEmpty(l.en) || !nonEmpty(l.zh) || !['A', 'B'].includes(l.s)) err(`${d.id} 句子格式錯誤`);
  for (const q of d.questions) {
    if (q.options.length !== 4 || new Set(q.options).size !== 4) err(`${q.id} 選項要 4 個且不重複`);
    if (!(q.answer >= 0 && q.answer < 4)) err(`${q.id} answer 超出範圍`);
    if (!nonEmpty(q.q) || !nonEmpty(q.qZh) || !nonEmpty(q.explain)) err(`${q.id} 缺少欄位`);
    jargonIn(q.id, 'explain', q.explain);
  }
}

// ---------- 自動更新 updater 單元測試 ----------
{
  const t = (cond, msg) => { if (!cond) err(`updater 測試失敗：${msg}`); };
  t(JSON.stringify(parseSemver('v1.2.3')) === '[1,2,3]', 'parseSemver v1.2.3');
  t(JSON.stringify(parseSemver('1.2')) === '[1,2,0]', 'parseSemver 1.2');
  t(compareSemver('1.2.0', '1.1.9') === 1, '1.2.0 > 1.1.9');
  t(compareSemver('v1.10.0', '1.9.0') === 1, '1.10.0 > 1.9.0（數字比較不是字串）');
  t(compareSemver('1.2.0', 'v1.2.0') === 0, '1.2.0 = v1.2.0');
  t(compareSemver('1.2.0', '1.2.1') === -1, '1.2.0 < 1.2.1');
  t(isNewer('2.0.0', '1.9.9') && !isNewer('1.2.0', '1.2.0') && !isNewer(undefined, '1.0.0'), 'isNewer');
  const bank = [{ id: 'a' }, { id: 'b' }];
  t(mergeById(bank, [{ id: 'b' }, { id: 'c' }, { id: 'c' }, null, { x: 1 }]) === 1 && bank.length === 3, 'mergeById 去重');
  t(mergeById(bank, 'oops') === 0, 'mergeById 非陣列');
  const banks = { part5: [{ id: 'p5-1' }], part2: [] };
  const r = mergeContentPack({ packVersion: '1.2.1', part5: [{ id: 'p5-1' }, { id: 'p5-new' }], part2: [{ id: 'p2-new' }], vocab: [{ id: 'v-x' }] }, banks);
  t(r.part5 === 1 && r.part2 === 1 && r.vocab === 0 && totalAdded(r) === 2, 'mergeContentPack 數量');
  const r2 = mergeContentPack({ packVersion: '1.2.1', part5: [{ id: 'p5-new' }] }, banks);
  t(totalAdded(r2) === 0, '同一包再套一次不會重複');
  t(isContentPack({ packVersion: '1.2.0', part5: [] }) && !isContentPack({ packVersion: 'abc' }) && !isContentPack({ packVersion: '1.0.0', part5: {} }), 'isContentPack');
  const rel = parseRelease({ tag_name: 'v1.3.0', assets: [{ name: 'notes.txt', browser_download_url: 'x' }, { name: 'toeic-550-app.apk', browser_download_url: 'https://e/apk' }] });
  t(rel?.version === '1.3.0' && rel.url === 'https://e/apk' && rel.hasApk, 'parseRelease 有 APK');
  const rel2 = parseRelease({ tag_name: 'v1.3.0', assets: [] });
  t(rel2?.url === APK_FALLBACK_URL && !rel2.hasApk, 'parseRelease 備用連結');
  t(parseRelease({ message: 'Not Found' }) === null, 'parseRelease 錯誤回應');
  const slow = () => new Promise((res) => setTimeout(() => res({ ok: true, status: 200, json: async () => ({}) }), 500));
  const okFetch = async () => ({ ok: true, status: 200, json: async () => ({ v: 1 }) });
  const badFetch = async () => { throw new Error('offline'); };
  const [a, b, c] = await Promise.all([fetchJson(slow, 'u', 50), fetchJson(okFetch, 'u'), fetchJson(badFetch, 'u')]);
  t(a === null && b?.v === 1 && c === null, 'fetchJson 逾時／成功／離線');
}

// ---------- 線上題庫包 public/content-pack.json ----------
const pack = JSON.parse(readFileSync(new URL('../public/content-pack.json', import.meta.url), 'utf8'));
if (!isContentPack(pack)) err('content-pack.json 格式錯誤');
{
  const appJson = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  if (compareSemver(pack.packVersion, appJson.expo.version) > 0) err('content-pack 版本不能比 App 新太多');
  for (const q of pack.part2 ?? []) {
    checkLevel(q.id, q.level);
    checkQ(q.id, q.options, q.answer, ['A', 'B', 'C'], [['question', q.question], ['questionZh', q.questionZh], ['explanation', q.explanation]]);
    jargonIn(q.id, 'explanation', q.explanation);
  }
  for (const q of pack.part5 ?? []) {
    checkLevel(q.id, q.level);
    checkQ(q.id, q.options, q.answer, ['A', 'B', 'C', 'D'], [['stem', q.stem], ['stemZh', q.stemZh], ['explanation', q.explanation], ['whyNot', q.whyNot], ['grammarRule', q.grammarRule]]);
    if (!(q.topic in PART5_TOPIC_LABEL)) err(`${q.id} topic 錯誤`);
    jargonIn(q.id, 'explanation', q.explanation);
  }
  dups([...PART2, ...(pack.part2 ?? [])].map((q) => q.id), 'content-pack part2');
  dups([...PART5, ...(pack.part5 ?? [])].map((q) => q.id), 'content-pack part5');
  dups([...PART5, ...(pack.part5 ?? [])].map((q) => q.stem.toLowerCase()), 'content-pack part5 題幹');
}

const dist = (arr) => arr.reduce((m, a) => ((m[a] = (m[a] ?? 0) + 1), m), {});
console.log('單字：', VOCAB.length, '等級', byLevel(VOCAB));
console.log('片語：', PHRASES.length, '等級', byLevel(PHRASES));
console.log('Part 1：', PART1.length, '題', byLevel(PART1), '答案', dist(PART1.map((q) => q.answer)));
console.log('Part 2：', PART2.length, '題', byLevel(PART2), '答案', dist(PART2.map((q) => q.answer)));
console.log('Part 5：', PART5.length, '題', byLevel(PART5), '答案', dist(PART5.map((q) => q.answer)));
console.log('Part 7：', PART7.length, '篇', p7q.length, '題', byLevel(PART7), '答案', dist(p7q.map((q) => q.answer)));
console.log('文法刷題：', GRAMMAR_DRILLS.length, '題', dist(GRAMMAR_DRILLS.map((d) => d.kind)), '四選一答案', dist(drillAns));
console.log('Part 6：', PART6.length, '篇', p6b.length, '格', byLevel(PART6), '答案', dist(p6b.map((b) => b.answer)));
console.log('Part 3/4：', DIALOGUES.length, '組', dq.length, '題', byLevel(DIALOGUES), '答案', dist(dq.map((q) => q.answer)));
console.log('線上題庫包：v' + pack.packVersion, 'Part 2 +' + (pack.part2?.length ?? 0), 'Part 5 +' + (pack.part5?.length ?? 0), '｜updater 單元測試通過');
console.log('換字句型框：', PATTERNS.length, '｜speechDiff 單元測試通過');
console.log('插畫：單字', vocabImgCount, '張＋文法', grammarImgCount, '張｜articleExtractor／vocabQuiz 單元測試通過');
console.log('文法課：', GRAMMAR.length, '（每課 5 步驟；550×8／750×6／900×6）', '｜常見問答：', QA_BANK.length);
console.log('口說：', SPEAKING.length, byLevel(SPEAKING), '｜寫作：', WRITING.length, byLevel(WRITING));
if (errors.length) {
  console.error(`\n發現 ${errors.length} 個問題：`);
  errors.forEach((e) => console.error(' - ' + e));
  process.exit(1);
}
console.log('\n✅ 題庫檢查通過：無重複 ID、答案格式正確、必填欄位齊全、等級標籤正確。');
