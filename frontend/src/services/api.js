import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api", // Je remplace 8000 par 8080 (ou le port actif de Symfony)
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;