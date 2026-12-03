import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

/** 網頁版不支援本機排程通知 */
export const notificationsSupported = Platform.OS === 'ios' || Platform.OS === 'android';

const CHANNEL_ID = 'daily-review';

if (notificationsSupported) {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export type ScheduleResult = 'ok' | 'denied' | 'unsupported' | 'error';

/** 取消舊的提醒，並排一個每天固定時間的本機通知。 */
export async function scheduleDailyReminder(hour: number, minute: number): Promise<ScheduleResult> {
  if (!notificationsSupported) return 'unsupported';
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
        name: '每日複習提醒',
        importance: Notifications.AndroidImportance.HIGH,
      });
    }
    let perm = await Notifications.getPermissionsAsync();
    if (!perm.granted) perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return 'denied';

    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '多益 550 衝刺 ⏰',
        body: '今天的 1 小時練習時間到囉！先複習到期單字，再刷 Part 2 和 Part 5。',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
        channelId: CHANNEL_ID,
      },
    });
    return 'ok';
  } catch {
    return 'error';
  }
}

export async function cancelDailyReminder(): Promise<void> {
  if (!notificationsSupported) return;
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {
    // 忽略
  }
}
