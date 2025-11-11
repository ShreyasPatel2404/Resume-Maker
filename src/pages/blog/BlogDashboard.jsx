/**
 * BlogDashboard.jsx
 *
 * Admin dashboard for blog management. Shows stats and overview (placeholder).
 *
 * Data Flow:
 * - Intended for admin tools and content overview (currently static).
 */
import React from 'react';
/**
 * BlogDashboard component
 * Displays blog admin dashboard (currently static content).
 */
export default function BlogDashboard(){
  return (
    <div className="container-pro py-12 animate-fade-up">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold gradient-text">Blog Dashboard</h1>
        <p className="text-[rgb(var(--fg-secondary))]">Admin tools and content overview</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="text-sm text-[rgb(var(--fg-secondary))]">Total Posts</div>
          <div className="text-3xl font-bold gradient-text">—</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-[rgb(var(--fg-secondary))]">Drafts</div>
          <div className="text-3xl font-bold gradient-text">—</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-[rgb(var(--fg-secondary))]">Comments</div>
          <div className="text-3xl font-bold gradient-text">—</div>
        </div>
      </div>
    </div>
  );
}
