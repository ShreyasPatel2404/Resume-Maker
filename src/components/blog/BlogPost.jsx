/**
 * BlogPost.jsx
 *
 * Purpose: Displays a single blog post, loading it by id or slug from the API.
 * Data Flow: Uses useParams to get id/slug, fetches post from API, shows loading/error states.
 */

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogService } from '../../services/blogService.js';
import { useAuth } from '../../hooks/useAuth';

/**
 * BlogPost
 * Fetches and displays a single blog post, with edit option for authors.
 */
export default function BlogPost(){
  const { idOrSlug } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');
  const { isAuthenticated, user } = useAuth();
  useEffect(() => {
    /**
     * Loads the blog post from the API by id or slug.
     */
    const load = async () => {
      try {
        const res = await blogService.get(idOrSlug);
        setPost(res.data);
      } catch (e) { setError(e?.response?.data?.message || 'Failed to load post'); }
    };
    load();
  }, [idOrSlug]);

  if (error) return (
    <div className="card p-4 bg-red-50 border-red-200 text-red-700 max-w-3xl mx-auto">{error}</div>
  );

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto card p-6">
        <div className="h-8 w-2/3 skeleton rounded mb-4"></div>
        <div className="h-4 w-full skeleton rounded mb-2"></div>
        <div className="h-4 w-5/6 skeleton rounded mb-2"></div>
        <div className="h-4 w-4/6 skeleton rounded"></div>
      </div>
    );
  }

  const canEdit = isAuthenticated && (user?.id === (post.authorId || post.author?._id));
  const createdAt = post.createdAt ? new Date(post.createdAt).toLocaleDateString() : '';

  return (
    <article className="max-w-3xl mx-auto card p-8">
      <div className="flex items-start justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold gradient-text mb-2">{post.title}</h1>
          <div className="text-sm text-[rgb(var(--muted))]">{createdAt}</div>
        </div>
        {canEdit && (
          <Link to={`/blog/edit/${post._id || post.id}`} className="btn-secondary px-4 py-2 text-sm">Edit</Link>
        )}
      </div>
      <div className="leading-relaxed text-[rgb(var(--fg))]" dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}
