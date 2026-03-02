import axios from "axios";

// Create an axios instance for admin panel
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token automatically if it exists
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("admin-token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
