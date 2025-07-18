<template>
  <div class="  bg-white dark:bg-slate-900 text-black dark:text-white p-4 rounded shadow">
    <FullCalendar :options="calendarOptions" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'

const props = defineProps({
  events: {
    type: Array,
    required: true,
  },
  editable: {
    type: Boolean,
    default: false,
  },
  droppable: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'day-clicked',
  'event-clicked',
  'event-resized',
  'event-dropped',
  'event-received'
])

const calendarOptions = ref({
  plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
  initialView: 'dayGridMonth',
  headerToolbar: {
    left: 'prev,next today',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay'
  },
  allDaySlot: false,
  editable: props.editable,
  droppable: props.droppable,
  events: props.events,
  eventClick(info) {
    emit('event-clicked', info.event)
  },
  dateClick(info) {
    emit('day-clicked', info.date)
  },
  eventDrop(info) {
    emit('event-dropped', info.event)
  },
  eventResize(info) {
    emit('event-resized', info.event)
  },
})

watch(() => props.events, (newEvents) => {
  calendarOptions.value.events = newEvents
})
</script>
