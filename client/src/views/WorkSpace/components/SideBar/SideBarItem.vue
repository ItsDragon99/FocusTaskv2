<template>
    <li>
        <router-link :to="to" :aria-current="isActive ? 'page' : undefined"
            class="relative flex items-center gap-3 rounded px-3 py-1.5 text-sm"
            :class="isActive
                ? 'bg-signal/10 font-semibold text-signal-deep before:absolute before:inset-y-1 before:left-0 before:w-[3px] before:rounded-full before:bg-signal dark:bg-white/10 dark:text-white dark:before:bg-white'
                : 'text-ink-soft hover:bg-rack hover:text-ink dark:text-muted-dark dark:hover:bg-white/10 dark:hover:text-white'">
            <span class="flex h-6 w-6 flex-shrink-0 items-center justify-center"><slot></slot></span>
            <span class="flex-1 truncate">{{ text }}</span>
            <span v-if="badge" class="min-w-[1.4rem] rounded-full bg-signal px-1.5 text-center text-xs font-bold text-white">{{ badge }}</span>
        </router-link>
    </li>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const props = defineProps({
    to: { type: [String, Object], default: '#' },
    text: { type: String, required: true },
    badge: { type: Number, default: 0 },
});

const route = useRoute();
const isActive = computed(() => {
    if (typeof props.to !== 'object') return false;
    if (props.to.params?.projectId) return route.params.projectId === props.to.params.projectId;
    return route.name === props.to.name;
});
</script>
