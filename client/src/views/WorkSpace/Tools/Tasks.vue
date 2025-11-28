<template>
    <div class="w-full min-w-0">
        <div class="mx-auto max-w-4xl space-y-8 px-4 py-8 md:px-8">
            <PageHeader :title="$t('nav.tasks')" :subtitle="$t('myTasks.subtitle')" class="!mb-0" />

            <p v-if="!tasks.length" class="rounded-[2px] border border-dashed border-ink/30 px-5 py-8 text-center text-ink-soft dark:border-white/30 dark:text-muted-dark">
                {{ $t('myTasks.empty') }}
            </p>

            <section v-for="group in groups.filter(g => g.tasks.length)" :key="group.key">
                <h2 class="mb-3 flex items-center gap-2 text-base font-semibold"
                    :class="{ 'text-alert dark:text-alert-light': group.key === 'overdue' }">
                    {{ $t(`buckets.${group.key}`) }}
                    <span class="balloon">{{ group.tasks.length }}</span>
                </h2>
                <ul class="divide-y divide-rule rounded-[2px] border border-rule bg-sheet dark:divide-rule-dark dark:border-rule-dark dark:bg-sheet-dark">
                    <li v-for="task in group.tasks" :key="task._id" class="flex items-center gap-3 px-4 py-3">
                        <input type="checkbox" :checked="task.status === 'completed'" @change="toggle(task)"
                            class="h-4 w-4 cursor-pointer accent-signal" :title="$t(task.status === 'completed' ? 'myTasks.reopen' : 'myTasks.complete')" />
                        <span class="h-4 w-1 flex-shrink-0" :class="PRIORITIES[task.priority ?? 'medium'].dot" :title="PRIORITIES[task.priority ?? 'medium'].label"></span>
                        <span class="flex-1 truncate" :class="{ 'line-through text-muted dark:text-muted-dark': task.status === 'completed' }">
                            {{ task.title }}
                        </span>
                        <router-link v-if="task.project" :to="{ name: 'workspace-project', params: { projectId: task.project._id } }"
                            class="hidden max-w-[10rem] truncate text-xs font-semibold text-signal underline-offset-2 hover:underline sm:block dark:text-signal-light">
                            {{ task.project.name }}
                        </router-link>
                        <span class="w-16 text-right text-xs tabular-nums text-muted dark:text-muted-dark">{{ shortDate(task.due_date) }}</span>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<script setup>
import PageHeader from '@/components/common/PageHeader.vue';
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
