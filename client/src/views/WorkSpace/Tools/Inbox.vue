<template>
    <div class="w-full min-h-screen max-h-screen overflow-y-auto bg-white dark:bg-slate-950 text-black dark:text-white">
        <div class="max-w-4xl mx-auto py-6 px-4 space-y-6">
            <header class="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 class="text-3xl font-bold">Inbox</h1>
                    <p class="text-sm text-gray-500">{{ store.unread }} sin leer</p>
                </div>
                <div class="flex gap-3 text-sm">
                    <button v-if="permission === 'default'" @click="askPermission"
                        class="font-medium text-[#246FE0] hover:underline">Activar avisos del navegador</button>
                    <button v-if="store.unread" @click="store.markAllRead()"
                        class="font-medium text-[#246FE0] hover:underline">Marcar todo como leído</button>
                </div>
            </header>

            <PendingInvitations />

            <section>
                <h2 class="mb-3 text-sm font-bold uppercase tracking-wide text-gray-600 dark:text-gray-300">Actividad</h2>
                <p v-if="!store.items.length" class="rounded-xl bg-gray-50 dark:bg-slate-800 py-8 text-center italic text-gray-500">
                    Nada por aquí todavía
                </p>
                <ul v-else class="divide-y divide-gray-200 dark:divide-slate-800 rounded-xl border border-gray-200 dark:border-slate-800">
                    <li v-for="item in store.items" :key="item._id">
                        <button @click="open(item)"
                            class="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-slate-900"
                            :class="{ 'bg-[#246FE0]/5': !item.read }">
                            <span class="h-2 w-2 flex-shrink-0 rounded-full" :class="item.read ? 'bg-transparent' : 'bg-[#246FE0]'"></span>
                            <span class="w-24 flex-shrink-0 text-xs font-semibold uppercase tracking-wide text-gray-500">{{ LABELS[item.type] }}</span>
                            <span class="flex-1 truncate text-sm" :class="{ 'font-semibold': !item.read }">{{ notificationText(item) }}</span>
                            <span class="text-xs text-gray-500">{{ timeAgo(item.createdAt) }}</span>
                        </button>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import PendingInvitations from '../components/Invitations/PendingInvitations.vue';
import { useNotificationStore } from '@/stores/notificationStore';
import { notificationText } from '@/helpers/notificationText';

const LABELS = { reminder: 'Recordatorio', assigned: 'Asignada', comment: 'Comentario', invitation: 'Invitación', billing: 'Pago' };

const store = useNotificationStore();
const router = useRouter();
const permission = ref('Notification' in window ? Notification.permission : 'denied');

const askPermission = async () => {
    permission.value = await Notification.requestPermission();
};

const open = async (item) => {
    await store.markRead(item);
    if (item.type === 'billing') return router.push({ name: 'workspace-subscription' });
    if (item.type !== 'invitation' && item.project)
        router.push({ name: 'workspace-project', params: { projectId: item.project } });
};

const timeAgo = (date) => {
    const minutes = Math.round((Date.now() - new Date(date)) / 60000);
    const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });
    if (minutes < 60) return rtf.format(-minutes, 'minute');
    if (minutes < 1440) return rtf.format(-Math.round(minutes / 60), 'hour');
    return rtf.format(-Math.round(minutes / 1440), 'day');
};
</script>
