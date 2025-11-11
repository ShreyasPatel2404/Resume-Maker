
/**
 * useApi.js
 *
 * Purpose: Custom React hook to expose the configured API instance (axios).
 * Data Flow: Returns the shared API instance for making HTTP requests.
 */

import api from '../services/api.js';

/**
 * useApi
 * @returns {object} - Configured API instance
 */
export default function useApi() {
  return api; // expose configured axios instance
}
