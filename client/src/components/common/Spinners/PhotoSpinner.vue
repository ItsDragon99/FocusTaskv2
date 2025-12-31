<template>
    <div v-if="condition"
        class="animate-circle absolute inset-0 flex items-center justify-center bg-rack dark:bg-rack-dark">
        <div class="sk-chase">
            <div class="sk-chase-dot"></div>
            <div class="sk-chase-dot"></div>
            <div class="sk-chase-dot"></div>
            <div class="sk-chase-dot"></div>
            <div class="sk-chase-dot"></div>
            <div class="sk-chase-dot"></div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    condition: {
        type: Boolean,
        default: true,
    },
});
</script>
