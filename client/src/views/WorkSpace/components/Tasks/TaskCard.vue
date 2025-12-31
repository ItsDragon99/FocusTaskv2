<template>
    <article :data-id="task._id" tabindex="0" @click="$emit('open', task)" @keydown.enter="$emit('open', task)"
        class="strip group cursor-pointer select-none rounded bg-sheet p-3 text-ink shadow-card hover:bg-paper dark:bg-sheet-dark dark:text-white dark:hover:bg-[#173a7a]"
        :class="{ 'ring-1 ring-inset ring-alert dark:ring-alert-light': overdue }">
        <h3 class="break-words text-sm font-medium leading-snug" :class="{ 'text-muted line-through decoration-1 dark:text-muted-dark': done }">{{ task.title }}</h3>
        <p v-if="task.description" class="mt-1 truncate text-xs text-muted dark:text-muted-dark">{{ task.description }}</p>

        <div class="mt-3 flex items-center gap-2">
            <PriorityIcon :priority="task.priority" />
            <span class="font-mono text-[11px] font-medium text-ink-soft dark:text-muted-dark">{{ callsign(prefix, task._id) }}</span>
            <span v-if="due" class="rounded px-1.5 py-0.5 text-[11px] font-semibold tabular-nums"
                :class="overdue ? 'bg-alert/10 text-alert dark:bg-alert-light/15 dark:text-alert-light' : 'bg-rack text-ink-soft dark:bg-white/10 dark:text-muted-dark'"
                :title="overdue ? $t('board.overdueTask') : undefined">
                {{ due.day }}, {{ due.time }}
            </span>
            <span v-if="task.user?.name" :title="task.user.name"
                class="ml-auto grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink text-[9px] font-bold dark:border-white">{{ initials(task.user.name) }}</span>
        </div>
    </article>
</template>

<script setup>
import { computed } from 'vue';
import PriorityIcon from './PriorityIcon.vue';
import { isOverdue, callsign, initials, stripTime } from './taskMeta';

const props = defineProps({
    task: { type: Object, required: true },
    prefix: { type: String, default: 'FT' },
});
defineEmits(['open']);

const done = computed(() => props.task.status === 'completed');
const overdue = computed(() => isOverdue(props.task));
const due = computed(() => props.task.due_date ? stripTime(props.task.due_date) : null);
</script>
