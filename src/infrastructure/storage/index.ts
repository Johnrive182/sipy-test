import AsyncStorage from '@react-native-async-storage/async-storage';
import type {AuthUser} from '../../shared/types';

const KEYS = {
  USER: '@sipy/auth_user',
  ACCESS_TOKEN: '@sipy/access_token',
  REFRESH_TOKEN: '@sipy/refresh_token',
} as const;

export const storage = {
  saveSession: async (
    user: AuthUser,
    accessToken: string,
    refreshToken: string,
  ): Promise<void> => {
    await Promise.all([
      AsyncStorage.setItem(KEYS.USER, JSON.stringify(user)),
      AsyncStorage.setItem(KEYS.ACCESS_TOKEN, accessToken),
      AsyncStorage.setItem(KEYS.REFRESH_TOKEN, refreshToken),
    ]);
  },

  getSession: async (): Promise<{
    user: AuthUser | null;
    accessToken: string | null;
    refreshToken: string | null;
  }> => {
    const [userRaw, accessToken, refreshToken] = await Promise.all([
      AsyncStorage.getItem(KEYS.USER),
      AsyncStorage.getItem(KEYS.ACCESS_TOKEN),
      AsyncStorage.getItem(KEYS.REFRESH_TOKEN),
    ]);
    return {
      user: userRaw ? (JSON.parse(userRaw) as AuthUser) : null,
      accessToken,
      refreshToken,
    };
  },

  clearSession: async (): Promise<void> => {
    await Promise.all([
      AsyncStorage.removeItem(KEYS.USER),
      AsyncStorage.removeItem(KEYS.ACCESS_TOKEN),
      AsyncStorage.removeItem(KEYS.REFRESH_TOKEN),
    ]);
  },
};
