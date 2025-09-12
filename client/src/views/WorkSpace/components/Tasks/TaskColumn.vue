<template>
    <div class="flex flex-col rounded-2xl bg-gray-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-700">
        <header class="flex items-center justify-between px-4 py-3">
            <h3 class="text-sm font-bold uppercase tracking-wide text-gray-700 dark:text-gray-200">{{ title }}</h3>
            <span class="text-xs font-semibold text-[#246FE0]">{{ tasks.length }}</span>
        </header>
        <VueDraggable v-model="tasks" group="tasks" :animation="180" ghost-class="opacity-40" :data-status="status"
            @add="onAdd" class="flex flex-col gap-3 px-3 pb-3 min-h-[200px] max-h-[60vh] overflow-y-auto">
            <TaskCard v-for="task in tasks" :key="task._id" :task="task" @open="$emit('open', $event)" />
        </VueDraggable>
    </div>
</template>

<script setup>
import { nextTick } from 'vue';
import { VueDraggable } from 'vue-draggable-plus';
import TaskCard from './TaskCard.vue';

const props = defineProps({
    title: String,
    status: { type: String, required: true },
});
const tasks = defineModel({ type: Array, default: () => [] });
const emit = defineEmits(['open', 'moved']);

// The model is updated after the add event fires
const onAdd = async (event) => {
    const id = event.item.dataset.id;
    await nextTick();
    const task = tasks.value.find(t => t._id === id);
    if (task) emit('moved', task, props.status);
};
</script>
