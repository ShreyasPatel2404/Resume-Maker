
/**
 * useBlog.js
 *
 * Purpose: Custom React hook to fetch and manage blog posts state.
 * Data Flow: Fetches blog posts from service, exposes posts, loading, error, and fetchPosts function.
 */

import { useEffect, useState, useCallback } from 'react';
import { blogService } from '../services/blogService.js';

/**
 * useBlog
 * @returns {object} posts, loading, error, fetchPosts
 */
export default function useBlog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /**
   * fetchPosts
   * Fetches blog posts from the API and updates state.
   * @param {object} params - Query params for fetching posts
   */
  const fetchPosts = useCallback(async (params = {}) => {
    setLoading(true);
    setError('');
    try {
      const res = await blogService.list(params);
      setPosts(res.data || []);
    } catch (e) {
      setError(e?.response?.data?.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, []);

  return { posts, loading, error, fetchPosts };
}
