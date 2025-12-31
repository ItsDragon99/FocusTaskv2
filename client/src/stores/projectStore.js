import {
    createProjectService, deleteProjectService,
    getMyProjectsService, updateProjectService, removeMemberService
} from "@/services/projectServices";
import { defineStore } from "pinia";
import { randomColor } from "@/helpers/randomColor";
import { dateFormat } from "@/helpers/dateFormat";
import { defaultProject } from "@/schemas/projectSchema"

export const useProjectStore = defineStore('project', {
    state: () => ({
        projects: [defaultProject],
    }),
    actions: {
        async logout() {
            this.projects = [defaultProject];
        },
        async fetchProjects() {
            const projects = await getMyProjectsService();
            this.projects = Array.isArray(projects) ? projects : [];
            this.projects = this.projects.map(project => {
                return {
                    ...project,
                    image: project.image ? project.image : randomColor(),
                    createdAt: dateFormat(project.createdAt),
                    updatedAt: dateFormat(project.updatedAt)
                }
            });
        },
        async deleteProject(uuidProject) {
            const status = await deleteProjectService(uuidProject);
            if (status === 204)
                this.projects = this.projects.filter(project => project._id !== uuidProject);
        },
        async leaveProject(uuidProject, userId) {
            const status = await removeMemberService(uuidProject, userId);
            if (status === 204)
                this.projects = this.projects.filter(project => project._id !== uuidProject);
            return status === 204;
        },
        // Both reload the list: the API returns ids for owner and members, the views need them populated
        async createProject(project) {
            const created = await createProjectService(project);
            if (created?._id) await this.fetchProjects();
            return created;
        },
        async updateProject(projectUpdate) {
            const status = await updateProjectService(projectUpdate);
            if (status === 204) await this.fetchProjects();
            return status === 204;
        }
    },
    getters: {
        getProjects: (state) => state.projects,
        getProjectByUUID: (state) =>
            (uuid) => state.projects.find(
                project => project._id === uuid
            ),
        getNameProjects: (state) =>
            state.projects.map(
                project => {
                    return {
                        name: project.name, id: project._id, image: project.image
                    }
                }),
        hasProjects: (state) =>
            state.projects && state.projects.length > 0,
    }
});