import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // allow cookies for auth
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  register: async (credentials) => {
    const response = await api.post('/auth/register', credentials);
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  updateMe: async (payload) => {
    const response = await api.put('/auth/me', payload);
    return response.data;
  }
};

// Resume API
export const resumeAPI = {
  getResumes: async () => {
    const response = await api.get('/resumes');
    return response.data;
  },

  getResume: async (id) => {
    const response = await api.get(`/resumes/${id}`);
    return response.data;
  },

  saveResume: async (resumeData) => {
    const response = await api.post('/resumes', resumeData);
    return response.data;
  },

  deleteResume: async (id) => {
    const response = await api.delete(`/resumes/${id}`);
    return response.data;
  },

  addSection: async (id, payload) => {
    const response = await api.post(`/resumes/${id}/sections`, payload);
    return response.data;
  },

  setSectionOrder: async (id, orderedKeys) => {
    const response = await api.put(`/resumes/${id}/sections/order`, { orderedKeys });
    return response.data;
  }
};

export default api;
