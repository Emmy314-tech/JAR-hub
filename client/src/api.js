import axios from 'axios';

// Automatically maps to our server proxy
const API = axios.create({ baseURL: '/api' });

// Automatically attaches the secure Airport Guard Token to every request if logged in
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;

