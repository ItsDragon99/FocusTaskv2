import axios from "axios";

const TASK_ENDPOINT = '/api/v1/task';

export const getTaskByUUID = (uuid) =>
    axios.get(`${TASK_ENDPOINT}/${uuid}`);

export const getTasksByProject = (uuid) =>
    axios.get(`${TASK_ENDPOINT}/project/${uuid}`);

export const getAllMyTasks = (uuid) =>
    axios.get(`${TASK_ENDPOINT}/user/my-tasks`);

export const createTask = (task) =>
    axios.post(`${TASK_ENDPOINT}`, task);

export const updateTask = (task) =>
    axios.put(`${TASK_ENDPOINT}/${task._id}`, task);

export const deleteTask = (uuid) =>
    axios.delete(`${TASK_ENDPOINT}/${uuid}`);


export const getAttachments = (taskId) =>
    axios.get(`${TASK_ENDPOINT}/${taskId}/attachments`);

export const uploadAttachment = (taskId, file) =>
    axios.post(`${TASK_ENDPOINT}/${taskId}/attachments`, file, {
        headers: {
            'Content-Type': file.type || 'application/octet-stream',
            'X-File-Name': encodeURIComponent(file.name),
        },
    });

export const attachmentUrl = (taskId, fileId) =>
    `${TASK_ENDPOINT}/${taskId}/attachments/${fileId}`;

export const deleteAttachment = (taskId, fileId) =>
    axios.delete(`${TASK_ENDPOINT}/${taskId}/attachments/${fileId}`);
