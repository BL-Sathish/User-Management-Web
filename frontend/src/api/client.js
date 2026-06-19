import axios from "axios";

// Point this to your Laravel backend URL
const API_BASE_URL = "http://localhost:8000/api";

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getUsers = (params) => client.get("/users", { params });
export const getUser = (id) => client.get(`/users/${id}`);
export const createUser = (data) => client.post("/users", data);
export const updateUser = (id, data) => client.put(`/users/${id}`, data);
export const deleteUser = (id) => client.delete(`/users/${id}`);

export default client;
