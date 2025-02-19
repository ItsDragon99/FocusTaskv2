import axios from "axios";


export const getProjectByUUID = (uuid) => axios.get(`/api/project/${uuid}`);

export const getProjectByUser = (uuid) => axios.get(`/api/project/user/${uuid}`);

export const createProject = (project) => axios.post("/api/project", project);

export const updateProject = (project) => axios.put(`/api/project/${project.id}`, project);

export const deleteProject = (uuid) => axios.delete(`/api/project/${uuid}`);

export const getMembersByProject = (uuid) => axios.get(`/api/project/user/${uuid}`);

