// src/api/notificationApi.js
import API from "./axios";

export const getNotificationsForUser = async (userId) => (await API.get(`/notifications/user/${userId}`)).data;
export const markAsRead = async (notificationId) => (await API.post(`/notifications/read/${notificationId}`)).data;
export const createNotification = async ({ userId, type, content }) =>
  (await API.post("/notifications", null, { params: { userId, type, content } })).data;
