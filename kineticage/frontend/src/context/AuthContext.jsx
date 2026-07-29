import { createContext, useState, useEffect, useCallback } from 'react';
import { loginUser, registerUser } from '../services/authService';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('kineticage_user');
    const token = localStorage.getItem('kineticage_token');
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (credentials) => {
    const data = await loginUser(credentials);
    localStorage.setItem('kineticage_token', data.token);
    localStorage.setItem('kineticage_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }, []);

  const register = useCallback(async (payload) => {
    const data = await registerUser(payload);
    localStorage.setItem('kineticage_token', data.token);
    localStorage.setItem('kineticage_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('kineticage_token');
    localStorage.removeItem('kineticage_user');
    setUser(null);
  }, []);

  const updateUserInStorage = useCallback((updatedUser) => {
    localStorage.setItem('kineticage_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUserInStorage, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};
