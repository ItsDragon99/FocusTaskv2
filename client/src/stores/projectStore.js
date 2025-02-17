import { getProjectByUser } from "@/api/projectApi";
import { defineStore } from "pinia";
import { ref } from "vue";

export const projectStore = defineStore('project', {
    state: () => ({
        project: ref(null),
    }),
    actions: {
        async getProjectByUser(uuid) {
            try {
                const response = await getProjectByUser(uuid);
                this.project = response.data;
                return this.project;
            } catch (error) {
                console.error('Error en getProjectByUser', error);
                throw error;
            }
        }
    },
    getters: {
        getProjects: (state) => state.project,
    }
});