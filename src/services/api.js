import axios from "axios";

const api = axios.create({
  baseURL: "/mock", // Points to mock directory for now
  timeout: 1000,
  headers: { "Content-Type": "application/json" },
});

// Simulate API latency
api.interceptors.request.use(
  (config) => {
    console.log(`📡 [Mock API] Requesting: ${config.url}`);
    return new Promise((resolve) => setTimeout(() => resolve(config), 600)); // 600ms delay
  },
  (error) => Promise.reject(error)
);

// Optionally simulate server errors randomly (for testing)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (Math.random() < 0.05) {
      console.warn("⚠️ Simulated API failure");
      return Promise.reject({ message: "Simulated network error" });
    }
    return Promise.reject(error);
  }
);

export default api;
