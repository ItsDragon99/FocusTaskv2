import { defineStore } from "pinia";    
import { ref } from "vue";

export const taskStore = defineStore('task', {
    state: () => ({
        tasks: ref([]),
    }),
    
});