import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useLoadingStore = defineStore('loading', () => {
    const isLoading = ref(false);

    function startLoading() {
        isLoading.value = true;
    }

    function stopLoading() {
        setTimeout(() => {
            isLoading.value = false;
        }, 2000);
    }

    return { isLoading, startLoading, stopLoading };
});
