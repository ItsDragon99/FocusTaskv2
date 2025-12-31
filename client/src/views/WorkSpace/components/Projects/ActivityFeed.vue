<template>
    <section class="max-w-3xl">
        <h2 class="sr-only">{{ $t('inbox.activity') }}</h2>
        <p v-if="!entries.length" class="text-sm text-muted dark:text-muted-dark">{{ $t('feed.empty') }}</p>
        <ol class="max-w-3xl divide-y divide-rule dark:divide-rule-dark">
            <li v-for="entry in entries" :key="entry._id" class="flex items-start gap-3 py-2.5 text-sm">
                <div class="h-7 w-7 flex-shrink-0"><Avatar :user="entry.actor" /></div>
                <p class="flex-1 min-w-0 break-words">
                    <span class="font-semibold">{{ entry.actor.name }}</span>
                    {{ activityText(entry, $t) }}
                </p>
                <time class="flex-shrink-0 text-xs tabular-nums text-muted dark:text-muted-dark" :datetime="entry.createdAt">{{ when(entry.createdAt) }}</time>
            </li>
        </ol>
        <button v-if="hasMore" @click="loadMore" class="mt-4 text-sm font-semibold text-signal underline-offset-4 hover:underline dark:text-signal-light">{{ $t('feed.more') }}</button>
    </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import Avatar from '../User/Avatar.vue';
import { socket } from '@/realtime/socket';
import { getProjectActivityService } from '@/services/projectServices';
import { activityText } from '@/helpers/activityText';
import { t, dateLocale } from '@/i18n';

const PAGE_SIZE = 30;

const props = defineProps({
    project: { type: Object, required: true },
});

const entries = ref([]);
const hasMore = ref(false);

const team = computed(() => [props.project.owner, ...props.project.members].filter(Boolean));
const member = (id) => team.value.find(m => m._id === String(id)) ?? { _id: String(id), name: t('common.someone') };

const when = (date) => new Date(date).toLocaleString(dateLocale(), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const loadMore = async () => {
    const before = entries.value.at(-1)?.createdAt;
    const page = await getProjectActivityService(props.project._id, before) ?? [];
    entries.value.push(...page);
    hasMore.value = page.length === PAGE_SIZE;
};

// Live entries come straight from the change stream, so actor and target are plain ids
const onActivity = (entry) => {
    if (entry.project !== props.project._id || entries.value.some(e => e._id === entry._id)) return;
    entries.value.unshift({ ...entry, actor: member(entry.actor), target: entry.target && member(entry.target) });
};

onMounted(() => {
    loadMore();
    socket.on('activity', onActivity);
});

onBeforeUnmount(() => socket.off('activity', onActivity));
</script>
