'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { saveToken, removeToken } from '@/lib/auth';
import { AuthContextType } from '@/types';

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children, initialAuth = false }: { children: React.ReactNode; initialAuth?: boolean }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuth);

  const login = useCallback((token: string) => {
    saveToken(token);
    document.cookie = `token=${token}; path=/`;
    setIsAuthenticated(true);
    router.push('/feeds');
  }, [router]);

  const logout = useCallback(async () => {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {});
    removeToken();
    setIsAuthenticated(false);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
