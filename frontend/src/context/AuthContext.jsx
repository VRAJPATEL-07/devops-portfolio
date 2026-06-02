import { createContext, useContext, useEffect, useState } from 'react';
import api, { setAuthToken } from '../lib/api';

const AUTH_STORAGE_KEY = 'vraj-portfolio-admin-token';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(AUTH_STORAGE_KEY));

  useEffect(() => {
    setAuthToken(token);

    if (token) {
      localStorage.setItem(AUTH_STORAGE_KEY, token);
      return;
    }

    localStorage.removeItem(AUTH_STORAGE_KEY);
  }, [token]);

  const login = async ({ email, password }) => {
    const { data } = await api.post('/auth/login', { email, password });
    setToken(data.token);
    return data;
  };

  const logout = () => {
    setToken(null);
  };

  const value = {
    token,
    isAuthenticated: Boolean(token),
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}