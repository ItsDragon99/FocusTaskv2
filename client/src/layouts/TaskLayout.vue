<template>
  <main class="flex md:flex-row flex-col min-h-screen">
    <Sidebar />
    <router-view v-slot="{ Component }" :key="$route.fullPath">
      <transition name="workspace-transition" mode="out-in" appear>
        <component :is="Component" />
      </transition>
    </router-view>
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