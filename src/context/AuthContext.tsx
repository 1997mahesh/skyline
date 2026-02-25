import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthState, User } from '../types';

interface AuthContextType extends AuthState {
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [auth, setAuth] = useState<AuthState>(() => {
    const saved = localStorage.getItem('skyline_auth');
    return saved ? JSON.parse(saved) : { user: null, token: null };
  });

  const login = (token: string, user: User) => {
    const newState = { token, user };
    setAuth(newState);
    localStorage.setItem('skyline_auth', JSON.stringify(newState));
  };

  const logout = () => {
    setAuth({ user: null, token: null });
    localStorage.removeItem('skyline_auth');
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
