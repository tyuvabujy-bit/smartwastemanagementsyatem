import axios from 'axios';
import { getToken } from './auth';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = (email, password) =>
  apiClient.post('/auth/login', { email, password });

export const registerUser = (userData) =>
  apiClient.post('/auth/register', userData);

export const getEwasteRequests = (filters) =>
  apiClient.get('/ewaste-requests', { params: filters });

export const createEwasteRequest = (data) =>
  apiClient.post('/ewaste-requests', data);

export const getRequestDetails = (id) =>
  apiClient.get(`/ewaste-requests/${id}`);

export const updateRequest = (id, data) =>
  apiClient.put(`/ewaste-requests/${id}`, data);

export const deleteRequest = (id) =>
  apiClient.delete(`/ewaste-requests/${id}`);

export const getUsers = (filters) =>
  apiClient.get('/users', { params: filters });

export const getUserProfile = () =>
  apiClient.get('/users/profile');

export const updateUserProfile = (data) =>
  apiClient.put('/users/profile', data);

export const getAnalytics = (dateRange) =>
  apiClient.get('/analytics', { params: { dateRange } });

export default apiClient;
