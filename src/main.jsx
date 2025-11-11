/**
 * main.jsx
 *
 * Entry point for the React application. Sets up routing, context providers, and renders the main layout.
 *
 * Data Flow:
 * - Provides Theme and Auth context to the entire app.
 * - Handles routing for all main pages (dashboard, blog, resume, auth, etc.).
 * - Renders Header and Footer on all pages.
 * - Uses React Router for navigation and route protection.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import App from './App';
import './index.css';
import Header from './components/common/Header.jsx';
import Footer from './components/common/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import BlogHomePage from './pages/blog/BlogHomePage.jsx';
import BlogPostPage from './pages/blog/BlogPostPage.jsx';
import ResumeBuilderPage from './pages/ResumeBuilderPage.jsx';
import BlogCreatePage from './pages/blog/BlogCreatePage.jsx';
import BlogEditPage from './pages/blog/BlogEditPage.jsx';
import BlogDashboard from './pages/blog/BlogDashboard.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import AuthPage from './pages/AuthPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

// Mounts the React app to the DOM and sets up providers and routes
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  {/* BrowserRouter provides routing for the SPA */}
  <BrowserRouter>
  {/* ThemeProvider supplies theme context (light/dark) */}
  <ThemeProvider>
  {/* AuthProvider supplies authentication context */}
  <AuthProvider>
          {/* Header is shown on all pages */}
          <Header />
          {/* Define all app routes here */}
          <Routes>
            {/* Dashboard is the default route */}
            <Route path="/" element={<DashboardPage />} />
          {/* Redirect /dashboard to / */}
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          {/* Resume builder main app */}
          <Route path="/resume" element={<App />} />
          {/* Blog home page */}
          <Route path="/blog" element={<BlogHomePage />} />
          {/* Protected blog create page */}
          <Route path="/blog/create" element={<ProtectedRoute><BlogCreatePage /></ProtectedRoute>} />
          {/* Protected blog edit page */}
          <Route path="/blog/edit/:id" element={<ProtectedRoute><BlogEditPage /></ProtectedRoute>} />
          {/* Protected blog dashboard */}
          <Route path="/blog/dashboard" element={<ProtectedRoute><BlogDashboard /></ProtectedRoute>} />
          {/* Blog post details page */}
          <Route path="/blog/:idOrSlug" element={<BlogPostPage />} />
          {/* Protected user profile page */}
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          {/* Sign in page */}
          <Route path="/signin" element={<AuthPage mode="signin" />} />
          {/* Sign up page */}
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          {/* About page */}
          <Route path="/about" element={<AboutPage />} />
          {/* Contact page */}
          <Route path="/contact" element={<ContactPage />} />
          {/* Privacy policy page */}
          <Route path="/privacy" element={<PrivacyPage />} />
          {/* 404 not found page for unmatched routes */}
          <Route path="*" element={<NotFoundPage />} />
  </Routes>
          {/* Footer is shown on all pages */}
          <Footer />
  </AuthProvider>
  </ThemeProvider>
  </BrowserRouter>
  </React.StrictMode>
);
