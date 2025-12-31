<template>
  <div class="w-full min-w-0">
    <div class="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <PageHeader :title="$t('nav.calendar')" :subtitle="$t('calendar.subtitle')" />
      <div class="focus-calendar rounded-[2px] border border-rule bg-sheet p-4 dark:border-rule-dark dark:bg-sheet-dark">
        <FullCalendar :options="options" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import FullCalendar from '@fullcalendar/vue3';
import PageHeader from '@/components/common/PageHeader.vue';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import esLocale from '@fullcalendar/core/locales/es';
import { useI18n } from 'vue-i18n';
import { getAllMyTasksService, updateTaskService } from '@/services/taskService';
import { isOverdue } from '../components/Tasks/taskMeta';

const COLORS = { high: '#174a96', medium: '#246FE0', low: '#67acfa' };

const router = useRouter();
const { locale } = useI18n();
const tasks = ref([]);

const events = computed(() => tasks.value.filter(task => task.due_date).map(task => ({
  id: task._id,
  title: task.title,
  start: task.due_date,
  color: task.status === 'completed' ? '#E3EBF7' : isOverdue(task) ? '#D3352B' : COLORS[task.priority] ?? COLORS.medium,
  // Light blue needs dark text to stay readable
  textColor: task.status === 'completed' ? '#5A6B88' : !isOverdue(task) && task.priority === 'low' ? '#0F2347' : '#ffffff',
  extendedProps: { task },
})));

const open = ({ event }) => {
  const { task } = event.extendedProps;
  router.push({ name: 'workspace-project', params: { projectId: task.project._id }, query: { task: task._id } });
};

// Dragging keeps the time of day, only the date moves
const move = async ({ event, revert }) => {
  const task = event.extendedProps.task;
  const due = new Date(task.due_date);
  due.setFullYear(event.start.getFullYear(), event.start.getMonth(), event.start.getDate());
  if (await updateTaskService({ _id: task._id, due_date: due.toISOString() })) task.due_date = due.toISOString();
  else revert();
};

const options = computed(() => ({
  plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
  locales: [esLocale],
  locale: locale.value,
  initialView: 'dayGridMonth',
  headerToolbar: { left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek' },
  height: 'auto',
  firstDay: 1,
  eventDisplay: 'block',
  eventTimeFormat: { hour: '2-digit', minute: '2-digit', hour12: false },
  editable: true,
  eventDurationEditable: false,
  events: events.value,
  eventClick: open,
  eventDrop: move,
}));

onMounted(async () => {
  tasks.value = await getAllMyTasksService() ?? [];
});

</script>

<style scoped>
.focus-calendar {
  --fc-border-color: #C9D7EC;
  --fc-today-bg-color: rgba(36, 111, 224, 0.07);
  --fc-button-bg-color: #FFFFFF;
  --fc-button-border-color: #0F2347;
  --fc-button-text-color: #0F2347;
  --fc-button-hover-bg-color: #0F2347;
  --fc-button-hover-border-color: #0F2347;
  --fc-button-active-bg-color: #246FE0;
  --fc-button-active-border-color: #246FE0;
  --fc-event-border-color: transparent;
}
.dark .focus-calendar {
  --fc-border-color: #2D518E;
  --fc-page-bg-color: #11306A;
  --fc-neutral-bg-color: #0B2350;
  --fc-today-bg-color: rgba(255, 255, 255, 0.07);
  --fc-button-bg-color: transparent;
  --fc-button-text-color: #FFFFFF;
  --fc-button-border-color: rgba(255, 255, 255, 0.7);
  --fc-button-hover-bg-color: #FFFFFF;
  --fc-button-hover-border-color: #FFFFFF;
  --fc-button-active-bg-color: #FFFFFF;
  --fc-button-active-border-color: #FFFFFF;
}
.focus-calendar :deep(.fc-button:hover) { color: #FFFFFF; }
.dark .focus-calendar :deep(.fc-button:hover),
.dark .focus-calendar :deep(.fc-button-active) { color: #0F2347; }
.focus-calendar :deep(.fc-toolbar-title) {
  font-stretch: 125%;
  font-weight: 700;
  font-size: 1.3rem;
}
.focus-calendar :deep(.fc-toolbar-title)::first-letter {
  text-transform: uppercase;
}
.focus-calendar :deep(.fc-col-header-cell) {
  font-weight: 600;
  font-size: 0.8125rem;
  color: #5A6B88;
  padding: 4px 0;
}
.dark .focus-calendar :deep(.fc-col-header-cell) { color: #9DB4DA; }
.focus-calendar :deep(.fc-col-header),
.focus-calendar :deep(.fc-daygrid-body),
.focus-calendar :deep(.fc-scrollgrid-sync-table),
.focus-calendar :deep(.fc-timegrid-body),
.focus-calendar :deep(.fc-timegrid-slots table),
.focus-calendar :deep(.fc-timegrid-cols table) {
  width: 100% !important;
}
.focus-calendar :deep(.fc-button) {
  border-radius: 3px;
  border-width: 2px;
  font-weight: 600;
  font-size: 0.875rem;
  text-transform: capitalize;
  box-shadow: none !important;
}
.focus-calendar :deep(.fc-button-active) {
  color: #fff;
}
.focus-calendar :deep(.fc-event) {
  border-radius: 1px;
  padding: 0 3px;
  cursor: pointer;
}
.focus-calendar :deep(.fc-event-time) {
  flex-shrink: 0;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
</style>
