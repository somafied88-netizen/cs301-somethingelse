import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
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

export interface GMIGenerateRequest {
  prompt: string;
  context?: string;
}

export interface GMIAnalyzeCodeRequest {
  code: string;
  language: string;
}

export interface GMIGenerateDocsRequest {
  title: string;
  description: string;
  code?: string;
}

export interface GMIInsightsRequest {
  technologies: string[];
  features: string[];
  challenges?: string[];
}

export interface GMIAssistRequest {
  problem: string;
  context?: string;
}

export const gmiApi = {
  testConnection: async () => {
    const response = await api.get('/gmi/test');
    return response.data;
  },

  generateResponse: async (data: GMIGenerateRequest) => {
    const response = await api.post('/gmi/generate', data);
    return response.data;
  },

  analyzeCode: async (data: GMIAnalyzeCodeRequest) => {
    const response = await api.post('/gmi/analyze-code', data);
    return response.data;
  },

  generateDocumentation: async (data: GMIGenerateDocsRequest) => {
    const response = await api.post('/gmi/generate-docs', data);
    return response.data;
  },

  getProjectInsights: async (data: GMIInsightsRequest) => {
    const response = await api.post('/gmi/insights', data);
    return response.data;
  },

  assistWithProblem: async (data: GMIAssistRequest) => {
    const response = await api.post('/gmi/assist', data);
    return response.data;
  },
};
