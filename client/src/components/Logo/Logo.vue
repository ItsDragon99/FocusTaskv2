<template>
    <span class="inline-flex items-center font-wide text-[1.4rem] font-bold leading-none tracking-tight"
        :class="onBlue ? 'text-white' : 'text-ink dark:text-white'" aria-label="FocusTask">
        <span aria-hidden="true">F</span>
        <!-- The o is a registration mark: the point a drawing is aligned to -->
        <svg aria-hidden="true" viewBox="0 0 24 24" class="mx-[0.02em] h-[0.78em] w-[0.78em] translate-y-[0.04em]" fill="none"
            :stroke="onBlue ? '#FFFFFF' : '#246FE0'" stroke-width="2.6">
            <circle cx="12" cy="12" r="7.4" />
            <path d="M12 0v8M12 16v8M0 12h8M16 12h8" stroke-width="2" />
        </svg>
        <span aria-hidden="true">cus</span>
        <span aria-hidden="true">Task</span>
    </span>
</template>

<script setup>
defineProps({ onBlue: { type: Boolean, default: false } });
</script>
