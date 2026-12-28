import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4800/api/user",
});

export const getAllUsers = () => api.get("/");
export const getUser = (id) => api.get(`/${id}`);
export const createUser = (user) => api.post("/", user);
export const updateUser = (id, user) => api.patch(`/${id}`, user);
export const deleteUser = (id) => api.delete(`/${id}`);
