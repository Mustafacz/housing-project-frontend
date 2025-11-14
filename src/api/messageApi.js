// src/api/messageApi.js
import API from "./axios";

export const sendMessage = async ({ senderId, receiverId, listingId, content }) => {
  // message controller expects request params
  const res = await API.post("/messages", null, {
    params: { senderId, receiverId, listingId, content },
  });
  return res.data;
};

export const getMessagesForUser = async (userId) => (await API.get(`/messages/user/${userId}`)).data;
export const getMessagesForListing = async (listingId) => (await API.get(`/messages/listing/${listingId}`)).data;
export const getConversation = async (user1Id, user2Id) =>
  (await API.get(`/messages/conversation/${user1Id}/${user2Id}`)).data;
