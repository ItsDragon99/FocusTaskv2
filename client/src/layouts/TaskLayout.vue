<template>
    <main class="flex md:flex-row flex-col">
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
