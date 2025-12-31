import { defineStore } from 'pinia';

export const useErrorStore = defineStore('error', {
    state: () => ({
        modalError: null
    }),
    actions: {
        showError(errorPayload) {
            setTimeout(() => {
                this.modalError = errorPayload;
            }, 2000);
        },
        clearError() {
            this.modalError = null;
        }
    }
});
