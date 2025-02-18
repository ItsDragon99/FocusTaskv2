import { getProjectByUser } from "@/api/projectApi";
import { defineStore } from "pinia";
import { ref } from "vue";
import { randomColor } from "@/helpers/randomColor";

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
                return this.project;
            } catch (error) {
                console.error('Error en getProjectByUser', error);
                throw error;
            }
        }
    },
    getters: {
        getProjects: (state) => state.project,
        getNameProjects: (state) => state.project.map(project => {
            if (!project.image) {
                project.image = randomColor();
            }
            return { name: project.name, id: project._id, image: project.image }
        }),
        hasProjects: (state) => state.project && state.project.length > 0,
    }
});