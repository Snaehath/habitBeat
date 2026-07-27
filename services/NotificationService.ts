import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

export class NotificationService {
  // permission checker
  static async requestPermissions(): Promise<boolean> {
    if (Platform.OS === "web") return false;
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== "granted") {
      const { status: newStatus } = await Notifications.requestPermissionsAsync();
      return newStatus === "granted";
    }
    return true;
  }

  // interval reminder scheduler
  static async scheduleIntervalReminder(
    habitId: string,
    title: string,
    intervalHours: number
  ): Promise<string | undefined> {
    if (Platform.OS === "web") return undefined;

    const hasPermission = await this.requestPermissions();
    if (!hasPermission) return undefined;

    const seconds = Math.max(3600, (intervalHours || 2) * 3600);

    try {
      return await Notifications.scheduleNotificationAsync({
        content: {
          title: "Keep The Beat 🔥",
          body: `Time for your habit: ${title}! Keep your momentum alive ⚡`,
          sound: true,
          data: { habitId },
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds,
          repeats: true,
        },
      });
    } catch (e) {
      console.error("Failed to schedule notification", e);
      return undefined;
    }
  }

  // reminder canceller
  static async cancelReminders(notificationId?: string): Promise<void> {
    if (Platform.OS === "web" || !notificationId) return;
    try {
      const ids = notificationId.split(",").filter(Boolean);
      await Promise.all(ids.map((id) => Notifications.cancelScheduledNotificationAsync(id)));
    } catch (e) {
      console.error("Failed to cancel notifications", e);
    }
  }
}
