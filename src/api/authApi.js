// src/api/authApi.js
import API from "./axios";

export async function login(email, password) {
  const res = await API.post("/auth/login", { email, password });
  // backend returns AuthResponse with token in `token`
  return res.data;
}

export async function registerUser(payload) {
  // payload: { firstName, lastName, email, password, phoneNumber, adress }
  const res = await API.post("/auth/register/user", payload);
  return res.data;
}

export async function registerBroker(payload) {
  // payload: { firstName, lastName, email, password, phoneNumber, adress, companyName, subscriptionActive }
  const res = await API.post("/auth/register/broker", payload);
  return res.data;
}

export async function whoami() {
  const res = await API.get("/auth/whoami");
  return res.data;
}
