// src/api/listingApi.js
import API from "./axios";

export const getAllListings = async () => {
  const res = await API.get("/listings");
  return res.data;
};

export const getListingById = async (id) => {
  const res = await API.get(`/listings/${id}`);
  return res.data;
};

export const createListing = async (listingDTO) => {
  const res = await API.post("/listings", listingDTO);
  return res.data;
};

export const updateListing = async (id, listingDTO) => {
  const res = await API.put(`/listings/${id}`, listingDTO);
  return res.data;
};

export const deleteListing = async (id) => {
  await API.delete(`/listings/${id}`);
};
