import { getProjectByUser, getProjectByUUID } from "@/api/projectApi";
import { defineStore } from "pinia";
import { randomColor } from "@/helpers/randomColor";
import { dateFormat } from "@/helpers/dateFormat";
import { defaultProject } from "@/schemas/projectSchema"
export const useProjectStore = defineStore('project', {
    state: () => ({
        project: defaultProject,
    }),
    actions: {
        async logout() {
            this.project = null;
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