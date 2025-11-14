import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080", // change if needed
  headers: {
    "Content-Type": "application/json",
  },
});

// helper to manually set token from AuthContext
export function setAuthToken(token) {
  if (token) {
    API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete API.defaults.headers.common["Authorization"];
  }
}

// Automatically send JWT with all requests from localStorage
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

export default API;
