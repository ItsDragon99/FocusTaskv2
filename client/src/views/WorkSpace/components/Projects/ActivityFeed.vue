<template>
    <section class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700">
        <h2 class="mb-4 text-2xl font-semibold">Actividad</h2>
        <p v-if="!entries.length" class="text-sm italic text-gray-500">Todavía no hay actividad</p>
        <ol class="space-y-3">
            <li v-for="entry in entries" :key="entry._id" class="flex items-start gap-3 text-sm">
                <div class="h-7 w-7 flex-shrink-0"><Avatar :user="entry.actor" /></div>
                <p class="flex-1 min-w-0 break-words">
                    <span class="font-semibold">{{ entry.actor.name }}</span>
                    {{ activityText(entry) }}
                </p>
                <time class="flex-shrink-0 text-xs text-gray-500" :datetime="entry.createdAt">{{ when(entry.createdAt) }}</time>
            </li>
        </ol>
        <button v-if="hasMore" @click="loadMore" class="mt-4 text-sm font-medium text-[#246FE0] hover:underline">Ver más</button>
    </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import Avatar from '../User/Avatar.vue';
import { socket } from '@/realtime/socket';
import { getProjectActivityService } from '@/services/projectServices';
import { activityText } from '@/helpers/activityText';

const PAGE_SIZE = 30;

const props = defineProps({
    project: { type: Object, required: true },
});

const entries = ref([]);
const hasMore = ref(false);

const team = computed(() => [props.project.owner, ...props.project.members].filter(Boolean));
const member = (id) => team.value.find(m => m._id === String(id)) ?? { _id: String(id), name: 'Alguien' };

const when = (date) => new Date(date).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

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
