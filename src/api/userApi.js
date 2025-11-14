// src/api/userApi.js
import API from "./axios";

export const createUser = async (userDTO) => (await API.post("/users", userDTO)).data;
export const updateUser = async (id, userDTO) => (await API.put(`/users/${id}`, userDTO)).data;
export const getAllUsers = async () => (await API.get("/users")).data;
export const getUserById = async (id) => (await API.get(`/users/${id}`)).data;
export const deleteUser = async (id) => (await API.delete(`/users/${id}`)).data;
