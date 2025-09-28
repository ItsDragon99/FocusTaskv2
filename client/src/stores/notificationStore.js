import { defineStore } from "pinia";
import {
    getNotificationsService, markAsReadService, markAllAsReadService
} from "@/services/notificationService";
import { notificationText } from "@/helpers/notificationText";

const POLL_MS = 60_000;

const showInBrowser = (notification) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    new Notification('FocusTask', { body: notificationText(notification), tag: notification._id });
};

export const useNotificationStore = defineStore('notification', {
    state: () => ({
        items: [],
        loaded: false,
        timer: null,
    }),
    getters: {
        unread: (state) => state.items.filter(n => !n.read).length,
    },
    actions: {
        async fetch() {
            const items = await getNotificationsService();
            if (!items) return;
            if (this.loaded) {
                const known = new Set(this.items.map(n => n._id));
                items.filter(n => !n.read && !known.has(n._id)).forEach(showInBrowser);
            }
            this.items = items;
            this.loaded = true;
        },
        start() {
            if (this.timer) return;
            this.fetch();
            this.timer = setInterval(() => this.fetch(), POLL_MS);
        },
        stop() {
            clearInterval(this.timer);
            this.$reset();
        },
        async markRead(notification) {
            if (notification.read) return;
            if (await markAsReadService(notification._id)) notification.read = true;
        },
        async markAllRead() {
            if (await markAllAsReadService()) this.items.forEach(n => { n.read = true; });
        },
    },
});
