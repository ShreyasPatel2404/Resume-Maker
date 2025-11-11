/**
 * AuthContext – app-wide readonly auth snapshot for lightweight consumers
 * - useAuth hook handles mutations; this context provides quick access to user/isAuthenticated/loading
 */
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../lib/api';

const AuthContext = createContext(null);
export function AuthProvider({ children }){
  const [state, setState] = useState({ user: null, isAuthenticated: false, loading: true });

  useEffect(() => { (async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return setState({ user: null, isAuthenticated: false, loading: false });
      const res = await authAPI.getMe();
      if (res.success) setState({ user: res.user, isAuthenticated: true, loading: false });
      else setState({ user: null, isAuthenticated: false, loading: false });
    } catch { setState({ user: null, isAuthenticated: false, loading: false }); }
  })(); }, []);

  return (
    <AuthContext.Provider value={state}>
      {children}
    </AuthContext.Provider>
  );
}
export function useAuthContext(){ return useContext(AuthContext); }
