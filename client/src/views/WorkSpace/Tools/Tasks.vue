<template>
    <div class="w-full min-h-screen max-h-screen overflow-y-auto bg-white dark:bg-slate-950 text-black dark:text-white">
        <div class="max-w-4xl mx-auto py-6 px-4 space-y-8">
            <header>
                <h1 class="text-3xl font-bold">Mis tareas</h1>
                <p class="text-sm text-gray-500">Todo lo que tienes asignado en tus proyectos</p>
            </header>

            <p v-if="!tasks.length" class="rounded-xl bg-gray-50 dark:bg-slate-800 py-8 text-center italic text-gray-500">
                No tienes tareas asignadas
            </p>

            <section v-for="group in groups.filter(g => g.tasks.length)" :key="group.key">
                <h2 class="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wide"
                    :class="group.key === 'overdue' ? 'text-red-600' : 'text-gray-600 dark:text-gray-300'">
                    {{ group.label }}
                    <span class="font-normal text-gray-400">{{ group.tasks.length }}</span>
                </h2>
                <ul class="divide-y divide-gray-200 dark:divide-slate-800 rounded-xl border border-gray-200 dark:border-slate-800">
                    <li v-for="task in group.tasks" :key="task._id" class="flex items-center gap-3 px-4 py-3">
                        <input type="checkbox" :checked="task.status === 'completed'" @change="toggle(task)"
                            class="h-4 w-4 accent-[#246FE0]" :title="task.status === 'completed' ? 'Reabrir' : 'Completar'" />
                        <span class="h-2 w-2 flex-shrink-0 rounded-full" :class="PRIORITIES[task.priority ?? 'medium'].dot"></span>
                        <span class="flex-1 truncate" :class="{ 'line-through text-gray-400': task.status === 'completed' }">
                            {{ task.title }}
                        </span>
                        <router-link v-if="task.project" :to="{ name: 'workspace-project', params: { projectId: task.project._id } }"
                            class="hidden sm:block max-w-[10rem] truncate text-xs text-[#246FE0] hover:underline">
                            {{ task.project.name }}
                        </router-link>
                        <span class="w-16 text-right text-xs text-gray-500">{{ shortDate(task.due_date) }}</span>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { getAllMyTasksService, updateTaskService } from '@/services/taskService';
import { groupTasks } from '@/helpers/taskBuckets';
import { PRIORITIES, shortDate } from '../components/Tasks/taskMeta';

const tasks = ref([]);
const groups = computed(() => groupTasks(tasks.value));

onMounted(async () => {
    tasks.value = await getAllMyTasksService() ?? [];
});

const toggle = async (task) => {
    const status = task.status === 'completed' ? 'pending' : 'completed';
    if (await updateTaskService({ _id: task._id, status })) task.status = status;
};
</script>
