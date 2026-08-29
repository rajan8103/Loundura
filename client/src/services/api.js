import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// =====================================
// REQUEST INTERCEPTOR - Adds token to every request
// =====================================
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// =====================================
// RESPONSE INTERCEPTOR - Handles errors globally
// =====================================
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      
      if (!window.location.pathname.includes("/login") && 
          !window.location.pathname.includes("/register") &&
          !window.location.pathname.includes("/verify-email")) {
        window.location.href = "/login";
      }
    }

    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      console.error("Access denied. You don't have permission.");
    }

    // Handle 500 Server Error
    if (error.response?.status === 500) {
      console.error("Server error. Please try again later.");
    }

    // Handle Network Error
    if (!error.response) {
      console.error("Network error. Please check your connection.");
    }

    return Promise.reject(error);
  }
);

export default API;