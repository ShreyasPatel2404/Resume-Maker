/**
 * Sidebar.jsx
 *
 * Sidebar navigation for main app sections.
 *
 * Data Flow:
 * - Provides navigation links to main app pages.
 */
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Sidebar component
 * Renders navigation links for the sidebar.
 */
export default function Sidebar(){
  return (
    <aside className="bg-white border rounded p-4 w-64">
      <nav className="flex flex-col gap-2 text-sm">
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        <Link to="/resume" className="hover:underline">Resume Builder</Link>
        <Link to="/blog" className="hover:underline">Blog</Link>
        <Link to="/settings" className="hover:underline">Settings</Link>
      </nav>
    </aside>
  );
}
