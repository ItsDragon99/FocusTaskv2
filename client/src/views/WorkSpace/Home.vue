<template>
    <div class="w-full min-h-screen max-h-screen bg-white dark:bg-slate-950 text-black dark:text-white overflow-y-auto">
        <div class="max-w-4xl mx-auto py-6 px-2 space-y-6">
            <h1 class="text-3xl md:text-4xl font-bold">Hola, {{ user?.name }}</h1>
            <PendingInvitations />
        </div>
    </div>
</template>

<script setup>
import { computed } from "vue";
import { useUserStore } from "@/stores/userStore";
import PendingInvitations from "./components/Invitations/PendingInvitations.vue";

const user = computed(() => useUserStore().getUser);
</script>
