/**
 * resumeService.js
 *
 * Service for managing resume data via API.
 *
 * Data Flow:
 * - Provides methods to list, create, and remove resumes using backend API.
 */
import api from './api.js';

export const resumeService = {
  /**
   * Fetches all resumes for the user.
   */
  list: async () => (await api.get('/resumes')).data,
  /**
   * Creates a new resume with the given payload.
   */
  create: async (payload) => (await api.post('/resumes', payload)).data,
  /**
   * Removes a resume by id.
   */
  remove: async (id) => (await api.delete(`/resumes/${id}`)).data,
};
