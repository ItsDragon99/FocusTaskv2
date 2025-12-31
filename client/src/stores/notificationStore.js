import { defineStore } from "pinia";
import {
    getNotificationsService, markAsReadService, markAllAsReadService
} from "@/services/notificationService";
import { notificationText } from "@/helpers/notificationText";
import { t } from "@/i18n";
import { socket } from "@/realtime/socket";

const showInBrowser = (notification) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    new Notification('FocusTask', { body: notificationText(notification, t), tag: notification._id });
};

export const useNotificationStore = defineStore('notification', {
    state: () => ({
        items: [],
        loaded: false,
        listening: false,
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
            if (this.listening) return;
            this.listening = true;
            this.fetch();
            // The event only says something changed; fetching keeps the actor populated
            socket.on('notification', this.fetch);
            socket.on('connect', this.fetch);
            socket.connect();
        },
        stop() {
            socket.off('notification', this.fetch);
            socket.off('connect', this.fetch);
            socket.disconnect();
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
