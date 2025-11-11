/**
 * BlogCreatePage.jsx
 *
 * Page for creating a new blog post. Handles form state and submission.
 *
 * Data Flow:
 * - Uses blogService to create a new post.
 * - Navigates to the new post on success.
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { blogService } from '../../services/blogService.js';

/**
 * BlogCreatePage component
 * Handles form state and submission for creating a new blog post.
 */
export default function BlogCreatePage(){
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState('');
  const navigate = useNavigate();

  /**
   * Handles form submission to create a new blog post.
   */
  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const res = await blogService.create({ title, content, isPublished: true });
      const post = res.data || res;
      const slugOrId = post.slug || post._id || post.id;
      navigate(`/blog/${slugOrId}`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create post');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold gradient-text">Create Post</h1>
        <p className="text-[rgb(var(--fg-secondary))]">Share your insights with the community</p>
      </div>
      {error && <div className="card p-4 mb-4 bg-red-50 border-red-200 text-red-700">{error}</div>}
      <form onSubmit={onSubmit} className="card p-6 space-y-4">
        <input
          className="w-full border-[rgb(var(--border))] bg-[rgb(var(--card))] rounded-md px-3 py-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full border-[rgb(var(--border))] bg-[rgb(var(--card))] rounded-md px-3 py-2 h-64"
          placeholder="Write your content here (HTML supported)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <div className="flex gap-3 justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary px-6 py-2 disabled:opacity-50"
          >
            {saving ? 'Publishing...' : 'Publish'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="btn-secondary px-6 py-2"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
