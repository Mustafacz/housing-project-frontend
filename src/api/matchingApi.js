// src/api/matchingApi.js
import API from "./axios";
export const findMatchesForListing = async (listingId) =>
  (await API.get(`/matching/match/${listingId}`)).data;
