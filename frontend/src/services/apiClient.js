import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred.';

    if (status === 401 && !window.location.pathname.includes('/login')) {
      window.dispatchEvent(new CustomEvent('hb:unauthorized'));
    }

    return Promise.reject({ status, message, raw: error.response?.data });
  }
);

export default apiClient;
