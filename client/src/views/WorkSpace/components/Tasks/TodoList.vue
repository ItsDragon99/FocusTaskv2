<template>
  <section class="space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 class="sr-only">{{ $t('board.title') }}</h2>
      <slot name="toolbar"></slot>
      <div class="flex items-center gap-4">
        <div v-if="onlineMembers.length" class="flex items-center gap-2" :title="$t('board.online')">
          <span class="h-2 w-2 rounded-full bg-signal dark:bg-white"></span>
          <div class="flex -space-x-2">
            <div v-for="member in onlineMembers" :key="member._id" :title="member.name"
              class="h-7 w-7 rounded-full ring-2 ring-paper dark:ring-paper-dark">
              <Avatar :user="member" />
            </div>
          </div>
        </div>
        <span class="text-sm text-muted dark:text-muted-dark">{{ $t('board.strips', total) }}</span>
      </div>
    </div>

    <RadarStrip :tasks="allTasks" @open="selected = $event" @overdue="openFirstOverdue" />

    <QuickAdd :members="team" @create="createFromQuickAdd" />

    <div class="grid grid-cols-1 gap-3 lg:grid-cols-3">
      <TaskColumn v-for="column in STATUSES" :key="column.value" :title="column.label" :status="column.value" :prefix="prefix"
        v-model="board[column.value]" @moved="moveTask" @open="selected = $event" />
    </div>

    <TaskDrawer v-if="selected" :key="selected._id" :task="selected" :team="team" :isOwner="isOwner" :prefix="prefix"
      @close="selected = null" @updated="replaceTask" @deleted="removeTask" />
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import TaskColumn from './TaskColumn.vue';
import TaskDrawer from './TaskDrawer.vue';
import QuickAdd from './QuickAdd.vue';
import RadarStrip from './RadarStrip.vue';
import Avatar from '../User/Avatar.vue';
import { socket } from '@/realtime/socket';
import { STATUSES, projectPrefix, isOverdue } from './taskMeta';
import { getTasksByProjectService, createTaskService, updateTaskService } from '@/services/taskService';

const props = defineProps({
  project: { type: Object, required: true },
  isOwner: { type: Boolean, default: false },
});

const board = reactive(Object.fromEntries(STATUSES.map(s => [s.value, []])));
const selected = ref(null);
const online = ref([]);

const prefix = computed(() => projectPrefix(props.project.name));
const team = computed(() => [props.project.owner, ...props.project.members].filter(Boolean));
const onlineMembers = computed(() => team.value.filter(member => online.value.includes(member._id)));
const allTasks = computed(() => Object.values(board).flat());
const total = computed(() => allTasks.value.length);

const openFirstOverdue = () => {
  selected.value = allTasks.value.filter(isOverdue).sort((a, b) => new Date(a.due_date) - new Date(b.due_date))[0] ?? null;
};

const route = useRoute();

const loadTasks = async () => {
  const tasks = await getTasksByProjectService(props.project._id) ?? [];
  STATUSES.forEach(({ value }) => { board[value] = tasks.filter(task => task.status === value); });
  // Search results link here with ?task=<id>
  if (route.query.task) selected.value = tasks.find(task => task._id === route.query.task) ?? null;
};

const onBoardKey = (event) => {
  if (!['j', 'k'].includes(event.key) || selected.value || event.metaKey || event.ctrlKey) return;
  if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  const strips = [...document.querySelectorAll('article.strip')];
  const current = strips.indexOf(document.activeElement);
  const next = strips[event.key === 'j' ? current + 1 : Math.max(current - 1, 0)];
  if (!next) return;
  event.preventDefault();
  next.focus();
  next.scrollIntoView({ block: 'nearest' });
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
  document.addEventListener('keydown', onBoardKey);
});

onBeforeUnmount(() => {
  socket.emit('project:leave');
  socket.off('task:changed', onTaskChanged);
  socket.off('presence', onPresence);
  socket.off('connect', join);
  document.removeEventListener('keydown', onBoardKey);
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
