<template>

    <main >
        <Sidebar>
            <slot></slot>
        </Sidebar>
    </main>
</template>

<script>
import Sidebar from "@/views/WorkSpace/components/SideBar/SideBar.vue"
export default {
    components: {
        Sidebar
    }
}

</script>