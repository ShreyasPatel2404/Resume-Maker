/**
 * HomePage.jsx
 *
 * Landing page for the application. Shows a hero section and latest blog articles.
 *
 * Data Flow:
 * - Fetches blog posts using useBlog hook.
 * - Displays hero section and passes posts to BlogList component.
 */
import React from 'react';
import useBlog from '../hooks/useBlog.js';
import BlogList from '../components/blog/BlogList.jsx';

/**
 * HomePage component
 * Fetches and displays the latest blog articles and a hero section.
 */
export default function HomePage(){
  const { posts, loading, error, fetchPosts } = useBlog();
  // Fetch blog posts on mount
  React.useEffect(() => { fetchPosts(); }, [fetchPosts]);
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50/50 to-emerald-50/50 section-padding">
        <div className="container-pro text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6 text-balance">
            Welcome to Resume Builder
          </h1>
          <p className="text-xl text-[rgb(var(--fg-secondary))] max-w-2xl mx-auto text-balance mb-8">
            Discover career insights, professional tips, and the latest trends in resume building and job searching.
          </p>
        </div>
      </div>

      {/* Blog Section */}
      <div className="container-pro py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[rgb(var(--fg))] mb-4">Latest Articles</h2>
          <p className="text-[rgb(var(--fg-secondary))] max-w-lg mx-auto">
            Stay updated with the latest career advice, resume tips, and professional insights from our experts.
          </p>
        </div>
        
        {error && (
          <div className="card p-6 mb-8 bg-red-50 border-red-200 text-center">
            <div className="text-red-600 font-medium mb-2">Unable to load articles</div>
            <div className="text-sm text-red-500">{error}</div>
          </div>
        )}
        
        <BlogList posts={posts} loading={loading} />
      </div>
    </div>
  );
}
