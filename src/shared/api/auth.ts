import { apiClient } from './client';
import type { LoginRequest, LoginResponse } from './types';

export const authApi = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    return apiClient.post('auth/login', { json: data }).json<LoginResponse>();
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      document.cookie = 'auth_token=; path=/; max-age=0';
      document.cookie = 'user=; path=/; max-age=0';

      window.dispatchEvent(new Event('auth-change'));
    }
  },

  getStoredToken: (): string | null => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('accessToken');
    }
    return null;
  },

  getStoredUser: (): LoginResponse['user'] | null => {
    if (typeof window !== 'undefined') {
      const user = localStorage.getItem('user');
      return user ? JSON.parse(user) : null;
    }
    return null;
  },

  storeAuth: (data: LoginResponse) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('user', JSON.stringify(data.user));
      document.cookie = `auth_token=${data.accessToken}; path=/; max-age=604800`;
      document.cookie = `user=${encodeURIComponent(JSON.stringify(data.user))}; path=/; max-age=604800`;

      window.dispatchEvent(new Event('auth-change'));
    }
  },
};
