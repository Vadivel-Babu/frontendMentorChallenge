import axios from "axios";

const api = axios.create({
  baseURL: "https://laravelblog.vadivelbabu.in/api/v1",
});
api.defaults.headers.post["Content-Type"] = "application/json";
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
