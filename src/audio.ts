import * as Speech from 'expo-speech';

export type Speed = 'slow' | 'normal';

export const SPEED_RATE: Record<Speed, number> = { slow: 0.75, normal: 1.0 };

let token = 0;
let gapTimer: ReturnType<typeof setTimeout> | null = null;

/** 停止目前所有朗讀（包含排隊中的下一段）。 */
export function stopSpeaking(): void {
  token += 1;
  if (gapTimer) {
    clearTimeout(gapTimer);
    gapTimer = null;
  }
  Speech.stop();
}

/** 朗讀一段英文（en-US）。 */
export function speak(text: string, speed: Speed = 'normal', onEnd?: () => void): void {
  stopSpeaking();
  const mine = token;
  Speech.speak(text, {
    language: 'en-US',
    rate: SPEED_RATE[speed],
    onDone: () => {
      if (mine === token) onEnd?.();
    },
    onError: () => {
      if (mine === token) onEnd?.();
    },
  });
}

/** 依序朗讀多段文字（段與段之間停頓一下），用在 Part 2 的「題目 + A/B/C」。 */
export function speakSequence(
  texts: string[],
  speed: Speed = 'normal',
  gapMs = 900,
  onEnd?: () => void,
): void {
  stopSpeaking();
  const mine = token;
  const playAt = (i: number) => {
    if (mine !== token) return;
    if (i >= texts.length) {
      onEnd?.();
      return;
    }
    const next = () => {
      if (mine !== token) return;
      gapTimer = setTimeout(() => playAt(i + 1), gapMs);
    };
    Speech.speak(texts[i], {
      language: 'en-US',
      rate: SPEED_RATE[speed],
      onDone: next,
      onError: next,
    });
  };
  playAt(0);
}
