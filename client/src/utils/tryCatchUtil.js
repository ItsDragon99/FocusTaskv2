import { handleErrorUtil } from "./handleErrorUtil"
import { useErrorStore } from '@/stores/errorStore';
import { useLoadingStore } from '@/stores/loadingStore';
export const tryCatchUtil = (fn) => async (...args) => {
    const loadingStore = useLoadingStore();
    const errorStore = useErrorStore();

    loadingStore.startLoading();

    try {
        const data = await fn(...args);
        return data;
    } catch (error) {
        const errorParse = handleErrorUtil(error);
        loadingStore.stopLoading();

        errorStore.showError({
            message: errorParse.message,
            data: errorParse.meta,
        });
        return null;
    } finally {
        if (!errorStore.modalError) {
            loadingStore.stopLoading();
        }
    }
};
