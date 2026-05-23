import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type {AuthUser, IAuthRepository} from '../types';
import {storage} from '../../infrastructure/storage';

interface AuthContextValue {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  authError: string | null;
  isRestoringSession: boolean;
  login: (
    username: string,
    password: string,
    remember: boolean,
  ) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
  repository: IAuthRepository;
}

export function AuthProvider({children, repository}: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isRestoringSession, setIsRestoringSession] = useState(true);

  const login = useCallback(
    async (username: string, password: string, remember: boolean) => {
      setAuthError(null);
      try {
        const authUser = await repository.login(username, password);
        setUser(authUser);
        setAccessToken(authUser.accessToken);
        if (remember) {
          await storage.saveSession(
            authUser,
            authUser.accessToken,
            authUser.refreshToken,
          );
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Error al iniciar sesión';
        setAuthError(message);
        throw err;
      }
    },
    [repository],
  );

  const logout = useCallback(async () => {
    setUser(null);
    setAccessToken(null);
    setAuthError(null);
    await storage.clearSession();
  }, []);

  const restoreSession = useCallback(async () => {
    setIsRestoringSession(true);
    try {
      const {user: storedUser, accessToken: storedToken} =
        await storage.getSession();
      if (storedUser && storedToken) {
        const freshUser = await repository.getMe(storedToken);
        setUser(freshUser);
        setAccessToken(storedToken);
      }
    } catch {
      await storage.clearSession();
    } finally {
      setIsRestoringSession(false);
    }
  }, [repository]);

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        isAuthenticated: !!user,
        authError,
        isRestoringSession,
        login,
        logout,
        restoreSession,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
