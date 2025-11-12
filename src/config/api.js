// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://diwali-greetingcard-backend.onrender.com';
const API_VERSION = import.meta.env.VITE_APP_API_VERSION || 'api/v1';

export const API_ENDPOINTS = {
  BASE_URL: API_BASE_URL,
  USER: {
    LOGIN: `${API_BASE_URL}/${API_VERSION}/user/login`,
    SIGNUP: `${API_BASE_URL}/${API_VERSION}/user/createUser`,
  },
  GEMINI: {
    GENERATE: `${API_BASE_URL}/${API_VERSION}/gemini/generate`,
  },
};

export default API_ENDPOINTS;
