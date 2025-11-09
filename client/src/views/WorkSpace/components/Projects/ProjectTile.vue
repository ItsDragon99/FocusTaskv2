<template>
    <span class="inline-grid shrink-0 place-items-center rounded font-bold text-white" :style="{ background: color }"
        :class="size === 'lg' ? 'h-10 w-10 text-base' : 'h-6 w-6 text-[11px]'" aria-hidden="true">
        {{ initials }}
    </span>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({ project: { type: Object, required: true }, size: { type: String, default: 'sm' } });

// Blue shades only, picked from the id so a project keeps its color everywhere
const SHADES = ['#246FE0', '#174a96', '#0F2347', '#3D8BF2', '#1F5BB8', '#2B4C7E'];

const initials = computed(() => (props.project.name ?? '?').split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase());
const color = computed(() => {
    const id = String(props.project._id ?? props.project.name ?? '');
    let sum = 0;
    for (const char of id) sum += char.charCodeAt(0);
    return SHADES[sum % SHADES.length];
});
</script>
