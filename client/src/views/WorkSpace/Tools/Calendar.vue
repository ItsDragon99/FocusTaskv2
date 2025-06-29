<template>
  <div class="wrapper">
    <Calendar
      :events="events"
      :editable="true"
      :droppable="true"
      @day-clicked="handleDayClick"
      @event-clicked="handleEventClick"
    />
  </div>
</template>

<script setup>
import Calendar from '../components/Common/Calendar.vue'
import { ref } from 'vue'

const events = ref([
  {
    id: 1,
    title: 'Evento 1',
    start: '2025-07-01T12:30:00',
    end: '2025-07-01T16:30:00'
  },
  {
    id: 2,
    title: 'Evento 2',
    start: '2025-07-03T17:30:00',
    end: '2025-07-03T21:30:00'
  }
])

function handleDayClick(date) {
  console.log('Día clickeado:', date)
}

function handleEventClick(event) {
  console.log('Evento clickeado:', event)
}
</script>

<style>
.wrapper {
  margin: 2rem;
}
</style>
