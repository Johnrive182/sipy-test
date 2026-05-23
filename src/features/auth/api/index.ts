import httpClient from '../../../infrastructure/http';
import type {AuthUser, IAuthRepository} from '../../../shared/types';

const ALLOWED_USERNAME = 'user001';
const ALLOWED_PASSWORD = 'user001pass';

const API_USERNAME = 'emilys';
const API_PASSWORD = 'emilyspass';

export const authRepository: IAuthRepository = {
  login: async (username: string, password: string): Promise<AuthUser> => {
    if (username !== ALLOWED_USERNAME || password !== ALLOWED_PASSWORD) {
      throw new Error('Credenciales inválidas');
    }

    const {data} = await httpClient.post<AuthUser>('/auth/login', {
      username: API_USERNAME,
      password: API_PASSWORD,
      expiresInMins: 30,
    });

    return data;
  },

  getMe: async (accessToken: string): Promise<AuthUser> => {
    const {data} = await httpClient.get<AuthUser>('/auth/me', {
      headers: {Authorization: `Bearer ${accessToken}`},
    });

    return data;
  },
};
