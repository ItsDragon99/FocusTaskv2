<template>
    <Transition :name="transitionName" mode="out-in">
        <router-view />
    </Transition>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const transitionName = computed(() => route.meta.transition || 'fade')
</script>
