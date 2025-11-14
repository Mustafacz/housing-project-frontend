// src/api/brokerApi.js
import API from "./axios";

export const createBroker = async (brokerDTO) => (await API.post("/brokers", brokerDTO)).data;
export const getAllBrokers = async () => (await API.get("/brokers")).data;
export const getBrokerById = async (id) => (await API.get(`/brokers/${id}`)).data;
export const updateBroker = async (id, brokerDTO) => (await API.put(`/brokers/${id}`, brokerDTO)).data;
export const deleteBroker = async (id) => (await API.delete(`/brokers/${id}`)).data;
