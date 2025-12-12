import { Platform, Dimensions, PixelRatio } from 'react-native';
import * as Linking from 'expo-linking';
import * as Haptics from 'expo-haptics';

// Device and screen utilities
export const Device = {
  isIOS: Platform.OS === 'ios',
  isAndroid: Platform.OS === 'android',
  isWeb: Platform.OS === 'web',

  getScreenDimensions: () => Dimensions.get('screen'),
  getWindowDimensions: () => Dimensions.get('window'),

  getPixelRatio: () => PixelRatio.get(),

  isTablet: () => {
    const { width, height } = Dimensions.get('screen');
    const aspectRatio = Math.max(width, height) / Math.min(width, height);
    return aspectRatio < 1.6;
  },

  isSmallScreen: () => {
    const { width } = Dimensions.get('screen');
    return width < 375;
  },
};

// String utilities
export const StringUtils = {
  capitalize: (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  capitalizeAll: (str: string): string => {
    return str
      .split(' ')
      .map((word) => StringUtils.capitalize(word))
      .join(' ');
  },

  truncate: (str: string, length: number, suffix = '...'): string => {
    if (str.length <= length) return str;
    return str.substring(0, length) + suffix;
  },

  removeHtml: (str: string): string => {
    return str.replace(/<[^>]*>/g, '');
  },

  slugify: (str: string): string => {
    return str
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  },

  generateId: (length = 8): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },
};

// Date utilities
export const DateUtils = {
  formatDate: (date: Date | string, format = 'MMM DD, YYYY'): string => {
    const d = new Date(date);
    const options: Intl.DateTimeFormatOptions = {};

    switch (format) {
      case 'MMM DD, YYYY':
        options.year = 'numeric';
        options.month = 'short';
        options.day = '2-digit';
        break;
      case 'DD/MM/YYYY':
        return d.toLocaleDateString('en-GB');
      case 'MM/DD/YYYY':
        return d.toLocaleDateString('en-US');
      case 'YYYY-MM-DD':
        return d.toISOString().split('T')[0];
      default:
        return d.toLocaleDateString();
    }

    return d.toLocaleDateString('en-US', options);
  },

  formatTime: (date: Date | string, format24h = false): string => {
    const d = new Date(date);
    return d.toLocaleTimeString('en-US', {
      hour12: !format24h,
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  formatDateTime: (date: Date | string): string => {
    return `${DateUtils.formatDate(date)} ${DateUtils.formatTime(date)}`;
  },

  getRelativeTime: (date: Date | string): string => {
    const now = new Date();
    const past = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    if (diffInSeconds < 60) return 'just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)}mo ago`;
    return `${Math.floor(diffInSeconds / 31536000)}y ago`;
  },

  isToday: (date: Date | string): boolean => {
    const today = new Date();
    const checkDate = new Date(date);
    return today.toDateString() === checkDate.toDateString();
  },

  isYesterday: (date: Date | string): boolean => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const checkDate = new Date(date);
    return yesterday.toDateString() === checkDate.toDateString();
  },
};

// Number utilities
export const NumberUtils = {
  formatCurrency: (amount: number, currency = 'USD', locale = 'en-US'): string => {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).format(amount);
  },

  formatNumber: (num: number, locale = 'en-US'): string => {
    return new Intl.NumberFormat(locale).format(num);
  },

  formatPercentage: (num: number, decimals = 1): string => {
    return `${(num * 100).toFixed(decimals)}%`;
  },

  formatFileSize: (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },

  clamp: (num: number, min: number, max: number): number => {
    return Math.min(Math.max(num, min), max);
  },

  randomBetween: (min: number, max: number): number => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
};

// Array utilities
export const ArrayUtils = {
  chunk: <T>(array: T[], size: number): T[][] => {
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  },

  shuffle: <T>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },

  unique: <T>(array: T[]): T[] => {
    return [...new Set(array)];
  },

  groupBy: <T>(array: T[], key: keyof T): Record<string, T[]> => {
    return array.reduce(
      (groups, item) => {
        const groupKey = String(item[key]);
        if (!groups[groupKey]) {
          groups[groupKey] = [];
        }
        groups[groupKey].push(item);
        return groups;
      },
      {} as Record<string, T[]>
    );
  },
};

// URL and linking utilities
export const LinkingUtils = {
  openURL: async (url: string): Promise<void> => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.log("Don't know how to open URI: " + url);
      }
    } catch (error) {
      console.error('Error opening URL:', error);
    }
  },

  openEmail: (email: string, subject?: string, body?: string): Promise<void> => {
    let url = `mailto:${email}`;
    const params = [];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    if (params.length > 0) url += '?' + params.join('&');
    return LinkingUtils.openURL(url);
  },

  openPhone: (phoneNumber: string): Promise<void> => {
    return LinkingUtils.openURL(`tel:${phoneNumber}`);
  },

  openSMS: (phoneNumber: string, message?: string): Promise<void> => {
    let url = `sms:${phoneNumber}`;
    if (message) url += `?body=${encodeURIComponent(message)}`;
    return LinkingUtils.openURL(url);
  },

  openMaps: (address: string): Promise<void> => {
    const encodedAddress = encodeURIComponent(address);
    const url = Platform.select({
      ios: `maps://app?q=${encodedAddress}`,
      android: `geo:0,0?q=${encodedAddress}`,
      default: `https://maps.google.com/maps?q=${encodedAddress}`,
    });
    return LinkingUtils.openURL(url);
  },
};

// Haptic feedback utilities
export const HapticUtils = {
  light: () => {
    if (Device.isIOS) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  },

  medium: () => {
    if (Device.isIOS) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  },

  heavy: () => {
    if (Device.isIOS) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  },

  success: () => {
    if (Device.isIOS) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  },

  warning: () => {
    if (Device.isIOS) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  },

  error: () => {
    if (Device.isIOS) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  },
};

// Debounce utility
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Throttle utility
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let lastCall = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
};
