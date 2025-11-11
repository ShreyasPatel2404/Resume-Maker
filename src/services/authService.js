/**
 * authService.js
 *
 * Service for user authentication and profile management via API.
 *
 * Data Flow:
 * - Provides methods to login, register, fetch user info, and logout using backend API.
 */
import api from './api.js';

export const authService = {
  /**
   * Logs in a user with the given credentials.
   */
  login: async (credentials) => (await api.post('/auth/login', credentials)).data,
  /**
   * Registers a new user with the given payload.
   */
  register: async (payload) => (await api.post('/auth/register', payload)).data,
  /**
   * Fetches the current authenticated user's info.
   */
  me: async () => (await api.get('/auth/me')).data,
  /**
   * Logs out the current user.
   */
  logout: async () => (await api.post('/auth/logout')).data,
};
