import { tryCatchUtil } from "@/utils/tryCatchUtil";

import {
    getTaskByUUID, getTasksByProject, getTasksByUser,
    getAllMyTasks, createTask, updateTask, deleteTask
} from "@/api/taskApi";

export const getTaskByUUIDService = tryCatchUtil(async (uuid) => {
    const response = await getTaskByUUID(uuid);
    return response.data;
});

export const getTasksByProjectService = tryCatchUtil(async (uuid) => {
    const response = await getTasksByProject(uuid);
    return response.data;
});

export const getTasksByUserService = tryCatchUtil(async (uuid) => {
    const response = await getTasksByUser(uuid);
    return response.data;
});

export const getAllMyTasksService = tryCatchUtil(
    async () => {
        const response = await getAllMyTasks();
        return response.data.data;
    },
    { setErrorInStore: false }
);

export const createTaskService = tryCatchUtil(async (task) => {
    const response = await createTask(task);
    return response.status;
});

export const updateTaskService = tryCatchUtil(async (task) => {
    const response = await updateTask(task);
    return response.status;
});

export const deleteTaskService = tryCatchUtil(async (uuid) => {
    const response = await deleteTask(uuid);
    return response.status;
});