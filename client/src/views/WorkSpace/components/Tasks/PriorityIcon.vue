<template>
    <!-- Three rising bars, filled up to the priority level -->
    <svg viewBox="0 0 14 14" class="h-3.5 w-3.5 shrink-0" role="img" :aria-label="label">
        <title>{{ label }}</title>
        <rect v-for="bar in 3" :key="bar" :x="(bar - 1) * 5" :y="12 - bar * 4" width="3.4" :height="bar * 4 + 2" rx="0.8"
            :class="bar <= level ? 'fill-signal dark:fill-signal-light' : 'fill-rule dark:fill-rule-dark'" />
    </svg>
</template>

<script setup>
import { computed } from 'vue';
import { PRIORITIES } from './taskMeta';

const props = defineProps({ priority: { type: String, default: 'medium' } });
const LEVELS = { low: 1, medium: 2, high: 3 };

const level = computed(() => LEVELS[props.priority] ?? 2);
const label = computed(() => (PRIORITIES[props.priority] ?? PRIORITIES.medium).label);
</script>
