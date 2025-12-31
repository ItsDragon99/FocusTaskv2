<template>
    <div class="w-full min-w-0">
        <div class="mx-auto max-w-4xl space-y-8 px-4 py-8 md:px-8">
            <PageHeader :title="$t('nav.inbox')" :subtitle="$t('inbox.unread', { n: store.unread })" class="!mb-0">
                <div class="flex gap-2">
                    <Button v-if="permission === 'default'" mode="secondary" :action="askPermission">{{ $t('inbox.enablePush') }}</Button>
                    <Button v-if="store.unread" mode="primary" :action="() => store.markAllRead()">{{ $t('inbox.markAll') }}</Button>
                </div>
            </PageHeader>

            <PendingInvitations />

            <section>
                <h2 class="mb-3 text-base font-semibold">{{ $t('inbox.activity') }}</h2>
                <p v-if="!store.items.length" class="rounded-[2px] border border-dashed border-ink/30 px-5 py-8 text-center text-ink-soft dark:border-white/30 dark:text-muted-dark">
                    {{ $t('inbox.empty') }}
                </p>
                <ul v-else class="divide-y divide-rule rounded-[2px] border border-rule bg-sheet dark:divide-rule-dark dark:border-rule-dark dark:bg-sheet-dark">
                    <li v-for="item in store.items" :key="item._id">
                        <button @click="open(item)"
                            class="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-rack dark:hover:bg-white/10"
                            :class="{ 'bg-signal/[0.06] dark:bg-white/5': !item.read }">
                            <span class="h-2 w-2 flex-shrink-0 rounded-full" :class="item.read ? 'bg-transparent' : 'bg-signal dark:bg-white'"></span>
                            <span class="w-24 flex-shrink-0 text-xs text-muted dark:text-muted-dark">{{ $t(`inbox.types.${item.type}`) }}</span>
                            <span class="flex-1 truncate text-sm" :class="{ 'font-semibold': !item.read }">{{ notificationText(item, $t) }}</span>
                            <span class="text-xs text-muted dark:text-muted-dark">{{ timeAgo(item.createdAt) }}</span>
                        </button>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<script setup>
import Button from '@/components/common/Buttons/Button.vue';
import PageHeader from '@/components/common/PageHeader.vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import PendingInvitations from '../components/Invitations/PendingInvitations.vue';
import { useNotificationStore } from '@/stores/notificationStore';
import { notificationText } from '@/helpers/notificationText';
import { dateLocale } from '@/i18n';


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
    const rtf = new Intl.RelativeTimeFormat(dateLocale(), { numeric: 'auto' });
    if (minutes < 60) return rtf.format(-minutes, 'minute');
    if (minutes < 1440) return rtf.format(-Math.round(minutes / 60), 'hour');
    return rtf.format(-Math.round(minutes / 1440), 'day');
};
</script>
