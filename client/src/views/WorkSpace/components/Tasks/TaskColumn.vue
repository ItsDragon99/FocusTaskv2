<template>
    <section class="flex flex-col rounded-md bg-rack dark:bg-rack-dark">
        <header class="flex items-center justify-between px-3 pb-1 pt-3">
            <h3 class="text-sm font-semibold text-ink-soft dark:text-muted-dark">{{ title }}</h3>
            <span class="balloon !h-5 !min-w-[1.25rem] text-[11px] text-ink-soft dark:text-muted-dark">{{ tasks.length }}</span>
        </header>
        <VueDraggable v-model="tasks" group="tasks" :animation="160" ghost-class="strip-ghost" :data-status="status"
            @add="onAdd" class="flex min-h-[220px] max-h-[66vh] flex-col gap-1.5 overflow-y-auto p-2">
            <TaskCard v-for="task in tasks" :key="task._id" :task="task" :prefix="prefix" @open="$emit('open', $event)" />
        </VueDraggable>
    </section>
</template>

<script setup>
import { nextTick } from 'vue';
import { VueDraggable } from 'vue-draggable-plus';
import TaskCard from './TaskCard.vue';

const props = defineProps({
    title: String,
    status: { type: String, required: true },
    prefix: { type: String, default: 'FT' },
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

<style scoped>
:deep(.strip-ghost) {
    opacity: 0.35;
    outline: 1px dashed #246FE0;
}
</style>
