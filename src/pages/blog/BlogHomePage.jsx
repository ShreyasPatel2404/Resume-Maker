/**
 * BlogHomePage.jsx
 *
 * Main blog landing page. Shows a list of blog posts and a hero section.
 *
 * Data Flow:
 * - Fetches blog posts using useBlog hook.
 * - Shows 'New Post' button if authenticated.
 * - Passes posts to BlogList for rendering.
 */
import React from 'react';
import BlogList from '../../components/blog/BlogList.jsx';
import useBlog from '../../hooks/useBlog.js';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';

/**
 * BlogHomePage component
 * Fetches and displays blog posts and hero section.
 */
export default function BlogHomePage(){
  const { posts, loading, error, fetchPosts } = useBlog();
  const { isAuthenticated } = useAuth();
  // Fetch blog posts on mount
  React.useEffect(() => { fetchPosts(); }, [fetchPosts]);
  return (
    <div className="min-h-screen animate-fade-up">
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-50/60 to-emerald-50/60 border-b border-[rgb(var(--border))]/60">
        <div className="container-pro py-12 flex items-center justify-between gap-6 flex-wrap">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">Blog</h1>
            <p className="text-[rgb(var(--fg-secondary))]">Insights, tips, and stories to grow your career</p>
          </div>
          {isAuthenticated && (
            <Link to="/blog/create" className="btn-primary px-6 py-3">New Post</Link>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="container-pro py-12">
        {error && (
          <div className="card p-6 mb-8 bg-red-50 border-red-200 text-center">
            <div className="text-red-600 font-medium mb-2">Unable to load posts</div>
            <div className="text-sm text-red-500">{error}</div>
          </div>
        )}
        <BlogList posts={posts} loading={loading} />
      </div>
    </div>
  );
}
