import axios from "axios";

const NOTIFICATION_ENDPOINT = '/api/v1/notification';

export const getNotifications = () =>
    axios.get(NOTIFICATION_ENDPOINT);

export const markAsRead = (id) =>
    axios.patch(`${NOTIFICATION_ENDPOINT}/${id}/read`);

export const markAllAsRead = () =>
    axios.post(`${NOTIFICATION_ENDPOINT}/read`);
