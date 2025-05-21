import { getProjectByUser, getProjectByUUID } from "@/api/projectApi";
import { defineStore } from "pinia";
import { ref } from "vue";
import { randomColor } from "@/helpers/randomColor";
import { dateFormat } from "@/helpers/dateFormat";
export const projectStore = defineStore('project', {
    state: () => ({
        project: ref(null),
    }),
    actions: {
        async getProjectByUser(uuid) {
            try {
                const response = await getProjectByUser(uuid);
                if (!response.data.length)
                    return [];
                this.project = response.data;
                for (const project of this.project) {
                    if (!project.image) {
                        project.image = await randomColor();
                    }
                    project.created_at = await dateFormat(project.created_at);
                }
                return this.project;
            } catch (error) {
                console.error('Error en getProjectByUser', error);
                throw error;
            }
        },
        async logout() {
            try {
                this.project = null;
            } catch (error) {
                console.error('Error en logout', error);
                throw error;
            }
        }

    },
    getters: {
        getProjects: (state) => state.project,
        getProjectByUUID: (state) => (uuid) => state.project.find(project => project._id === uuid),
        getNameProjects: (state) => state.project.map(project => {
            return { name: project.name, id: project._id, image: project.image }
        }),
        hasProjects: (state) => state.project && state.project.length > 0,
    }
});