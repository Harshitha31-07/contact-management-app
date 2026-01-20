import axios from "axios";
const API_URL = "http://localhost:8000";
export const getContacts = () => axios.get(`${API_URL}/contacts`);
export const addContact = (data) => axios.post(`${API_URL}/contacts`, data);
export const deleteContact = (id) => axios.delete(`${API_URL}/contacts/${id}`);
