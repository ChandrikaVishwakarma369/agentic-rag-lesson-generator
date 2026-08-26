import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generateLessonApi = async (topic, demoInjectFailure = false) => {
  const response = await api.post('/lessons/generate', {
    topic,
    demoInjectFailure,
  });
  return response.data;
};

export const fetchRunsApi = async () => {
  const response = await api.get('/lessons');
  return response.data;
};

export const fetchRunByIdApi = async (id) => {
  const response = await api.get(`/lessons/${id}`);
  return response.data;
};