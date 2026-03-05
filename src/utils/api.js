import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// export const booksAPI = {

// getAll: (params = {}) => api.get("/books", { params }),
//   getBestsellers: (limit = 8) => api.get('/books/bestsellers', { params: { limit } }),
//   getById: (id) => api.get(`/books/${id}`),
//   create: (data) => api.post('/books', data),
//   update: (id, data) => api.put(`/books/${id}`, data),
//   delete: (id) => api.delete(`/books/${id}`),
// };

export const booksAPI = {
  getAll: (params = {}) => api.get("/books", { params }),
  getBestsellers: (limit = 8) =>
    api.get("/books/bestsellers", { params: { limit } }),
  getById: (id) => api.get(`/books/${id}`),
  create: (data) => api.post("/books", data),
  update: (id, data) => api.put(`/books/${id}`, data),
  delete: (id) => api.delete(`/books/${id}`),
};

export default api;
