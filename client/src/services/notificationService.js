import { getNotifications, markAsRead, markAllAsRead } from "@/api/notificationApi";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

const silent = { showLoading: false, setErrorInStore: false };

export const getNotificationsService = tryCatchUtil(async () => {
    const response = await getNotifications();
    return response.data.data;
}, silent);

export const markAsReadService = tryCatchUtil(async (id) => {
    const response = await markAsRead(id);
    return response.status === 204;
}, silent);

export const markAllAsReadService = tryCatchUtil(async () => {
    const response = await markAllAsRead();
    return response.status === 200;
}, silent);
