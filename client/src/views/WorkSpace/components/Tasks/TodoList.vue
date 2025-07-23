<template>
  <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700">
    <h2 class="text-2xl font-semibold mb-4">Tareas</h2>
    <p class="mb-4 text-gray-600 dark:text-gray-300">
      Aquí puedes ver y organizar todas las tareas asociadas a este proyecto. Arrastra y suelta para cambiar el estado de cada tarea según su progreso.
    </p>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full h-full p-2 md:p-6 rounded-2xl">

      <SectionTodo title="Pendientes" :items="pending" group="tasks" status="pending"
        bgColor="bg-red-50 dark:bg-red-900/20" :onUpdate="onUpdate" :onAdd="onAdd" :onRemove="onRemove" />

      <SectionTodo title="En Progreso" :items="inProgress" group="tasks" status="inProgress"
        bgColor="bg-yellow-50 dark:bg-yellow-900/20" :onUpdate="onUpdate" :onAdd="onAdd" :onRemove="onRemove" />

      <SectionTodo title="Completadas" :items="completed" group="tasks" status="completed"
        bgColor="bg-green-50 dark:bg-green-900/20" :onUpdate="onUpdate" :onAdd="onAdd" :onRemove="onRemove" />
    </div>
  </div>

</template>


<script setup>
import { ref, computed } from 'vue'
import SectionTodo from './SectionTodo.vue'

const props = defineProps({
  projectId: {
    type: String,
    required: true
  }
})

const allTasks = ref([
  {
    id: 1,
    title: 'Diseñar landing page',
    description: 'Crear el diseño visual de la landing page principal del proyecto.',
    due_date: new Date('2025-08-05'),
    priority: 'high',
    status: 'pending',
    user: '64b1c2fabc1234567890abcd',
    project: '64a9f5babc1234567890abcd'
  },
  {
    id: 2,
    title: 'Escribir documentación de API',
    description: 'Documentar todos los endpoints de la API REST del backend.',
    due_date: new Date('2025-07-25'),
    priority: 'medium',
    status: 'in-progress',
    user: '64b1c2fabc1234567890abcd',
    project: '64a9f5babc1234567890abcd'
  },
  {
    id: 3,
    title: 'Probar formularios',
    description: 'Verificar que los formularios funcionen correctamente en desktop y mobile.',
    due_date: new Date('2025-07-23'),
    priority: 'low',
    status: 'completed',
    user: '64b1c2fabc1234567890abcd',
    project: '64a9f5babc1234567890abcd'
  },
  {
    id: 4,
    title: 'Configurar CI/CD',
    description: 'Automatizar el proceso de despliegue usando GitHub Actions y Vercel.',
    due_date: new Date('2025-08-01'),
    priority: 'high',
    status: 'pending',
    user: '64b1c2fabc1234567890abcd',
    project: '64a9f5babc1234567890abcd'
  },
  {
    id: 5,
    title: 'Auditoría de accesibilidad',
    description: 'Revisar accesibilidad en todas las vistas principales con Lighthouse.',
    due_date: new Date('2025-08-03'),
    priority: 'medium',
    status: 'in-progress',
    user: '64b1c2fabc1234567890abcd',
    project: '64a9f5babc1234567890abcd'
  }
])


const pending = computed(() => allTasks.value.filter(task => task.status === 'pending'))
const inProgress = computed(() => allTasks.value.filter(task => task.status === 'inProgress'))
const completed = computed(() => allTasks.value.filter(task => task.status === 'completed'))

function onUpdate(event) {
  console.log('🔄 update', event)
}
function onAdd(event) {
  const movedId = parseInt(event.item.dataset.id)
  console.log(movedId)
  const task = allTasks.value.find(t => t.id === movedId)
  if (!task) return

  const newStatus = event.to.dataset.status
  if (newStatus) {
    task.status = newStatus
    console.log(`✅ "${task.title}" ahora es ${newStatus}`)
  }
}

function onRemove(event) {
  console.log('❌ remove', event)
}
</script>
