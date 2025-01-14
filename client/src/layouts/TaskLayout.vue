<template>

    <main>
        <Sidebar>
            <slot></slot>
        </Sidebar>
    </main>
</template>

<script>
import Sidebar from "@/components/WorkSpace/SideBar/SideBar.vue";
export default {
    components: {
        Sidebar
    }
}

</script>