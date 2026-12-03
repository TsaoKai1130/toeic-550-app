// 動態設定：只有在 EXPO_BASE_URL 有值時（GitHub Pages 的網頁版建置）才加上子路徑。
// 平常的 expo start、Android／iOS 建置都不受影響。
module.exports = ({ config }) => {
  const baseUrl = process.env.EXPO_BASE_URL;
  if (!baseUrl) return config;
  return { ...config, experiments: { ...(config.experiments || {}), baseUrl } };
};
