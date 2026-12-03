// 網頁版匯出後處理：寫入 PWA manifest＋圖示，並在 index.html 加上主畫面安裝需要的標籤。
// 用法：EXPO_BASE_URL=/toeic-550-app node scripts/pwa-postexport.mjs dist
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = process.argv[2] || 'dist';
const base = (process.env.EXPO_BASE_URL || '').replace(/\/$/, '');
const root = `${base}/`;
const indexPath = join(dist, 'index.html');
if (!existsSync(indexPath)) throw new Error(`找不到 ${indexPath}，請先執行 expo export --platform web`);

// 線上題庫包（App 自動更新用）：Expo 會複製 public/，這裡再保險一次
const packSrc = new URL('../public/content-pack.json', import.meta.url);
if (existsSync(packSrc) && !existsSync(join(dist, 'content-pack.json'))) copyFileSync(packSrc, join(dist, 'content-pack.json'));

for (const s of [192, 512]) copyFileSync(new URL(`../assets/pwa/icon-${s}.png`, import.meta.url), join(dist, `icon-${s}.png`));

const manifest = {
  name: '多益衝刺',
  short_name: '多益衝刺',
  description: '多益 550／750／900 衝刺：單字、文法、聽力、閱讀、口說、寫作',
  lang: 'zh-TW',
  start_url: root,
  scope: root,
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#F8FAFC',
  theme_color: '#2563EB',
  icons: [
    { src: `${root}icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: `${root}icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: `${root}icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
};
writeFileSync(join(dist, 'manifest.json'), JSON.stringify(manifest, null, 2));

let html = readFileSync(indexPath, 'utf8');
html = html.replace(/<html lang="[^"]*"/, '<html lang="zh-TW"');
html = html.replace(/<title>[\s\S]*?<\/title>/, '<title>多益衝刺</title>');
html = html.replace(/\s*<meta name="theme-color"[^>]*>/g, '');
html = html.replace(/\s*<link rel="manifest"[^>]*>/g, '');
const tags = [
  `<link rel="manifest" href="${root}manifest.json">`,
  '<meta name="theme-color" content="#2563EB">',
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="default">',
  '<meta name="apple-mobile-web-app-title" content="多益衝刺">',
  `<link rel="apple-touch-icon" href="${root}icon-192.png">`,
].join('\n    ');
html = html.replace('</head>', `    ${tags}\n  </head>`);
writeFileSync(indexPath, html);
// GitHub Pages：不要讓 Jekyll 吃掉底線開頭的 _expo 資料夾
writeFileSync(join(dist, '.nojekyll'), '');
console.log('PWA ready:', root, '→', indexPath);
