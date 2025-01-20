<template>
    <main class="flex">
        <Sidebar />
        <router-view />
    </main>
</template>

<script>
import Sidebar from "@/views/WorkSpace/components/SideBar/SideBar.vue"

export default {
    components: {
        Sidebar
    },
}
</script>
