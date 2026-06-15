import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  timeout: 5000, // 5 seconds timeout
  withCredentials: true,
});

let getAccessToken = null;
let refreshTokenFn = null;

// Function to get the current access token from AuthContexts
export function setTokenGetter(fn) {
  getAccessToken = fn;
}

// Function to get the refreh-access-token function from AuthContexts
export function setRefreshToken(fn) {
  refreshTokenFn = fn;
}

// Request interceptor - attach token to every request
api.interceptors.request.use((config) => {
  const token = getAccessToken?.();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handle 401 and refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        await refreshTokenFn?.();
        const newToken = getAccessToken?.();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
