/**
 * AuthPage.jsx
 *
 * Authentication page for sign in and sign up.
 *
 * Data Flow:
 * - Uses useAuth context to manage authentication state.
 * - Handles redirect after authentication.
 */
import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import AuthModal from '../components/AuthModal';

/**
 * AuthPage component
 * Handles authentication and redirect logic.
 */
export default function AuthPage({ mode = 'signin' }) {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the redirect path from state (where user was trying to go before auth)
  // Default to dashboard for general authentication, or resume if coming from a specific place
  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    // If user is already authenticated, redirect them
    if (isAuthenticated && !loading) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, loading, navigate, from]);

  // Show loading while checking auth status
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-[rgb(var(--fg-secondary))]">Loading...</p>
        </div>
      </div>
    );
  }

  // If user is authenticated, redirect them (this is a backup)
  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  /**
   * Handles closing the auth modal and navigation.
   */
  const handleClose = () => {
    // If user closes auth modal, go back to home
    navigate('/', { replace: true });
  };

  const handleAuthSuccess = () => {
    // After successful auth, redirect to intended destination
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen animate-fade-in">
      <AuthModal 
        isOpen={true} 
        mode={mode}
        onClose={handleClose}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}