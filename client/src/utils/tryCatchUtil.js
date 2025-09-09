import { handleErrorUtil } from "./handleErrorUtil"
import { useErrorStore } from '@/stores/errorStore';
import { useLoadingStore } from '@/stores/loadingStore';
export const tryCatchUtil = (fn, { setErrorInStore = true, showLoading = true } = {}) => async (...args) => {
    const loadingStore = useLoadingStore();
    const errorStore = useErrorStore();

    if (showLoading) loadingStore.startLoading();
    try {
        const data = await fn(...args);
        return data;
    } catch (error) {
        const errorParse = handleErrorUtil(error);
        loadingStore.stopLoading();
        if (setErrorInStore) {
            errorStore.showError({
                message: errorParse.message,
                data: errorParse.meta,
            });
        }
        console.log(errorParse)
        return null;
    } finally {
        if (!errorStore.modalError) {
            loadingStore.stopLoading();
        }
    }
};
