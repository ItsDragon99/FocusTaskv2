<template>
  <section class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700 space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-2xl font-semibold">Tareas</h2>
      <div class="flex items-center gap-4">
        <div v-if="onlineMembers.length" class="flex items-center gap-2" title="Viendo este proyecto ahora">
          <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
          <div class="flex -space-x-2">
            <div v-for="member in onlineMembers" :key="member._id" :title="member.name"
              class="h-7 w-7 rounded-full ring-2 ring-white dark:ring-slate-800">
              <Avatar :user="member" />
            </div>
          </div>
        </div>
        <span class="text-sm text-gray-500 dark:text-gray-400">{{ total }} en total</span>
      </div>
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
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import TaskColumn from './TaskColumn.vue';
import TaskDrawer from './TaskDrawer.vue';
import QuickAdd from './QuickAdd.vue';
import Avatar from '../User/Avatar.vue';
import { socket } from '@/realtime/socket';
import { STATUSES } from './taskMeta';
import { getTasksByProjectService, createTaskService, updateTaskService } from '@/services/taskService';

const props = defineProps({
  project: { type: Object, required: true },
  isOwner: { type: Boolean, default: false },
});

const board = reactive(Object.fromEntries(STATUSES.map(s => [s.value, []])));
const selected = ref(null);
const online = ref([]);

const team = computed(() => [props.project.owner, ...props.project.members].filter(Boolean));
const onlineMembers = computed(() => team.value.filter(member => online.value.includes(member._id)));
const total = computed(() => Object.values(board).reduce((sum, list) => sum + list.length, 0));

const loadTasks = async () => {
  const tasks = await getTasksByProjectService(props.project._id) ?? [];
  STATUSES.forEach(({ value }) => { board[value] = tasks.filter(task => task.status === value); });
};

const columnOf = (id) => STATUSES.map(s => s.value).find(status => board[status].some(t => t._id === id));

const dropTask = (id) => {
  const status = columnOf(id);
  if (status) board[status] = board[status].filter(t => t._id !== id);
};

// Used for local changes and for the ones other members make, so applying one twice is harmless
const upsertTask = (task) => {
  const current = columnOf(task._id);
  if (current === task.status) {
    board[current] = board[current].map(t => (t._id === task._id ? task : t));
    return;
  }
  dropTask(task._id);
  board[task.status].unshift(task);
};

const withMember = (task) => {
  const id = String(task.user?._id ?? task.user);
  return { ...task, user: team.value.find(member => member._id === id) ?? { _id: id, name: '' } };
};

const onTaskChanged = ({ op, task }) => {
  if (op === 'delete') dropTask(task._id);
  else upsertTask(withMember(task));
};

const onPresence = ({ projectId, users }) => {
  if (projectId === props.project._id) online.value = users;
};

const join = () => socket.emit('project:join', props.project._id);

onMounted(() => {
  loadTasks();
  socket.on('task:changed', onTaskChanged);
  socket.on('presence', onPresence);
  socket.on('connect', join);
  if (socket.connected) join();
});

onBeforeUnmount(() => {
  socket.emit('project:leave');
  socket.off('task:changed', onTaskChanged);
  socket.off('presence', onPresence);
  socket.off('connect', join);
});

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
  if (task) upsertTask(task);
};

const removeTask = (task) => {
  dropTask(task._id);
  selected.value = null;
};

const replaceTask = (task) => {
  upsertTask(task);
  selected.value = null;
};
</script>
