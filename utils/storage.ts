import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// Generic storage utilities
export class Storage {
  // Regular storage methods
  static async setItem(key: string, value: any): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error('Storage setItem error:', error);
      throw error;
    }
  }

  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Storage getItem error:', error);
      return null;
    }
  }

  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Storage removeItem error:', error);
      throw error;
    }
  }

  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Storage clear error:', error);
      throw error;
    }
  }

  static async getAllKeys(): Promise<string[]> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return [...keys]; // Convert readonly array to mutable array
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }

  // Secure storage methods
  static async setSecureItem(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('SecureStore setItem error:', error);
      throw error;
    }
  }

  static async getSecureItem(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.error('SecureStore getItem error:', error);
      return null;
    }
  }

  static async removeSecureItem(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('SecureStore removeItem error:', error);
      throw error;
    }
  }
}

// Specific storage managers
export class AuthStorage {
  private static readonly TOKEN_KEY = '@auth_token';
  private static readonly REFRESH_TOKEN_KEY = '@refresh_token';
  private static readonly USER_KEY = '@user_data';

  static async saveTokens(accessToken: string, refreshToken?: string): Promise<void> {
    await Storage.setSecureItem(this.TOKEN_KEY, accessToken);
    if (refreshToken) {
      await Storage.setSecureItem(this.REFRESH_TOKEN_KEY, refreshToken);
    }
  }

  static async getAccessToken(): Promise<string | null> {
    return await Storage.getSecureItem(this.TOKEN_KEY);
  }

  static async getRefreshToken(): Promise<string | null> {
    return await Storage.getSecureItem(this.REFRESH_TOKEN_KEY);
  }

  static async saveUserData(userData: any): Promise<void> {
    await Storage.setItem(this.USER_KEY, userData);
  }

  static async getUserData<T>(): Promise<T | null> {
    return await Storage.getItem<T>(this.USER_KEY);
  }

  static async clearAuthData(): Promise<void> {
    await Promise.all([
      Storage.removeSecureItem(this.TOKEN_KEY),
      Storage.removeSecureItem(this.REFRESH_TOKEN_KEY),
      Storage.removeItem(this.USER_KEY),
    ]);
  }
}

export class CacheStorage {
  private static readonly CACHE_PREFIX = '@cache_';
  private static readonly CACHE_METADATA_KEY = '@cache_metadata';

  static async set(key: string, data: any, ttl?: number): Promise<void> {
    const cacheKey = this.CACHE_PREFIX + key;
    const expiresAt = ttl ? Date.now() + ttl * 1000 : null;

    const cacheData = {
      data,
      expiresAt,
      createdAt: Date.now(),
    };

    await Storage.setItem(cacheKey, cacheData);
    await this.updateMetadata(key, expiresAt);
  }

  static async get<T>(key: string): Promise<T | null> {
    const cacheKey = this.CACHE_PREFIX + key;
    const cacheData = await Storage.getItem<{
      data: T;
      expiresAt: number | null;
      createdAt: number;
    }>(cacheKey);

    if (!cacheData) return null;

    // Check if expired
    if (cacheData.expiresAt && Date.now() > cacheData.expiresAt) {
      await this.remove(key);
      return null;
    }

    return cacheData.data;
  }

  static async remove(key: string): Promise<void> {
    const cacheKey = this.CACHE_PREFIX + key;
    await Storage.removeItem(cacheKey);
    await this.removeFromMetadata(key);
  }

  static async clear(): Promise<void> {
    const metadata = await Storage.getItem<Record<string, any>>(this.CACHE_METADATA_KEY);
    if (metadata) {
      const keys = Object.keys(metadata);
      await Promise.all(keys.map((key) => this.remove(key)));
    }
    await Storage.removeItem(this.CACHE_METADATA_KEY);
  }

  static async clearExpired(): Promise<void> {
    const metadata = await Storage.getItem<Record<string, { expiresAt: number | null }>>(
      this.CACHE_METADATA_KEY
    );

    if (!metadata) return;

    const now = Date.now();
    const expiredKeys = Object.entries(metadata)
      .filter(([_, meta]) => meta.expiresAt && now > meta.expiresAt)
      .map(([key]) => key);

    await Promise.all(expiredKeys.map((key) => this.remove(key)));
  }

  private static async updateMetadata(key: string, expiresAt: number | null): Promise<void> {
    const metadata = (await Storage.getItem<Record<string, any>>(this.CACHE_METADATA_KEY)) || {};
    metadata[key] = { expiresAt };
    await Storage.setItem(this.CACHE_METADATA_KEY, metadata);
  }

  private static async removeFromMetadata(key: string): Promise<void> {
    const metadata = await Storage.getItem<Record<string, any>>(this.CACHE_METADATA_KEY);
    if (metadata && metadata[key]) {
      delete metadata[key];
      await Storage.setItem(this.CACHE_METADATA_KEY, metadata);
    }
  }
}
