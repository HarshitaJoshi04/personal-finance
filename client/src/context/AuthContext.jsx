import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/api.js';

const AuthContext = createContext();

// Provider component to wrap around children components
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in by scanning local storage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('userInfo');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Handle Login function
  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await authService.login(email, password);
      const userData = response.data;
      setUser(userData);
      localStorage.setItem('userInfo', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      const message = error.response?.data?.message || 'Login failed. Please try again.';
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Handle Register function
  const register = async (name, email, password) => {
    setLoading(true);
    try {
      const response = await authService.register(name, email, password);
      const userData = response.data;
      setUser(userData);
      localStorage.setItem('userInfo', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  // Handle Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
  };

  // Refresh user data (e.g. after profile updates)
  const refreshUser = (updatedUserData) => {
    // Keep the token if it isn't returned in the update
    const currentUser = JSON.parse(localStorage.getItem('userInfo')) || {};
    const mergedUser = { ...currentUser, ...updatedUserData };
    setUser(mergedUser);
    localStorage.setItem('userInfo', JSON.stringify(mergedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to consume AuthContext easily inside pages/components
export const useAuth = () => useContext(AuthContext);
