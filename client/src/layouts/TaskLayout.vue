<template>
  <div class="min-h-screen bg-sheet text-ink dark:bg-paper-dark dark:text-white">
    <TopBar :menu-open="menuOpen" @search="palette?.show()" @toggle-menu="menuOpen = !menuOpen" />
    <div class="flex">
      <Sidebar :open="menuOpen" @close="menuOpen = false" />
      <main class="min-w-0 flex-1">
        <router-view v-slot="{ Component }" :key="`${$route.fullPath}#${pageVersion}`">
          <transition name="workspace-transition" mode="out-in" appear>
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
    <CommandPalette ref="palette" />
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import { pageVersion } from "@/helpers/pageReplay";
import TopBar from "@/views/WorkSpace/components/SideBar/TopBar.vue";
import Sidebar from "@/views/WorkSpace/components/SideBar/SideBar.vue";
import CommandPalette from "@/components/common/CommandPalette.vue";

const palette = ref(null);
const menuOpen = ref(false);

// While the mobile menu is open the page behind it must not scroll
watch(menuOpen, (open) => { document.body.style.overflow = open ? 'hidden' : ''; });
const route = useRoute();
watch(() => route.fullPath, () => { menuOpen.value = false; });
</script>
