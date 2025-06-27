<template>
    <div v-if="condition"
        class="animate-circle absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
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
import { defineProps } from 'vue';
const props = defineProps({
    condition: {
        type: Boolean,
        default: true,
    },
});
</script>