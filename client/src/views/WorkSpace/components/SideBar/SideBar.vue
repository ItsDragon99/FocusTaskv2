<template>
  <aside :class="open ? 'flex' : 'hidden md:flex'"
    class="fixed inset-x-0 bottom-0 top-14 z-30 flex-col border-r border-rule bg-paper dark:border-rule-dark dark:bg-paper-dark md:sticky md:z-0 md:h-[calc(100vh-3.5rem)] md:w-64 md:flex-shrink-0"
    @click="closeOnLink">
    <nav class="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-3 py-4" :aria-label="$t('nav.projects')">
      <ul class="mb-4 space-y-0.5 border-b border-rule pb-4 dark:border-rule-dark md:hidden">
        <SidebarItem :to="{ name: 'workspace-home' }" :text="$t('nav.home')"><HomeIcon /></SidebarItem>
        <SidebarItem :to="{ name: 'workspace-tasks' }" :text="$t('nav.tasks')"><TasksIcon /></SidebarItem>
        <SidebarItem :to="{ name: 'workspace-calendar' }" :text="$t('nav.calendar')"><CalendarIcon /></SidebarItem>
        <SidebarItem :to="{ name: 'workspace-inbox' }" :text="$t('nav.inbox')" :badge="notifications.unread"><InboxIcon /></SidebarItem>
      </ul>

      <h2 class="flex items-center justify-between px-3 pb-2 text-xs font-semibold text-muted dark:text-muted-dark">
        {{ $t('nav.projects') }}
        <span class="balloon !h-5 !min-w-[1.25rem] text-[10px]">{{ projects.length }}</span>
      </h2>
      <ul class="space-y-0.5">
        <SidebarItem v-for="project in projects" :key="project._id"
          :to="{ name: 'workspace-project', params: { projectId: project._id } }" :text="project.name">
          <ProjectTile :project="project" />
        </SidebarItem>
      </ul>
      <p v-if="!projects.length" class="px-3 text-sm text-muted dark:text-muted-dark">{{ $t('nav.noProjects') }}</p>

      <ul class="mt-auto space-y-0.5 border-t border-rule pt-4 dark:border-rule-dark">
        <SidebarItem :to="{ name: 'workspace-subscription' }" :text="$t(user.plan === 'pro' ? 'nav.proPlan' : 'nav.subscription')"><SuscriptionIcon /></SidebarItem>
        <SidebarItem :to="{ name: 'workspace-account' }" :text="$t('nav.account')"><MyAccountIcon /></SidebarItem>
        <SidebarItem :to="{ name: 'workspace-settings' }" :text="$t('nav.settings')"><SettingsIcon /></SidebarItem>
      </ul>
    </nav>
  </aside>
</template>

<script setup>
import { computed, onBeforeUnmount } from "vue";
import SidebarItem from "./SideBarItem.vue";
import ProjectTile from "../Projects/ProjectTile.vue";
import { HomeIcon, InboxIcon, CalendarIcon, MyAccountIcon, SuscriptionIcon, TasksIcon, SettingsIcon } from "@/assets/icons/icons";
import { useUserStore } from "@/stores/userStore";
import { useProjectStore } from "@/stores/projectStore";
import { useNotificationStore } from "@/stores/notificationStore";

defineProps({ open: { type: Boolean, default: false } });
const emit = defineEmits(['close']);

const userStore = useUserStore();
const projectStore = useProjectStore();
const notifications = useNotificationStore();
const user = computed(() => userStore.getUser);
const projects = computed(() => projectStore.projects.filter(p => p._id));

projectStore.fetchProjects();
notifications.start();
onBeforeUnmount(() => notifications.stop());

const closeOnLink = (event) => {
  if (event.target.closest('a')) emit('close');
};
</script>
