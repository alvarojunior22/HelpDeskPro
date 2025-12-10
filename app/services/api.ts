import axios from "axios";

const api = axios.create({
  baseURL: "/api",
});

// Interceptor para enviar token automáticamente
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token.trim()}`; // 🔑 Siempre correcto
    }
  }
  return config;
});

export default api;
