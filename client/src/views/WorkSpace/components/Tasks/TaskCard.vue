<template>
    <article :data-id="task._id" @click="$emit('open', task)"
        class="group bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-[#246FE0] cursor-pointer transition-all">
        <div class="flex items-start gap-2">
            <span v-if="priority" :class="priority.dot" class="mt-1.5 h-2 w-2 rounded-full flex-shrink-0"
                :title="`Prioridad ${priority.label}`"></span>
            <h3 class="font-semibold text-sm text-black dark:text-white leading-snug break-words flex-1">{{ task.title }}</h3>
        </div>
        <p v-if="task.description" class="mt-1 text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
            {{ task.description }}
        </p>
        <div class="mt-3 flex items-center justify-between text-xs">
            <span :class="isOverdue(task) ? 'text-red-600 font-semibold' : 'text-gray-500 dark:text-gray-400'">
                {{ shortDate(task.due_date) }}
            </span>
            <div v-if="task.user?.name" class="h-6 w-6" :title="task.user.name">
                <Avatar :user="task.user" />
            </div>
        </div>
    </article>
</template>

<script setup>
import { computed } from 'vue';
import Avatar from '../User/Avatar.vue';
import { PRIORITIES, isOverdue, shortDate } from './taskMeta';

const props = defineProps({ task: { type: Object, required: true } });
defineEmits(['open']);

const priority = computed(() => PRIORITIES[props.task.priority]);
</script>
