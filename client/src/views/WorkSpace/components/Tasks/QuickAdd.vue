<template>
    <form @submit.prevent="submit" class="space-y-2">
        <input v-model="text" type="text" maxlength="140"
            placeholder="Nueva tarea... ej. Revisar PR mañana 5pm !alta @nickname"
            class="w-full rounded-xl border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-sm text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#246FE0]" />
        <div v-if="text.trim()" class="flex flex-wrap gap-2 text-xs">
            <span class="px-2 py-1 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200">
                {{ parsed.title || 'Sin título' }}
            </span>
            <span v-if="parsed.due_date" class="px-2 py-1 rounded-full bg-[#246FE0]/10 text-[#246FE0]">
                {{ parsed.due_date.toLocaleString('es-MX', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) }}
            </span>
            <span v-if="parsed.priority" class="px-2 py-1 rounded-full bg-[#174a96] text-white">
                {{ PRIORITIES[parsed.priority].label }}
            </span>
            <span v-if="parsed.user" class="px-2 py-1 rounded-full bg-[#67acfa]/20 text-[#174a96] dark:text-[#67acfa]">
                {{ parsed.user.name }}
            </span>
            <span class="text-gray-400 self-center">Enter para crear</span>
        </div>
    </form>
</template>

<script setup>
import { computed, ref } from 'vue';
import { parseQuickAdd } from '@/helpers/quickAddParser';
import { PRIORITIES } from './taskMeta';

const props = defineProps({ members: { type: Array, default: () => [] } });
const emit = defineEmits(['create']);

const text = ref('');
const parsed = computed(() => parseQuickAdd(text.value, props.members));

const submit = () => {
    if (parsed.value.title.length < 3) return;
    emit('create', parsed.value);
    text.value = '';
};
</script>
