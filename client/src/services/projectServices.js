import {
    getMyProjects, getProjectByUUID, getProjectByUser,
    createProject, deleteProject, updateProject, removeMember
} from "@/api/projectApi";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

export const getMyProjectsService = tryCatchUtil(
    async () => {
        const response = await getMyProjects();
        return response.data.data;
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
    return response.status;
});

export const updateProjectService = tryCatchUtil(async (project) => {
    const response = await updateProject(project);
    return response.status;
});

export const deleteProjectService = tryCatchUtil(async (uuid) => {
    const response = await deleteProject(uuid);
    return response.status;
});
export const removeMemberService = tryCatchUtil(async (projectId, userId) => {
    const response = await removeMember(projectId, userId);
    return response.status;
});
