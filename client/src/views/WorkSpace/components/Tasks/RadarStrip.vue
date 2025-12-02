<template>
    <div class="flex items-stretch gap-3 text-ink dark:text-white" :aria-label="$t('buckets.week')">
        <button type="button" :disabled="!overdue" @click="$emit('overdue')"
            class="flex w-20 flex-shrink-0 flex-col justify-center rounded border px-2 text-left"
            :class="overdue ? 'border-alert bg-alert text-white hover:bg-[#A8271F]' : 'border-rule bg-sheet text-muted dark:border-rule-dark dark:bg-sheet-dark dark:text-muted-dark'">
            <span class="font-wide text-xl font-bold leading-none">{{ overdue }}</span>
            <span class="text-xs">{{ $t('board.overdue', overdue) }}</span>
        </button>

        <div class="relative h-16 flex-1 overflow-hidden rounded border border-rule bg-sheet dark:border-rule-dark dark:bg-sheet-dark">
            <div v-for="day in days" :key="day.at" class="absolute inset-y-0 border-l border-rule dark:border-rule-dark"
                :style="{ left: `${day.at}%` }">
                <span class="absolute bottom-1 left-1 whitespace-nowrap text-[11px] text-muted dark:text-muted-dark">{{ dayLabel(day.date) }}</span>
            </div>
            <div class="absolute inset-y-0 left-0 w-0.5 bg-signal" :title="$t('board.now')"></div>

            <button v-for="mark in marks" :key="`${mark.kind}-${mark.task._id}`" type="button"
                @click="$emit('open', mark.task)" :title="markTitle(mark)"
                class="absolute -translate-x-1/2"
                :style="{ left: `${Math.max(mark.at, 0.6)}%`, top: `${6 + mark.row * 13}px` }">
                <span v-if="mark.kind === 'due'" class="block h-2.5 w-1.5 rounded-[1px]" :class="PRIORITIES[mark.task.priority ?? 'medium'].dot"></span>
                <span v-else class="block h-2.5 w-2.5 rotate-45 border border-signal bg-sheet dark:border-white dark:bg-sheet-dark"></span>
            </button>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { radarMarks, radarDays } from '@/helpers/radar';
import { PRIORITIES } from './taskMeta';
import { t, dateLocale } from '@/i18n';

const props = defineProps({ tasks: { type: Array, default: () => [] } });
defineEmits(['open', 'overdue']);

const now = new Date();
const result = computed(() => radarMarks(props.tasks, now));
const marks = computed(() => result.value.marks);
const overdue = computed(() => result.value.overdue);
const days = radarDays(now);

const dayLabel = (date) => date.toLocaleDateString(dateLocale(), { weekday: 'short', day: 'numeric' }).replace('.', '');
const markTitle = ({ kind, task }) => {
    const when = new Date(kind === 'due' ? task.due_date : task.remindAt)
        .toLocaleString(dateLocale(), { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    return t(kind === 'due' ? 'board.dueMark' : 'board.reminderMark', { when, title: task.title });
};
</script>
