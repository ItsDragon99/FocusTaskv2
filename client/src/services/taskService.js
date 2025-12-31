import { tryCatchUtil } from "@/utils/tryCatchUtil";

import {
    getTaskByUUID, getTasksByProject,
    getAllMyTasks, createTask, updateTask, deleteTask,
    getAttachments, uploadAttachment, deleteAttachment
} from "@/api/taskApi";
import { getCommentsByTask, createComment, deleteComment } from "@/api/commentApi";

const quiet = { showLoading: false };

export const getTaskByUUIDService = tryCatchUtil(async (uuid) => {
    const response = await getTaskByUUID(uuid);
    return response.data;
});

export const getTasksByProjectService = tryCatchUtil(async (uuid) => {
    const response = await getTasksByProject(uuid);
    return response.data.data;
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
    return response.data.data;
}, quiet);

export const updateTaskService = tryCatchUtil(async (task) => {
    const response = await updateTask(task);
    return response.status === 204;
}, quiet);

export const deleteTaskService = tryCatchUtil(async (uuid) => {
    const response = await deleteTask(uuid);
    return response.status === 204;
}, quiet);

export const getCommentsService = tryCatchUtil(async (taskId) => {
    const response = await getCommentsByTask(taskId);
    return response.data.data;
}, { ...quiet, setErrorInStore: false });

export const createCommentService = tryCatchUtil(async (comment) => {
    const response = await createComment(comment);
    return response.data.data;
}, quiet);

export const deleteCommentService = tryCatchUtil(async (id) => {
    const response = await deleteComment(id);
    return response.status === 204;
}, quiet);

export const getAttachmentsService = tryCatchUtil(async (taskId) => {
    const response = await getAttachments(taskId);
    return response.data.data;
}, { ...quiet, setErrorInStore: false });

export const uploadAttachmentService = tryCatchUtil(async (taskId, file) => {
    const response = await uploadAttachment(taskId, file);
    return response.data.data;
}, quiet);

export const deleteAttachmentService = tryCatchUtil(async (taskId, fileId) => {
    const response = await deleteAttachment(taskId, fileId);
    return response.status === 204;
}, quiet);