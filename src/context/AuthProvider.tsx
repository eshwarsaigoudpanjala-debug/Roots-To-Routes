'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type AppUser = {
  name: string;
  mobile: string;
  capCode: string;
  role: 'user' | 'admin';
  points: number;
};

type AuthContextValue = {
  user: AppUser | null;
  isReady: boolean;
  login: (user: Omit<AppUser, 'role' | 'points'>) => void;
  logout: () => void;
};

const STORAGE_KEY = 'roots-to-routes-user';
const REFRESH_LOGOUT_KEY = 'roots-refresh-logout';
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem(REFRESH_LOGOUT_KEY) === 'true') {
      window.localStorage.removeItem(STORAGE_KEY);
      window.sessionStorage.removeItem(REFRESH_LOGOUT_KEY);
      setUser(null);
      setIsReady(true);
      return;
    }

    const savedUser = window.localStorage.getItem(STORAGE_KEY);
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!user) return;

    const warnBeforeRefresh = (event: BeforeUnloadEvent) => {
      window.sessionStorage.setItem(REFRESH_LOGOUT_KEY, 'true');
      event.preventDefault();
      event.returnValue = 'Refreshing this page will log you out of Roots to Routes.';
      return event.returnValue;
    };

    window.addEventListener('beforeunload', warnBeforeRefresh);
    return () => window.removeEventListener('beforeunload', warnBeforeRefresh);
  }, [user]);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isReady,
    login: (payload) => {
      const nextUser: AppUser = {
        ...payload,
        role: payload.capCode.trim().toUpperCase() === 'ADMIN' ? 'admin' : 'user',
        points: 0,
      };
      window.sessionStorage.removeItem(REFRESH_LOGOUT_KEY);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
      setUser(nextUser);
    },
    logout: () => {
      window.sessionStorage.removeItem(REFRESH_LOGOUT_KEY);
      window.localStorage.removeItem(STORAGE_KEY);
      setUser(null);
    },
  }), [isReady, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAppAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAppAuth must be used within AuthProvider');
  return context;
}

export default AuthProvider;
