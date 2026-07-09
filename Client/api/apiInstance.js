import axios from "axios";

export const API_BASE_URL = "http://localhost:3000";

const apiInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

apiInstance.interceptors.request.use((config) => {
  const publicAuthRoutes = ["/api/user/login", "/api/user/register", "/api/admin/login"];
  if (publicAuthRoutes.includes(config.url)) {
    delete config.headers.Authorization;
    return config;
  }

  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiInstance;
