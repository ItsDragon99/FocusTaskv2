import {
    getMyProjects, getProjectByUUID,
    createProject, deleteProject, updateProject, removeMember, getProjectActivity, getProjectAnalytics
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

export const createProjectService = tryCatchUtil(async (project) => {
    const response = await createProject(project);
    return response.data.data;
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

export const getProjectActivityService = tryCatchUtil(async (projectId, before) => {
    const response = await getProjectActivity(projectId, before);
    return response.data.data;
}, { showLoading: false, setErrorInStore: false });

export const getProjectAnalyticsService = tryCatchUtil(async (id) => {
    const response = await getProjectAnalytics(id, Intl.DateTimeFormat().resolvedOptions().timeZone);
    return response.data.data;
}, { showLoading: false, setErrorInStore: false });
