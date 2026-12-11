import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { authService } from '../services/authService';
import { userService } from '../services/userService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [authLoading, setAuthLoading] = useState(false);
  const [sessionExpiredNotice, setSessionExpiredNotice] = useState(false);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  useEffect(() => {
    const handleSessionExpired = () => {
      authService.logout();
      setUser(null);
      setSessionExpiredNotice(true);
    };

    window.addEventListener('vybe:session-expired', handleSessionExpired);
    return () => window.removeEventListener('vybe:session-expired', handleSessionExpired);
  }, []);

  const login = useCallback(async (credentials) => {
    setAuthLoading(true);
    try {
      const loggedInUser = await authService.login(credentials);
      setSessionExpiredNotice(false);
      setUser(loggedInUser);
      return loggedInUser;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setAuthLoading(true);
    try {
      const newUser = await authService.register(payload);
      setSessionExpiredNotice(false);
      setUser(newUser);
      return newUser;
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const updateProfile = useCallback(async (updates) => {
    const updatedUser = await userService.updateProfile(updates);
    setUser(updatedUser);
    return updatedUser;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        authLoading,
        sessionExpiredNotice,
        clearSessionExpiredNotice: () => setSessionExpiredNotice(false),
        login,
        register,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
