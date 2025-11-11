/**
 * BlogEditPage.jsx
 *
 * Page for editing an existing blog post. Loads post data and handles update/delete.
 *
 * Data Flow:
 * - Fetches post by id using blogService.
 * - Updates or deletes post and navigates accordingly.
 */
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { blogService } from '../../services/blogService.js';

/**
 * BlogEditPage component
 * Loads, edits, and updates a blog post by id.
 */
export default function BlogEditPage(){
  const { id } = useParams();
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState('');
  const navigate = useNavigate();

  // Load post data on mount
  React.useEffect(() => {
    (async () => {
      try {
        const res = await blogService.get(id);
        const post = res.data || res;
        setTitle(post.title || '');
        setContent(post.content || '');
      } catch (e) {
        setError(e?.response?.data?.message || 'Failed to load post');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  /**
   * Handles form submission to update the blog post.
   */
  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const res = await blogService.update(id, { title, content });
      const post = res.data || res;
      const slugOrId = post.slug || post._id || post.id;
      navigate(`/blog/${slugOrId}`);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to update post');
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!confirm('Delete this post?')) return;
    try {
      await blogService.remove(id);
      navigate('/blog');
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to delete post');
    }
  };

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-12 text-[rgb(var(--fg-secondary))]">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold gradient-text">Edit Post</h1>
        <button onClick={onDelete} className="btn-ghost px-3 py-2 text-red-600 hover:bg-red-50">Delete</button>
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
          placeholder="Content (HTML supported)"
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
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn-secondary px-6 py-2"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
