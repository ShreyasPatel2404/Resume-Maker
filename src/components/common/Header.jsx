import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Menu, X, User, LogOut } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  const { isAuthenticated, user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
    setMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/resume', label: 'Resume Builder' },
    { to: '/blog', label: 'Blog' },
    ...(isAuthenticated ? [{ to: '/profile', label: 'Profile' }] : [])
  ];

  return (
    <header className="bg-[rgb(var(--card))]/80 backdrop-blur-xl border-b border-[rgb(var(--border))]/60 sticky top-0 z-50 shadow-sm">
      <div className="container-pro">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 shadow-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 opacity-20 blur-sm group-hover:opacity-40 transition-opacity"></div>
            </div>
            <span className="font-bold text-xl gradient-text group-hover:scale-105 transition-transform">Resume Builder</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActivePath(to)
                    ? 'bg-gradient-to-r from-blue-500/10 to-emerald-500/10 text-blue-600 border border-blue-200/50'
                    : 'text-[rgb(var(--fg-secondary))] hover:text-[rgb(var(--fg))] hover:bg-[rgb(var(--card-secondary))]'
                }`}
              >
                {label}
              </Link>
            ))}

            {/* User Section */}
            <div className="flex items-center gap-3 ml-4">
              <ThemeToggle />
              {isAuthenticated ? (
                <>
                  <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgb(var(--card-secondary))]">
                    <User size={14} className="text-[rgb(var(--muted))]" />
                    <span className="text-sm font-medium text-[rgb(var(--fg-secondary))] truncate max-w-24">
                      {user?.fullName?.split(' ')[0] || user?.email?.split('@')[0]}
                    </span>
                  </div>
                  <button 
                    onClick={handleSignOut}
                    className="btn-secondary px-4 py-2 text-sm flex items-center gap-2 hover:text-red-600"
                  >
                    <LogOut size={14} />
                    <span className="hidden sm:inline">Sign Out</span>
                  </button>
                </>
              ) : (
                <Link to="/signin" className="btn-primary px-6 py-2 text-sm">
                  Sign In
                </Link>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[rgb(var(--fg-secondary))] hover:bg-[rgb(var(--card-secondary))] transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[rgb(var(--border))]/60 py-4">
            <div className="flex flex-col space-y-2">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActivePath(to)
                      ? 'bg-gradient-to-r from-blue-500/10 to-emerald-500/10 text-blue-600'
                      : 'text-[rgb(var(--fg-secondary))] hover:text-[rgb(var(--fg))] hover:bg-[rgb(var(--card-secondary))]'
                  }`}
                >
                  {label}
                </Link>
              ))}
              
              <div className="pt-3 border-t border-[rgb(var(--border))]/60 mt-3">
                <div className="px-4 pb-3">
                  <ThemeToggle className="w-full justify-center" />
                </div>
                {isAuthenticated ? (
                  <>
                    <div className="px-4 py-2 text-sm text-[rgb(var(--muted))]">
                      Signed in as {user?.fullName || user?.email}
                    </div>
                    <button 
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link 
                    to="/signin" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-primary w-full justify-center py-3"
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
