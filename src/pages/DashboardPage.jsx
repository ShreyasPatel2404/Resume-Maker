/**
 * DashboardPage.jsx
 *
 * Main dashboard for authenticated and guest users. Shows welcome message and navigation.
 *
 * Data Flow:
 * - Uses useAuth to get user info and authentication state.
 * - Handles sign out and navigation.
 */
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FileText, PenTool, User, LogOut } from 'lucide-react';

/**
 * DashboardPage component
 * Displays a hero section and navigation for the user dashboard.
 */
export default function DashboardPage() {
  const { user, isAuthenticated, signOut } = useAuth();
  const navigate = useNavigate();

  /**
   * Handles user sign out and redirects to home page.
   */
  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen">
      <div className="container-pro py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="relative inline-block mb-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
              {isAuthenticated ? (
                <>
                  Welcome back,{' '}
                  <span className="gradient-text">
                    {user?.fullName?.split(' ')[0] || user?.email?.split('@')[0]}!
                  </span>
                </>
              ) : (
                <>
                  Welcome to{' '}
                  <span className="gradient-text">Resume Builder</span>
                </>
              )}
            </h1>
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 rounded-full blur-xl"></div>
          </div>
          
          <p className="text-xl text-[rgb(var(--fg-secondary))] max-w-2xl mx-auto text-balance mb-8">
            {isAuthenticated
              ? 'Ready to take the next step in your career? Choose what you\'d like to work on today.'
              : 'Create professional resumes, share your thoughts on our blog, and build your career with confidence.'}
          </p>

          {/* Quick Actions */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="btn-secondary px-6 py-3">
                  <User size={18} className="mr-2" />
                  My Profile
                </Link>
                <button onClick={handleSignOut} className="btn-ghost px-6 py-3 text-red-600 hover:bg-red-50">
                  <LogOut size={18} className="mr-2" />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" className="btn-primary px-8 py-3 text-lg">
                  Get Started
                </Link>
                <Link to="/resume" className="btn-secondary px-6 py-3">
                  Try Demo
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Resume Builder */}
          <Link to="/resume" className="card-interactive p-8 group">
            <div className="flex items-center justify-between mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100">
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-6 h-6 rounded-full bg-blue-500"></div>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-[rgb(var(--fg))] mb-3 group-hover:gradient-text transition-all">
              Resume Builder
            </h3>
            <p className="text-[rgb(var(--fg-secondary))] leading-relaxed mb-4">
              Create stunning, professional resumes with our intuitive drag-and-drop builder. Choose from multiple templates and export to PDF.
            </p>
            <div className="flex items-center gap-2">
              <span className="badge">Professional</span>
              <span className="badge">PDF Export</span>
            </div>
          </Link>

          {/* Blog Platform */}
          <Link to="/blog" className="card-interactive p-8 group">
            <div className="flex items-center justify-between mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100">
                <PenTool className="h-8 w-8 text-emerald-600" />
              </div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-6 h-6 rounded-full bg-emerald-500"></div>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-[rgb(var(--fg))] mb-3 group-hover:gradient-text transition-all">
              Career Blog
            </h3>
            <p className="text-[rgb(var(--fg-secondary))] leading-relaxed mb-4">
              Share your career insights, read expert advice, and connect with professionals. Build your personal brand through writing.
            </p>
            <div className="flex items-center gap-2">
              <span className="badge">Community</span>
              <span className="badge">Insights</span>
            </div>
          </Link>

          {/* Profile Management */}
          <Link 
            to={isAuthenticated ? "/profile" : "/signin"} 
            className="card-interactive p-8 group"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100">
                <User className="h-8 w-8 text-purple-600" />
              </div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/10 to-purple-600/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <div className="w-6 h-6 rounded-full bg-purple-500"></div>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-[rgb(var(--fg))] mb-3 group-hover:gradient-text transition-all">
              {isAuthenticated ? 'My Profile' : 'Create Account'}
            </h3>
            <p className="text-[rgb(var(--fg-secondary))] leading-relaxed mb-4">
              {isAuthenticated 
                ? 'Manage your account settings, view your resume history, and customize your experience.'
                : 'Sign up to save your resumes, sync across devices, and access premium features.'}
            </p>
            <div className="flex items-center gap-2">
              <span className="badge">{isAuthenticated ? 'Settings' : 'Sign Up'}</span>
              <span className="badge">{isAuthenticated ? 'History' : 'Free'}</span>
            </div>
          </Link>
        </div>

        {/* Stats Section */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-bold text-[rgb(var(--fg))] mb-8">Join thousands of successful job seekers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="text-3xl font-bold gradient-text mb-2">10,000+</div>
              <div className="text-[rgb(var(--fg-secondary))]">Resumes Created</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold gradient-text mb-2">95%</div>
              <div className="text-[rgb(var(--fg-secondary))]">Success Rate</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
              <div className="text-[rgb(var(--fg-secondary))]">Available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
