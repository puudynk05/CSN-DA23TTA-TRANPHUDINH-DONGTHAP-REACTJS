import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AuthApi } from '../lib/api';
import type { AuthContextValue, User } from '../types';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const USER_KEY = 'dongthap_user';
const TOKEN_KEY = 'dongthap_token';

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const cached = localStorage.getItem(USER_KEY);
    return cached ? JSON.parse(cached) : null;
  });
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_KEY)
  );
  const [loading, setLoading] = useState<boolean>(!!token);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
  }, []);

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const profile = await AuthApi.profile();
        setUser(profile);
        localStorage.setItem(USER_KEY, JSON.stringify(profile));
      } catch (error) {
        console.warn('Phiên đăng nhập đã hết hạn');
        logout();
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
  }, [token, logout]);

  const persist = (payload: User) => {
    setUser(payload);
    localStorage.setItem(USER_KEY, JSON.stringify(payload));
    if (payload.token) {
      setToken(payload.token);
      localStorage.setItem(TOKEN_KEY, payload.token);
    }
  };

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const data = await AuthApi.login({ email, password });
      persist(data);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(
    async (payload: { name: string; email: string; password: string }) => {
      setLoading(true);
      try {
        const data = await AuthApi.register(payload);
        persist(data);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({ user, token, loading, login, register, logout }),
    [user, token, loading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return ctx;
};
