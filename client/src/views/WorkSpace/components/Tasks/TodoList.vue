<template>
  <section class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700 space-y-6">
    <div class="flex items-baseline justify-between">
      <h2 class="text-2xl font-semibold">Tareas</h2>
      <span class="text-sm text-gray-500 dark:text-gray-400">{{ total }} en total</span>
    </div>

    <QuickAdd :members="team" @create="createFromQuickAdd" />

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <TaskColumn v-for="column in STATUSES" :key="column.value" :title="column.label" :status="column.value"
        v-model="board[column.value]" @moved="moveTask" @open="selected = $event" />
    </div>

    <TaskDrawer v-if="selected" :key="selected._id" :task="selected" :team="team" :isOwner="isOwner"
      @close="selected = null" @updated="replaceTask" @deleted="removeTask" />
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import TaskColumn from './TaskColumn.vue';
import TaskDrawer from './TaskDrawer.vue';
import QuickAdd from './QuickAdd.vue';
import { STATUSES } from './taskMeta';
import { getTasksByProjectService, createTaskService, updateTaskService } from '@/services/taskService';

const props = defineProps({
  project: { type: Object, required: true },
  isOwner: { type: Boolean, default: false },
});

const board = reactive(Object.fromEntries(STATUSES.map(s => [s.value, []])));
const selected = ref(null);

const team = computed(() => [props.project.owner, ...props.project.members].filter(Boolean));
const total = computed(() => Object.values(board).reduce((sum, list) => sum + list.length, 0));

const loadTasks = async () => {
  const tasks = await getTasksByProjectService(props.project._id) ?? [];
  STATUSES.forEach(({ value }) => { board[value] = tasks.filter(task => task.status === value); });
};

onMounted(loadTasks);

const moveTask = async (task, status) => {
  task.status = status;
  if (!await updateTaskService({ _id: task._id, status })) await loadTasks();
};

const endOfToday = () => {
  const date = new Date();
  date.setHours(23, 59, 0, 0);
  return date;
};

const createFromQuickAdd = async ({ title, due_date, priority, user }) => {
  const task = await createTaskService({
    title,
    project: props.project._id,
    status: 'pending',
    due_date: due_date ?? endOfToday(),
    priority: priority ?? 'medium',
    user: user?._id,
  });
  if (task) board.pending.unshift(task);
};

const removeTask = (task) => {
  board[task.status] = board[task.status].filter(t => t._id !== task._id);
  selected.value = null;
};

const replaceTask = (task) => {
  STATUSES.forEach(({ value }) => { board[value] = board[value].filter(t => t._id !== task._id); });
  board[task.status].push(task);
  selected.value = null;
};
</script>
