import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      error.message = `Unable to reach backend at ${API_BASE_URL}. Please ensure the backend server is running on port 5000.`;
    }
    return Promise.reject(error);
  }
);

export { api, API_BASE_URL };
