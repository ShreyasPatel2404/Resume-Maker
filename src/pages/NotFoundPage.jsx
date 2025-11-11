/**
 * NotFoundPage.jsx
 *
 * 404 page for unmatched routes.
 *
 * Data Flow:
 * - Static content for navigation when a page is not found.
 */
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * NotFoundPage component
 * Displays a 404 error and navigation options.
 */
export default function NotFoundPage(){
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center animate-fade-up px-6">
        <div className="text-8xl font-extrabold gradient-text mb-4">404</div>
        <h1 className="text-2xl font-bold text-[rgb(var(--fg))] mb-2">Page Not Found</h1>
        <p className="text-[rgb(var(--fg-secondary))] mb-6">The page you are looking for doesn’t exist or has been moved.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/" className="btn-primary px-6 py-3">Go Home</Link>
          <Link to="/blog" className="btn-secondary px-6 py-3">Visit Blog</Link>
        </div>
      </div>
    </div>
  );
}
