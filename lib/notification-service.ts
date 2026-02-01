/**
 * Notification service for scheduling daily journaling prompts
 * Handles push notifications for morning and evening check-ins
 */

import * as Notifications from "expo-notifications";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface NotificationSettings {
  morningEnabled: boolean;
  morningTime: string; // "HH:MM" format
  eveningEnabled: boolean;
  eveningTime: string; // "HH:MM" format
}

const DEFAULT_SETTINGS: NotificationSettings = {
  morningEnabled: true,
  morningTime: "08:00",
  eveningEnabled: true,
  eveningTime: "20:00",
};

const NOTIFICATION_SETTINGS_KEY = "inward_notification_settings";

/**
 * Get current notification settings
 */
export async function getNotificationSettings(): Promise<NotificationSettings> {
  try {
    const stored = await AsyncStorage.getItem(NOTIFICATION_SETTINGS_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Failed to get notification settings:", error);
  }
  return DEFAULT_SETTINGS;
}

/**
 * Save notification settings
 */
export async function saveNotificationSettings(
  settings: NotificationSettings
): Promise<void> {
  try {
    await AsyncStorage.setItem(NOTIFICATION_SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error("Failed to save notification settings:", error);
    throw error;
  }
}

/**
 * Request notification permissions
 */
export async function requestNotificationPermissions(): Promise<boolean> {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === "granted";
  } catch (error) {
    console.error("Failed to request notification permissions:", error);
    return false;
  }
}

/**
 * Schedule a morning check-in notification
 */
export async function scheduleMorningCheckIn(): Promise<string | null> {
  try {
    const settings = await getNotificationSettings();

    if (!settings.morningEnabled) {
      return null;
    }

    const [hours, minutes] = settings.morningTime.split(":").map(Number);

    // Schedule for tomorrow at the specified time
    const now = new Date();
    const trigger = new Date(now);
    trigger.setDate(trigger.getDate() + 1);
    trigger.setHours(hours, minutes, 0, 0);

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Good Morning! ☀️",
        body: "Start your day with intention. What do you want to accomplish today?",
        data: {
          type: "morning_checkin",
          screen: "prompts",
          timeOfDay: "morning",
        },
      },
      trigger: trigger as any,
    });

    return notificationId;
  } catch (error) {
    console.error("Failed to schedule morning check-in:", error);
    return null;
  }
}

/**
 * Schedule an evening check-in notification
 */
export async function scheduleEveningCheckIn(): Promise<string | null> {
  try {
    const settings = await getNotificationSettings();

    if (!settings.eveningEnabled) {
      return null;
    }

    const [hours, minutes] = settings.eveningTime.split(":").map(Number);

    // Schedule for tomorrow at the specified time
    const now = new Date();
    const trigger = new Date(now);
    trigger.setDate(trigger.getDate() + 1);
    trigger.setHours(hours, minutes, 0, 0);

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Evening Reflection 🌙",
        body: "Take a moment to reflect on your day. What stood out to you?",
        data: {
          type: "evening_checkin",
          screen: "prompts",
          timeOfDay: "evening",
        },
      },
      trigger: trigger as any,
    });

    return notificationId;
  } catch (error) {
    console.error("Failed to schedule evening check-in:", error);
    return null;
  }
}

/**
 * Schedule both daily check-ins
 */
export async function scheduleDailyCheckIns(): Promise<void> {
  try {
    // Cancel any existing notifications
    await Notifications.cancelAllScheduledNotificationsAsync();

    // Schedule new ones
    const morningId = await scheduleMorningCheckIn();
    const eveningId = await scheduleEveningCheckIn();

    console.log("Scheduled check-ins:", { morning: morningId, evening: eveningId });
  } catch (error) {
    console.error("Failed to schedule daily check-ins:", error);
  }
}

/**
 * Cancel all scheduled notifications
 */
export async function cancelAllNotifications(): Promise<void> {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch (error) {
    console.error("Failed to cancel notifications:", error);
  }
}

/**
 * Set up notification handler for when notifications are received
 */
export function setupNotificationHandler(
  onNotificationReceived?: (notification: Notifications.Notification) => void
): () => void {
  const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
    const data = response.notification.request.content.data;

    if (data.screen === "prompts") {
      // Navigate to prompts screen with time of day
      console.log("Navigate to prompts screen:", data.timeOfDay);
    }

    if (onNotificationReceived) {
      onNotificationReceived(response.notification);
    }
  });

  return () => subscription.remove();
}

/**
 * Initialize notification service
 */
export async function initializeNotifications(): Promise<void> {
  try {
    // Set notification handler
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });

    // Request permissions
    const hasPermission = await requestNotificationPermissions();

    if (hasPermission) {
      // Schedule daily check-ins
      await scheduleDailyCheckIns();
    }
  } catch (error) {
    console.error("Failed to initialize notifications:", error);
  }
}

/**
 * Update notification settings and reschedule
 */
export async function updateNotificationSettings(
  settings: Partial<NotificationSettings>
): Promise<void> {
  try {
    const current = await getNotificationSettings();
    const updated = { ...current, ...settings };

    await saveNotificationSettings(updated);
    await scheduleDailyCheckIns();
  } catch (error) {
    console.error("Failed to update notification settings:", error);
    throw error;
  }
}
