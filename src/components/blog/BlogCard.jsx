
/**
 * BlogCard.jsx
 *
 * Purpose: Displays a summary card for a single blog post, including title, snippet, and edit link if permitted.
 * Data Flow: Receives a post object as prop, uses auth context to determine edit permissions.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

/**
 * BlogCard
 * Renders a clickable card for a blog post with title, snippet, and edit option for authors.
 * @param {object} post - Blog post data
 */
export default function BlogCard({ post }){
  const { isAuthenticated, user } = useAuth();
  const canEdit = isAuthenticated && (user?.id === (post.authorId || post.author?._id));
  const snippet = (post.content || '').replace(/<[^>]+>/g, '').slice(0, 160);
  const href = `/blog/${post.slug || post._id || post.id}`;
  return (
    <Link to={href} className="card-interactive p-6 block group">
      <h3 className="text-xl font-bold text-[rgb(var(--fg))] mb-2 group-hover:gradient-text">
        {post.title}
      </h3>
      <p className="text-sm text-[rgb(var(--fg-secondary))] line-clamp-3">{snippet}...</p>
      <div className="mt-3 flex items-center justify-between text-xs text-[rgb(var(--muted))]">
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        {canEdit && (
          <Link to={`/blog/edit/${post._id || post.id}`} className="text-blue-600 hover:underline" onClick={(e) => e.stopPropagation()}>
            Edit
          </Link>
        )}
      </div>
    </Link>
  );
}
