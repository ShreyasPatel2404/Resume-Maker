
/**
 * BlogList.jsx
 *
 * Purpose: Displays a list of blog posts as cards, with loading and empty states.
 * Data Flow: Receives posts and loading state as props, renders BlogCard for each post.
 */

import React from 'react';
import BlogCard from './BlogCard.jsx';

/**
 * BlogList
 * Renders a grid of BlogCard components for each post, with skeletons for loading.
 * @param {array} posts - List of blog posts
 * @param {boolean} loading - Loading state
 */
export default function BlogList({ posts = [], loading }){
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card p-6">
            <div className="h-6 w-2/3 skeleton rounded mb-3"></div>
            <div className="h-4 w-full skeleton rounded mb-2"></div>
            <div className="h-4 w-5/6 skeleton rounded mb-2"></div>
            <div className="h-4 w-4/6 skeleton rounded"></div>
          </div>
        ))}
      </div>
    );
  }
  if (!posts.length) return <p className="text-[rgb(var(--fg-secondary))]">No posts yet.</p>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {posts.map(p => <BlogCard key={p._id || p.id} post={p} />)}
    </div>
  );
}
