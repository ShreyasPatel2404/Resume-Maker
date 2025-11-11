/**
 * api.js
 *
 * Axios instance and interceptors for API requests.
 *
 * Data Flow:
 * - Used by all services to make HTTP requests to the backend API.
 */
import axios from 'axios';

// Base URL for API requests, configurable via environment variable
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to requests if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 errors by clearing local storage
api.interceptors.response.use(
  (r) => r,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export default api;
