import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Assignment API
export const assignmentAPI = {
  getAll: () => api.get('/assignments'),
  getById: (id) => api.get(`/assignments/${id}`),
  create: (data) => api.post('/assignments', data),
};

// Query API
export const queryAPI = {
  initializeWorkspace: (assignmentId, userId) =>
    api.post('/query/initialize', { assignmentId, userId }),
  
  executeQuery: (workspaceId, sqlQuery, userId, assignmentId) =>
    api.post('/query/execute', { workspaceId, sqlQuery, userId, assignmentId }),
  
  verifyQuery: (assignmentId, queryResult) =>
    api.post('/query/verify', { assignmentId, queryResult }),
  
  getTableData: (workspaceId, tableName) =>
    api.get(`/query/table/${workspaceId}/${tableName}`),
  
  cleanupWorkspace: (workspaceId) =>
    api.delete(`/query/workspace/${workspaceId}`),
};

// Hint API
export const hintAPI = {
  getHint: (assignmentId, userQuery) =>
    api.post('/hint', { assignmentId, userQuery }),
};

// Progress API
export const progressAPI = {
  getUserProgress: (userId) =>
    api.get(`/progress/user/${userId}`),
  
  getAssignmentProgress: (userId, assignmentId) =>
    api.get(`/progress/user/${userId}/assignment/${assignmentId}`),
  
  updateProgress: (userId, assignmentId, data) =>
    api.put(`/progress/user/${userId}/assignment/${assignmentId}`, data),
};

export default api;
