/**
 * ThemeToggle.jsx
 *
 * Button for toggling between light and dark themes.
 *
 * Data Flow:
 * - Uses ThemeContext to toggle theme.
 */
import React from 'react';
import { useTheme } from '../../contexts/ThemeContext.jsx';
import { Sun, Moon } from 'lucide-react';

/**
 * ThemeToggle component
 * Toggles between light and dark themes.
 */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className={`btn-secondary px-3 py-2 rounded-xl flex items-center gap-2 ${className}`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      <span className="hidden sm:inline text-sm">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}
