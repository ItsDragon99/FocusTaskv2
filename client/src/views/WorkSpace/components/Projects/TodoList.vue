<template>
  <div class="flex items-center justify-center gap-4 w-full h-full p-4">
    <div class="flex-1 h-full grid gap-4 bg-slate-700 p-4 rounded">
      <h1 class="text-white text-center">Pendientes</h1>
      <section 
        v-draggable="[pending, { animation: 150, ghostClass: 'ghost', group: 'tasks', onUpdate, onAdd, onRemove }]"
        class="flex flex-col gap-2 p-4 min-h-[300px] flex-1 bg-gray-500/5 rounded overflow-auto"
        style="cursor: grab;"
        @mousedown="e => e.target.style.cursor = 'grabbing'"
        @mouseup="e => e.target.style.cursor = 'grab'"
      >
        <div v-for="item in pending" :key="item.id" class="h-12 bg-gray-500/5 rounded p-3 text-white">
          {{ item.title }}
        </div>
      </section>
    </div>

    <div class="flex-1 h-full grid gap-4 bg-slate-600 p-4 rounded">
      <h1 class="text-white text-center">En Progreso</h1>
      <section 
        v-draggable="[inProgress, { animation: 150, ghostClass: 'ghost', group: 'tasks', onUpdate, onAdd, onRemove }]"
        class="flex flex-col gap-2 p-4 min-h-[300px] flex-1 bg-gray-500/5 rounded overflow-auto"
        style="cursor: grab;"
        @mousedown="e => e.target.style.cursor = 'grabbing'"
        @mouseup="e => e.target.style.cursor = 'grab'"
      >
        <div v-for="item in inProgress" :key="item.id" class="h-12 bg-gray-500/5 rounded p-3 text-white">
          {{ item.title }}
        </div>
      </section>
    </div>

    <div class="flex-1 h-full grid gap-4 bg-slate-500 p-4 rounded">
      <h1 class="text-white text-center">Completadas</h1>
      <section 
        v-draggable="[completed, { animation: 150, ghostClass: 'ghost', group: 'tasks', onUpdate, onAdd, onRemove }]"
        class="flex flex-col gap-2 p-4 min-h-[300px] flex-1 bg-gray-500/5 rounded overflow-auto"
        style="cursor: grab;"
        @mousedown="e => e.target.style.cursor = 'grabbing'"
        @mouseup="e => e.target.style.cursor = 'grab'"
      >
        <div v-for="item in completed" :key="item.id" class="h-12 bg-gray-500/5 rounded p-3 text-white">
          {{ item.title }}
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { vDraggable } from 'vue-draggable-plus'
// import { fetchTasksByProject } from '@/services/projectServices';
import { categorizeTasksByProgress } from '@/helpers/taskHelpers';
import { watch, ref } from 'vue';

const props = defineProps({
  projectId: {
    type: String,
    required: true
  }
});

var pending = ref([]);
var inProgress = ref([]);
var completed = ref([]);

watch(() => props.projectId, async (newVal) => {
  // const tasks = await fetchTasksByProject(newVal);
  const {pending, inProgress, completed} = categorizeTasksByProgress(tasks);
  pending.value = pending;
  inProgress.value = inProgress;
  completed.value = completed;

}, { immediate: true });

console.log(pending)
  console.log(inProgress)
  console.log(completed)

function onUpdate() {
  console.log('update')
}
function onAdd() {
  console.log('add')
}
function onRemove() {
  console.log('remove')
}
</script>