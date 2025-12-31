import axios from "axios";

const PROJECT_ENDPOINT = '/api/v1/project';

export const getProjectByUUID = (uuid) =>
    axios.get(`${PROJECT_ENDPOINT}/${uuid}`);

export const getMyProjects = () =>
    axios.get(`${PROJECT_ENDPOINT}/user/my-projects`);

export const createProject = (project) =>
    axios.post(`${PROJECT_ENDPOINT}`, project);

export const updateProject = (project) =>
    axios.put(`${PROJECT_ENDPOINT}/${project._id}`, project);

export const deleteProject = (uuid) =>
    axios.delete(`${PROJECT_ENDPOINT}/${uuid}`);


export const removeMember = (projectId, userId) =>
    axios.delete(`${PROJECT_ENDPOINT}/${projectId}/members/${userId}`);

export const getProjectActivity = (projectId, before) =>
    axios.get(`${PROJECT_ENDPOINT}/${projectId}/activity`, { params: { before } });

export const getProjectAnalytics = (id, tz) =>
    axios.get(`/api/v1/project/${id}/analytics`, { params: { tz } });
