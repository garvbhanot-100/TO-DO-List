import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/tasks";

export const getTasks = (search) => axios.get(API_URL, { params: { search } });

export const addTask = (task) => axios.post(API_URL, task);

export const editTask = (id, task) => axios.put(API_URL + "/" + id, task);

export const changeStatus = (id, status) =>
  axios.patch(API_URL + "/" + id + "/status", { status });

export const removeTask = (id) => axios.delete(API_URL + "/" + id);
