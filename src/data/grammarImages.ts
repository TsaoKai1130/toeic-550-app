// 日漫顏藝衝擊風文法插畫（20 課各一張，顯示在課程列表縮圖與第 1 步）
// 用 require 靜態引用，Metro 才能在 Android／iOS／網頁都正確打包。
// 更換插畫：把 640×360 的 JPG 覆蓋到 assets/grammar/<id>.jpg 即可。

export const GRAMMAR_IMAGES: Record<string, number> = {
  g1: require('../../assets/grammar/g1.jpg'),
  g2: require('../../assets/grammar/g2.jpg'),
  g3: require('../../assets/grammar/g3.jpg'),
  g4: require('../../assets/grammar/g4.jpg'),
  g5: require('../../assets/grammar/g5.jpg'),
  g6: require('../../assets/grammar/g6.jpg'),
  g7: require('../../assets/grammar/g7.jpg'),
  g8: require('../../assets/grammar/g8.jpg'),
  g9: require('../../assets/grammar/g9.jpg'),
  g10: require('../../assets/grammar/g10.jpg'),
  g11: require('../../assets/grammar/g11.jpg'),
  g12: require('../../assets/grammar/g12.jpg'),
  g13: require('../../assets/grammar/g13.jpg'),
  g14: require('../../assets/grammar/g14.jpg'),
  g15: require('../../assets/grammar/g15.jpg'),
  g16: require('../../assets/grammar/g16.jpg'),
  g17: require('../../assets/grammar/g17.jpg'),
  g18: require('../../assets/grammar/g18.jpg'),
  g19: require('../../assets/grammar/g19.jpg'),
  g20: require('../../assets/grammar/g20.jpg'),
};

export const GRAMMAR_IMAGE_COUNT = Object.keys(GRAMMAR_IMAGES).length;
