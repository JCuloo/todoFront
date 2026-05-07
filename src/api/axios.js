import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // Nest API
});

// automatski dodaj JWT token ako postoji
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
