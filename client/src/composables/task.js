import { ref } from "vue";

const task = ref(null);

export function taskData() {
    return { task };
}      