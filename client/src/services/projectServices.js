import {
    getMyProjects, getProjectByUUID, getProjectByUser,
    createProject, deleteProject, updateProject
} from "@/api/projectApi";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

export const getMyProjectsService = tryCatchUtil(
    async () => {
        const response = await getMyProjects();
        return response.data.data.project;
    },
    { setErrorInStore: false }
);

export const getProjectByUUIDService = tryCatchUtil(async (uuid) => {
    const response = await getProjectByUUID(uuid);
    return response.data;
});

export const getProjectByUserService = tryCatchUtil(async (uuid) => {
    const response = await getProjectByUser(uuid);
    return response.data;
});

export const createProjectService = tryCatchUtil(async (project) => {
    const response = await createProject(project);
    return response.data;
});

export const updateProjectService = tryCatchUtil(async (project) => {
    const response = await updateProject(project);
    return response.status;
});

export const deleteProjectService = tryCatchUtil(async (uuid) => {
    const response = await deleteProject(uuid);
    return response.status;
});