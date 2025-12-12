import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import React from 'react';

// Configure notification behavior
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export interface NotificationData {
  [key: string]: any;
}

export interface LocalNotificationRequest {
  title: string;
  body: string;
  data?: NotificationData;
  sound?: boolean;
  badge?: number;
  categoryIdentifier?: string;
}

export interface ScheduledNotificationRequest extends LocalNotificationRequest {
  trigger: {
    seconds?: number;
    date?: Date;
    hour?: number;
    minute?: number;
    repeats?: boolean;
    weekday?: number;
  };
}

export class NotificationManager {
  // Register for push notifications
  static async registerForPushNotifications(): Promise<string | null> {
    let token = null;

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('Permission not granted for push notifications');
        return null;
      }

      try {
        token = (await Notifications.getExpoPushTokenAsync()).data;
        console.log('Expo push token:', token);
      } catch (error) {
        console.error('Failed to get push token:', error);
      }
    } else {
      console.log('Must use physical device for push notifications');
    }

    // Android specific settings
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    return token;
  }

  // Send local notification immediately
  static async sendLocalNotification(request: LocalNotificationRequest): Promise<string> {
    return await Notifications.scheduleNotificationAsync({
      content: {
        title: request.title,
        body: request.body,
        data: request.data || {},
        sound: request.sound !== false,
        badge: request.badge,
        categoryIdentifier: request.categoryIdentifier,
      },
      trigger: null, // Send immediately
    });
  }

  // Schedule local notification
  static async scheduleLocalNotification(request: ScheduledNotificationRequest): Promise<string> {
    let trigger: any = null;

    if (request.trigger.seconds) {
      trigger = { seconds: request.trigger.seconds };
    } else if (request.trigger.date) {
      trigger = { date: request.trigger.date };
    } else if (request.trigger.hour !== undefined && request.trigger.minute !== undefined) {
      trigger = {
        hour: request.trigger.hour,
        minute: request.trigger.minute,
        repeats: request.trigger.repeats || false,
      };

      if (request.trigger.weekday !== undefined) {
        trigger.weekday = request.trigger.weekday;
      }
    }

    return await Notifications.scheduleNotificationAsync({
      content: {
        title: request.title,
        body: request.body,
        data: request.data || {},
        sound: request.sound !== false,
        badge: request.badge,
        categoryIdentifier: request.categoryIdentifier,
      },
      trigger,
    });
  }

  // Cancel notification
  static async cancelNotification(notificationId: string): Promise<void> {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  }

  // Cancel all notifications
  static async cancelAllNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  // Get all scheduled notifications
  static async getAllScheduledNotifications(): Promise<Notifications.NotificationRequest[]> {
    return await Notifications.getAllScheduledNotificationsAsync();
  }

  // Set badge count
  static async setBadgeCount(count: number): Promise<void> {
    await Notifications.setBadgeCountAsync(count);
  }

  // Clear badge
  static async clearBadge(): Promise<void> {
    await Notifications.setBadgeCountAsync(0);
  }

  // Add notification categories (for interactive notifications)
  static async setNotificationCategories(
    categories: Notifications.NotificationCategory[]
  ): Promise<void> {
    // await Notifications.setNotificationCategoryAsync(
    //   categories[0].identifier,
    //   categories[0].actions || []
    // );
  }
}

// Notification hooks and listeners
export const useNotifications = () => {
  const [notification, setNotification] = React.useState<Notifications.Notification | null>(null);
  const [notificationResponse, setNotificationResponse] =
    React.useState<Notifications.NotificationResponse | null>(null);

  React.useEffect(() => {
    // Listen for notifications received while app is foregrounded
    const notificationListener = Notifications.addNotificationReceivedListener((notification) => {
      setNotification(notification);
    });

    // Listen for user interactions with notifications
    const responseListener = Notifications.addNotificationResponseReceivedListener((response) => {
      setNotificationResponse(response);
    });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener);
      Notifications.removeNotificationSubscription(responseListener);
    };
  }, []);

  return {
    notification,
    notificationResponse,
  };
};

// Pre-defined notification templates
export const NotificationTemplates = {
  welcome: (userName: string): LocalNotificationRequest => ({
    title: 'Welcome!',
    body: `Hi ${userName}, welcome to our app!`,
    data: { type: 'welcome', userName },
  }),

  reminder: (title: string, message: string): LocalNotificationRequest => ({
    title: title || 'Reminder',
    body: message,
    data: { type: 'reminder' },
  }),

  dailyReminder: (message: string): ScheduledNotificationRequest => ({
    title: 'Daily Reminder',
    body: message,
    data: { type: 'daily_reminder' },
    trigger: {
      hour: 9,
      minute: 0,
      repeats: true,
    },
  }),

  newsUpdate: (title: string, summary: string): LocalNotificationRequest => ({
    title: title,
    body: summary,
    data: { type: 'news_update' },
    categoryIdentifier: 'news',
  }),
};
