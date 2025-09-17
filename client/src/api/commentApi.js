import axios from "axios";

const COMMENT_ENDPOINT = '/api/v1/comment';

export const getCommentsByTask = (taskId) =>
    axios.get(`${COMMENT_ENDPOINT}/task/${taskId}`);

export const createComment = (comment) =>
    axios.post(COMMENT_ENDPOINT, comment);

export const deleteComment = (id) =>
    axios.delete(`${COMMENT_ENDPOINT}/${id}`);
