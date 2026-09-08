import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3003';

// Type for retry tracking
interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

// Create axios instance
export const axiosClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  withCredentials: true, 
  headers: {
    'Content-Type': 'application/json',
  },
});

// Flag to prevent multiple refresh requests
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

// Process queued requests
const processQueue = (error: Error | null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(null);
    }
  });
  failedQueue = [];
};

//  Response interceptor for token refresh
axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequest;

    // If not 401 or already retried, reject
    if (error.response?.status !== 401 || originalRequest._retry) {
      return Promise.reject(error);
    }

    // If already refreshing, queue this request
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then(() => axiosClient(originalRequest))
        .catch((err) => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      // Call refresh endpoint
      await axiosClient.post('/auth/refresh');
      
      // Process queued requests
      processQueue(null);
      
      // Retry original request
      return axiosClient(originalRequest);
    } catch (refreshError) {
      // Refresh failed - redirect to login
      processQueue(refreshError as Error);
      
      // Clear any stored user data
      if (typeof window !== 'undefined') {
        localStorage.removeItem('user');
        sessionStorage.removeItem('accessToken');
        const publicPaths = ['/auth', '/'];
        const path = window.location.pathname;
        if (!publicPaths.includes(path) && !path.startsWith('/blog')) {
          window.location.href = '/auth';
        }
      }
      
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);
