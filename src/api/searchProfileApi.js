// src/api/searchProfileApi.js
import API from "./axios";

export const createProfile = async (dto) => (await API.post("/searchprofiles", dto)).data;
export const getAllProfiles = async () => (await API.get("/searchprofiles")).data;
export const getProfileById = async (id) => (await API.get(`/searchprofiles/${id}`)).data;
export const getProfilesByUser = async (userId) => (await API.get(`/searchprofiles/user/${userId}`)).data;
export const updateProfile = async (id, dto) => (await API.put(`/searchprofiles/${id}`, dto)).data;
export const deleteProfile = async (id) => (await API.delete(`/searchprofiles/${id}`)).data;
