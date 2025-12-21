<template>
    <section v-if="data" :aria-label="$t('analytics.title')">
        <h2 class="sr-only">{{ $t('analytics.title') }}</h2>
        <div class="grid gap-px overflow-hidden rounded-[2px] border border-rule bg-rule lg:grid-cols-3 dark:border-rule-dark dark:bg-rule-dark">
            <figure class="bg-sheet p-4 dark:bg-sheet-dark">
                <figcaption class="mb-3 text-sm font-bold">{{ $t('analytics.load') }}</figcaption>
                <ul class="space-y-2">
                    <li v-for="row in data.team" :key="row.user?._id ?? 'none'" class="text-sm"
                        :title="$t('analytics.loadTitle', { open: row.open, overdue: row.overdue, done: row.done })">
                        <div class="flex justify-between gap-2">
                            <span class="truncate">{{ row.user?.name ?? $t('analytics.unassigned') }}</span>
                            <span class="text-xs tabular-nums text-muted dark:text-muted-dark">
                                {{ row.open }}<span v-if="row.overdue" class="ml-1 font-semibold text-alert dark:text-alert-light">({{ $t('analytics.overdueShort', row.overdue) }})</span>
                            </span>
                        </div>
                        <div class="mt-1 flex h-2 gap-[2px] bg-rack dark:bg-white/10">
                            <div class="bg-signal dark:bg-signal-light" :style="{ width: pct(row.open - row.overdue, maxOpen) }"></div>
                            <div class="bg-alert" :style="{ width: pct(row.overdue, maxOpen) }"></div>
                        </div>
                    </li>
                </ul>
                <p class="mt-2 text-xs text-muted dark:text-muted-dark">{{ $t('analytics.loadNote') }}</p>
            </figure>

            <figure class="bg-sheet p-4 dark:bg-sheet-dark">
                <figcaption class="mb-3 text-sm font-bold">{{ $t('analytics.weekly') }}</figcaption>
                <div class="flex h-32 items-end gap-1.5">
                    <div v-for="week in weeks" :key="week.key" class="flex h-full flex-1 flex-col justify-end"
                        :title="$t('analytics.weekTitle', { n: week.count, date: week.label })">
                        <span class="mb-1 text-center text-[11px] font-semibold tabular-nums">{{ week.count || '' }}</span>
                        <div class="rounded-t-[3px] bg-signal dark:bg-signal-light" :style="{ height: pct(week.count, maxWeek) }"></div>
                    </div>
                </div>
                <div class="mt-1 flex gap-1.5 border-t border-rule pt-1 dark:border-rule-dark">
                    <span v-for="week in weeks" :key="week.key" class="flex-1 whitespace-nowrap text-center text-[10px] tabular-nums text-muted dark:text-muted-dark">{{ week.label }}</span>
                </div>
            </figure>

            <figure class="bg-sheet p-4 dark:bg-sheet-dark">
                <figcaption class="mb-3 text-sm font-bold">{{ $t('analytics.focus') }}</figcaption>
                <p v-if="!data.focus.length" class="text-sm text-muted dark:text-muted-dark">{{ $t('analytics.noFocus') }}</p>
                <ul v-else class="space-y-2">
                    <li v-for="row in data.focus" :key="row.user?._id" class="text-sm"
                        :title="$t('analytics.focusTitle', { minutes: row.minutes, sessions: row.sessions })">
                        <div class="flex justify-between gap-2">
                            <span class="truncate">{{ row.user?.name }}</span>
                            <span class="text-xs tabular-nums text-muted dark:text-muted-dark">{{ duration(row.minutes) }}</span>
                        </div>
                        <div class="mt-1 h-2 bg-rack dark:bg-white/10">
                            <div class="h-full bg-signal-deep dark:bg-signal-light" :style="{ width: pct(row.minutes, maxFocus) }"></div>
                        </div>
                    </li>
                </ul>
            </figure>
        </div>
    </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { getProjectAnalyticsService } from '@/services/projectServices';
import { dayKey } from '@/helpers/heatmap';
import { dateLocale } from '@/i18n';
import { socket } from '@/realtime/socket';

const props = defineProps({ project: { type: Object, required: true } });
const data = ref(null);

const pct = (value, max) => `${max ? (value / max) * 100 : 0}%`;
const duration = (minutes) => minutes >= 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes} min`;

const maxOpen = computed(() => Math.max(1, ...data.value.team.map(row => row.open)));
const maxFocus = computed(() => Math.max(1, ...data.value.focus.map(row => row.minutes)));

// Eight Monday slots ending this week, empty weeks included
const weeks = computed(() => {
    const counts = new Map(data.value.completedPerWeek.map(({ week, count }) => [dayKey(new Date(week)), count]));
    const monday = new Date();
    monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    return Array.from({ length: 8 }, (_, index) => {
        const date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() - (7 - index) * 7);
        return { key: dayKey(date), count: counts.get(dayKey(date)) ?? 0, label: date.toLocaleDateString(dateLocale(), { day: 'numeric', month: 'numeric' }) };
    });
});
const maxWeek = computed(() => Math.max(1, ...weeks.value.map(week => week.count)));

const load = async () => {
    data.value = await getProjectAnalyticsService(props.project._id) ?? data.value;
};

// Board changes arrive over the socket; refresh shortly after so bursts of moves cost one request
let timer;
const refresh = () => {
    clearTimeout(timer);
    timer = setTimeout(load, 800);
};

onMounted(() => {
    load();
    socket.on('task:changed', refresh);
});
onBeforeUnmount(() => {
    clearTimeout(timer);
    socket.off('task:changed', refresh);
});
</script>
