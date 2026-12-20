import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkSession = useCallback(async () => {
    try {
      const data = await authService.getCurrentUser();
      setUser(data.user || data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
    const handleUnauthorized = () => setUser(null);
    window.addEventListener('hb:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('hb:unauthorized', handleUnauthorized);
  }, [checkSession]);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    const authenticatedUser = data.user || data;
    setUser(authenticatedUser);
    return authenticatedUser;
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    if (data.user) setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, login, register, logout, checkSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
