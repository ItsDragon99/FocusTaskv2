import axios from "axios";

export const getTaskByUUID = (uuid) => axios.get(`/api/task/${uuid}`);

export const getTasksByProject = (uuid) => axios.get(`/api/task/project/${uuid}`);

export const getTasksByUser = (uuid) => axios.get(`/api/task/user/${uuid}`);

export const createTask = (task) => axios.post("/api/task", task);

export const updateTask = (task) => axios.put(`/api/task/${task.id}`, task);

export const deleteTask = (uuid) => axios.delete(`/api/task/${uuid}`);

