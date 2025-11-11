/**
 * useAuth.js
 *
 * Purpose: Custom React hook for authentication state and actions.
 * Data Flow: Manages user authentication, persists token/user in localStorage, exposes auth state and actions.
 */

import { useState, useEffect } from 'react';
import { authAPI } from '../lib/api';

/**
 * useAuth
 * Handles authentication state, checks auth status, and exposes sign in/out/up actions.
 * @returns {object} authState, signIn, signOut, signUp, updateProfile
 */
export function useAuth() {
  const [authState, setAuthState] = useState({
    user: null,
    isAuthenticated: false,
    loading: true
  });

  useEffect(() => {
    checkAuthStatus();
  }, []);

  /**
   * checkAuthStatus
   * Checks if user is authenticated and updates state accordingly.
   */
  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setAuthState({ user: null, isAuthenticated: false, loading: false });
        return;
      }

      const response = await authAPI.getMe();
      if (response.success) {
        setAuthState({
          user: response.user,
          isAuthenticated: true,
          loading: false
        });
      } else {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setAuthState({ user: null, isAuthenticated: false, loading: false });
      }
    } catch (error) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setAuthState({ user: null, isAuthenticated: false, loading: false });
    }
  };

  const signUp = async (credentials) => {
    try {
      const response = await authAPI.register(credentials);
      if (response.success && response.token) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        setAuthState({
          user: response.user,
          isAuthenticated: true,
          loading: false
        });
      }
      return { data: response, error: null };
    } catch (error) {
      return { 
        data: null, 
        error: { message: error.response?.data?.message || 'Registration failed' }
      };
    }
  };

  const signIn = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      if (response.success && response.token) {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        setAuthState({
          user: response.user,
          isAuthenticated: true,
          loading: false
        });
      }
      return { data: response, error: null };
    } catch (error) {
      return { 
        data: null, 
        error: { message: error.response?.data?.message || 'Login failed' }
      };
    }
  };

  const signOut = async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthState({
      user: null,
      isAuthenticated: false,
      loading: false
    });
    return { error: null };
  };

  const updateProfile = async (updates) => {
    try {
      const response = await authAPI.updateMe(updates);
      if (response.success) {
        const newUser = response.user;
        localStorage.setItem('user', JSON.stringify(newUser));
        setAuthState((prev) => ({ ...prev, user: newUser }));
        return { data: response, error: null };
      }
      return { data: null, error: { message: response.message || 'Update failed' } };
    } catch (error) {
      return { data: null, error: { message: error.response?.data?.message || 'Update failed' } };
    }
  };

  return {
    ...authState,
    signUp,
    signIn,
    signOut,
    updateProfile
  };
}
