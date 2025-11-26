import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const login = (credentials) => apiClient.post('/login', credentials);
export const getPendingUsers = () => apiClient.get('/users/pending');
export const approveUser = (id) => apiClient.put(`/users/${id}/approve`);
export const rejectUser = (id) => apiClient.put(`/users/${id}/reject`);
export const getApprovedWorkers = () => apiClient.get('/users/workers/approved');
