<template>
  <main class="flex md:flex-row flex-col min-h-screen">
    <Sidebar />
    <transition name="workspace-transition" mode="out-in" appear>
      <router-view v-slot="{ Component }" :key="$route.fullPath">
        <component :is="Component" />
      </router-view>
    </transition>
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