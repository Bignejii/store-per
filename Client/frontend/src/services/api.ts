import axios from 'axios';
import type { AxiosResponse, AxiosError } from 'axios';

// Environment-based API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth tokens if needed
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Clear invalid token
      localStorage.removeItem('adminToken');
      // Redirect to login if needed
      if (window.location.pathname.includes('/admin')) {
        window.location.href = '/admin/login';
      }
    }
    
    // Log error for debugging
    console.error('API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
    });
    
    return Promise.reject(error);
  }
);

export default api;

// Utility functions for common API operations
export const apiHelpers = {
  // Generic GET with error handling
  async get<T>(url: string): Promise<T> {
    try {
      const response = await api.get<T>(url);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch ${url}: ${error}`);
    }
  },

  // Generic POST with error handling
  async post<T, D = any>(url: string, data?: D): Promise<T> {
    try {
      const response = await api.post<T>(url, data);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to post to ${url}: ${error}`);
    }
  },

  // Generic PUT with error handling
  async put<T, D = any>(url: string, data?: D): Promise<T> {
    try {
      const response = await api.put<T>(url, data);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update ${url}: ${error}`);
    }
  },

  // Generic DELETE with error handling
  async delete<T>(url: string): Promise<T> {
    try {
      const response = await api.delete<T>(url);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to delete ${url}: ${error}`);
    }
  },
};