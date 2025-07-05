import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useErrorStore = defineStore('error', () => {
    const modalError = ref(null);

    function showError(errorPayload) {
        console.log('Error payload:', errorPayload);
        setTimeout(() => {
            modalError.value = errorPayload;
        }, 2000);
    }

    function clearError() {
        modalError.value = null;
    }

    return { modalError, showError, clearError };
});
