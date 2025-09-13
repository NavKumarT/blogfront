import axios from "axios";
import { jwtDecode } from "jwt-decode";

const API_URL = "http://127.0.0.1:8000/api";

// Axios instance
const api = axios.create({
  baseURL: API_URL,
});

let isRefreshing = false;
let refreshSubscribers = [];

// Helper: check if token expired or close to expiry
function isTokenExpired(token) {
  if (!token) return true;
  try {
    const { exp } = jwtDecode(token); // exp in seconds
    const now = Date.now() / 1000;
    return exp - now < 60; // refresh if less than 60s left
  } catch (e) {
    return true;
  }
}

// Subscribe to refresh (so multiple requests wait for 1 refresh)
function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb);
}

function onRefreshed(newToken) {
  refreshSubscribers.forEach((cb) => cb(newToken));
  refreshSubscribers = [];
}

// Refresh access token
async function refreshAccessToken() {
  const refresh = localStorage.getItem("refresh");
  if (!refresh) throw new Error("No refresh token");

  const res = await axios.post(`${API_URL}/token/refresh/`, { refresh });
  const newAccess = res.data.access;
  localStorage.setItem("access", newAccess);
  return newAccess;
}

// Request interceptor → attach valid access token
api.interceptors.request.use(
  async (config) => {
    let token = localStorage.getItem("access");

    if (isTokenExpired(token)) {
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const newToken = await refreshAccessToken();
          isRefreshing = false;
          onRefreshed(newToken);
          token = newToken;
        } catch (e) {
          isRefreshing = false;
          localStorage.removeItem("access");
          localStorage.removeItem("refresh");
          window.location.href = "/login";
          throw e;
        }
      } else {
        // wait until refresh finishes
        token = await new Promise((resolve) => {
          subscribeTokenRefresh(resolve);
        });
      }
    }

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor → retry once if 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return api(originalRequest); // retry request
      } catch (e) {
        console.error("Refresh failed:", e);
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default api;
