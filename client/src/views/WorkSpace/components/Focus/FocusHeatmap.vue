<template>
    <section :aria-label="$t('heatmap.title')">
        <h2 class="mb-1 text-base font-semibold">{{ $t('heatmap.title') }}</h2>
        <p class="mb-3 text-sm text-muted dark:text-muted-dark">
            <template v-if="totalMinutes">{{ $t('heatmap.summary', { hours: hours, streak }, streak) }}</template>
            <template v-else>{{ $t('heatmap.empty') }}</template>
        </p>
        <div class="overflow-x-auto rounded-[2px] border border-rule bg-sheet p-4 dark:border-rule-dark dark:bg-sheet-dark">
            <svg :width="width" :height="height" role="img" :aria-label="$t('heatmap.title')" class="block">
                <text v-for="label in monthLabels" :key="label.x" :x="label.x" y="9" class="fill-muted text-[10px] dark:fill-muted-dark">{{ label.text }}</text>
                <text v-for="row in [0, 2, 4]" :key="row" x="0" :y="TOP + row * STEP + 9" class="fill-muted text-[10px] dark:fill-muted-dark">{{ weekdayLabel(row) }}</text>
                <g v-for="(week, column) in weeks" :key="column">
                    <template v-for="(cell, row) in week" :key="row">
                        <rect v-if="cell" :x="LEFT + column * STEP" :y="TOP + row * STEP" :width="CELL" :height="CELL" rx="1"
                            :class="`heat-${cell.level}`">
                            <title>{{ $t('heatmap.cell', { minutes: cell.minutes, date: cellDate(cell.date) }) }}</title>
                        </rect>
                    </template>
                </g>
            </svg>
            <div class="mt-2 flex items-center justify-end gap-1 text-[10px] text-muted dark:text-muted-dark">
                {{ $t('heatmap.less') }}
                <span v-for="level in 5" :key="level" class="h-[10px] w-[10px] rounded-[1px]" :class="`heat-${level - 1}`"></span>
                {{ $t('heatmap.more') }}
            </div>
        </div>
    </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { heatmapWeeks, currentStreak } from '@/helpers/heatmap';
import { getFocusHeatmapService } from '@/services/focusService';
import { dateLocale } from '@/i18n';

const CELL = 11;
const STEP = 14;
const LEFT = 28;
const TOP = 16;

const days = ref([]);
const weeks = computed(() => heatmapWeeks(days.value));
const width = LEFT + 53 * STEP;
const height = TOP + 7 * STEP;

const totalMinutes = computed(() => days.value.reduce((sum, day) => sum + day.minutes, 0));
const hours = computed(() => (Math.round(totalMinutes.value / 6) / 10).toLocaleString(dateLocale()));
const streak = computed(() => currentStreak(days.value));

const monthLabels = computed(() => weeks.value.flatMap((week, column) => {
    const first = week.find(cell => cell?.date.getDate() === 1);
    return first ? [{ x: LEFT + column * STEP, text: first.date.toLocaleDateString(dateLocale(), { month: 'short' }).replace('.', '') }] : [];
}));

const weekdayLabel = (row) => weeks.value[0][row]?.date.toLocaleDateString(dateLocale(), { weekday: 'short' }).replace('.', '');
const cellDate = (date) => date.toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short', year: 'numeric' });

onMounted(async () => {
    days.value = (await getFocusHeatmapService())?.days ?? [];
});
</script>

<style scoped>
/* One blue ramp on paper; on the dark blueprint the ramp runs towards white */
.heat-0 { fill: #E3EBF7; background: #E3EBF7; }
.heat-1 { fill: #B9D5FB; background: #B9D5FB; }
.heat-2 { fill: #67acfa; background: #67acfa; }
.heat-3 { fill: #246FE0; background: #246FE0; }
.heat-4 { fill: #174a96; background: #174a96; }
.dark .heat-0 { fill: #1A3D7C; background: #1A3D7C; }
.dark .heat-1 { fill: #3466B8; background: #3466B8; }
.dark .heat-2 { fill: #67acfa; background: #67acfa; }
.dark .heat-3 { fill: #B5D6FD; background: #B5D6FD; }
.dark .heat-4 { fill: #FFFFFF; background: #FFFFFF; }
</style>
