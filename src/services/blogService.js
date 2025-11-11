/**
 * blogService.js
 *
 * Service for managing blog posts via API.
 *
 * Data Flow:
 * - Provides methods to list, get, create, update, and remove blog posts using backend API.
 */
import api from './api.js';

export const blogService = {
  /**
   * Fetches a list of blog posts with optional query params.
   */
  list: async (params = {}) => (await api.get('/blog', { params })).data,
  /**
   * Fetches a single blog post by id or slug.
   */
  get: async (idOrSlug) => (await api.get(`/blog/${idOrSlug}`)).data,
  /**
   * Creates a new blog post with the given payload.
   */
  create: async (payload) => (await api.post('/blog', payload)).data,
  /**
   * Updates a blog post by id with the given payload.
   */
  update: async (id, payload) => (await api.put(`/blog/${id}`, payload)).data,
  /**
   * Removes a blog post by id.
   */
  remove: async (id) => (await api.delete(`/blog/${id}`)).data,
};
