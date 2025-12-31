<template>
    <Teleport to="body">
        <div class="fixed inset-0 z-[90] flex items-center justify-center bg-paper/60 dark:bg-paper-dark/60" aria-busy="true">
            <PageSpinner />
        </div>
    </Teleport>
</template>
<script setup>
import PageSpinner from '../Spinners/PageSpinner.vue';
</script>
