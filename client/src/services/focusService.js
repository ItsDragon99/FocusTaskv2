import { createFocusSession, getFocusHeatmap } from "@/api/focusApi";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

export const createFocusSessionService = tryCatchUtil(async (task, minutes) => {
    const response = await createFocusSession(task, minutes);
    return response.data.data;
}, { showLoading: false });

export const getFocusHeatmapService = tryCatchUtil(async () => {
    const response = await getFocusHeatmap(Intl.DateTimeFormat().resolvedOptions().timeZone);
    return response.data.data;
}, { showLoading: false, setErrorInStore: false });
