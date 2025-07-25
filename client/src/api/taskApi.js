import axios from "axios";

const TASK_ENDPOINT = '/api/v1/task';

export const getTaskByUUID = (uuid) =>
    axios.get(`${TASK_ENDPOINT}/${uuid}`);

export const getTasksByProject = (uuid) =>
    axios.get(`${TASK_ENDPOINT}/project/${uuid}`);

export const getTasksByUser = (uuid) =>
    axios.get(`${TASK_ENDPOINT}/user/${uuid}`);

export const getAllMyTasks = (uuid) =>
    axios.get(`${TASK_ENDPOINT}/user/my-tasks`);

export const createTask = (task) =>
    axios.post(`${TASK_ENDPOINT}`, task);

export const updateTask = (task) =>
    axios.put(`${TASK_ENDPOINT}/${task.id}`, task);

export const deleteTask = (uuid) =>
    axios.delete(`${TASK_ENDPOINT}/${uuid}`);

