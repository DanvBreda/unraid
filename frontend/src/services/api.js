import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const fetchSystemResources = async () => {
  const response = await api.get('/system/resources');
  return response.data;
};

export const fetchDockerContainers = async () => {
  const response = await api.get('/docker/containers');
  return response.data;
};

export const controlContainer = async (id, action) => {
  const response = await api.post(`/docker/containers/${id}/${action}`);
  return response.data;
};

export const fetchDatabaseStatus = async () => {
  const response = await api.get('/database/status');
  return response.data;
};

export default api;
