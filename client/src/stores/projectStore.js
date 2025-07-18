import {
    createProjectService, deleteProjectService,
    getMyProjectsService, updateProjectService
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
        },
        async deleteProject(uuidProject) {
            const status = await deleteProjectService(uuidProject);
            if (status === 204)
                this.projects = this.projects.filter(project => project._id !== uuidProject);
        },
        async createProject(project) {
            const status = await createProjectService(project);
            this.projects = [...this.projects, project];
            return status
        },
        async updateProject(projectUpdate) {
            const status = await updateProjectService(projectUpdate)
            if (status === 204) {
                this.projects = this.projects.map(project =>
                    project._id === projectUpdate._id ? { ...project, ...projectUpdate } : project
                );
            }
        }
    },
    getters: {
        getProjects: (state) => state.project,
        getProjectByUUID: (state) =>
            (uuid) => state.project.find(
                project => project._id === uuid
            ),
        getNameProjects: (state) =>
            state.project.map(
                project => {
                    return {
                        name: project.name, id: project._id, image: project.image
                    }
                }),
        hasProjects: (state) =>
            state.project && state.project.length > 0,
    }
});