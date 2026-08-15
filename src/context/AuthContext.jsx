import { createContext, useContext, useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { authAPI } from '../services/endpoints';

const AuthContext = createContext(null);
const INACTIVITY_MS = 30 * 60 * 1000;
const WARNING_MS = 5 * 60 * 1000;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);
  const timerRef = useRef(null);
  const warningRef = useRef(null);

  const clearSession = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setUser(null);
    setShowTimeoutWarning(false);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authAPI.logout();
    } catch {
      /* ignore */
    }
    clearSession();
  }, [clearSession]);

  const resetInactivityTimer = useCallback(() => {
    if (!user) return;
    setShowTimeoutWarning(false);
    clearTimeout(timerRef.current);
    clearTimeout(warningRef.current);
    warningRef.current = setTimeout(() => setShowTimeoutWarning(true), INACTIVITY_MS - WARNING_MS);
    timerRef.current = setTimeout(() => {
      logout();
    }, INACTIVITY_MS);
  }, [user, logout]);

  useEffect(() => {
    const verify = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await authAPI.verify();
        setUser(data.data.user);
        localStorage.setItem('user', JSON.stringify(data.data.user));
      } catch {
        clearSession();
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, [clearSession]);

  useEffect(() => {
    if (!user) return undefined;
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    events.forEach((e) => window.addEventListener(e, resetInactivityTimer));
    resetInactivityTimer();
    return () => {
      events.forEach((e) => window.removeEventListener(e, resetInactivityTimer));
      clearTimeout(timerRef.current);
      clearTimeout(warningRef.current);
    };
  }, [user, resetInactivityTimer]);

  const login = async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    localStorage.setItem('accessToken', data.data.accessToken);
    localStorage.setItem('refreshToken', data.data.refreshToken);
    localStorage.setItem('user', JSON.stringify(data.data.user));
    setUser(data.data.user);
    return data.data.user;
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      logout,
      showTimeoutWarning,
      resetInactivityTimer,
      isSuperAdmin: user?.role === 'super_admin',
      isAdmin: ['super_admin', 'admin'].includes(user?.role),
      isTreasurer: user?.role === 'treasurer',
    }),
    [user, loading, logout, showTimeoutWarning, resetInactivityTimer]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
