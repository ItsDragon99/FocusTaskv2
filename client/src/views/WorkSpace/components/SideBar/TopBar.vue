<template>
  <header class="grid-blue sticky top-0 z-40 flex h-14 items-center gap-1 px-2 text-white md:gap-2 md:px-4">
    <button class="grid h-9 w-9 place-items-center rounded hover:bg-white/15 md:hidden" :aria-expanded="menuOpen"
      :aria-label="$t('nav.menu')" @click="$emit('toggleMenu')">
      <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2">
        <path v-if="!menuOpen" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
        <path v-else stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
    <router-link :to="{ name: 'workspace-home' }" :aria-label="$t('nav.home')" class="mr-2 rounded px-1 py-1 text-[0.9rem]">
      <Logo on-blue />
    </router-link>

    <nav class="hidden h-full items-stretch md:flex" :aria-label="$t('nav.main')">
      <router-link v-for="item in NAV" :key="item.name" :to="{ name: item.name }"
        class="flex items-center gap-2 border-b-[3px] px-3 pt-[3px] text-sm font-semibold"
        :class="$route.name === item.name ? 'border-white text-white' : 'border-transparent text-white/80 hover:bg-white/10 hover:text-white'"
        :aria-current="$route.name === item.name ? 'page' : undefined">
        {{ $t(item.label) }}
        <span v-if="item.name === 'workspace-inbox' && notifications.unread"
          class="min-w-[1.25rem] rounded-full bg-white px-1.5 text-center text-xs font-bold text-signal-deep">{{ notifications.unread }}</span>
      </router-link>
    </nav>

    <NewProject v-if="canCreateProject"
      class="ml-2 !w-auto !gap-1.5 !rounded !px-3 !py-1.5 bg-white text-signal-deep hover:bg-signal-light dark:text-signal-deep" />
    <router-link v-else :to="{ name: 'workspace-subscription' }" :class="buttonClass('onBlueOutline')" class="ml-2 hidden sm:inline-flex">
      {{ $t('nav.upgrade') }}
    </router-link>

    <button type="button" @click="$emit('search')"
      class="ml-auto flex h-9 items-center gap-3 rounded border border-white/40 bg-white/15 px-3 text-sm text-white/90 hover:border-white hover:bg-white/20 lg:w-72">
      <SearchIcon class="h-4 w-4" />
      <span class="hidden flex-1 text-left lg:block">{{ $t('nav.search') }}</span>
      <kbd class="hidden rounded-sm border border-white/40 px-1.5 font-mono text-xs lg:block">{{ shortcut }}</kbd>
    </button>
    <router-link :to="{ name: 'workspace-account' }" class="ml-1 h-9 w-9 shrink-0 rounded-full p-0.5 hover:bg-white/20" :aria-label="$t('nav.account')">
      <Avatar :user="user" class="text-sm" />
    </router-link>
  </header>
</template>

<script setup>
import { computed } from "vue";
import Logo from "@/components/Logo/Logo.vue";
import Avatar from "../User/Avatar.vue";
import NewProject from "../Projects/NewProject.vue";
import SearchIcon from "@/assets/icons/SearchIcon.vue";
import { buttonClass } from "@/components/common/Buttons/buttonStyles";
import { useUserStore } from "@/stores/userStore";
import { useProjectStore } from "@/stores/projectStore";
import { useNotificationStore } from "@/stores/notificationStore";

defineProps({ menuOpen: { type: Boolean, default: false } });
defineEmits(['search', 'toggleMenu']);

const NAV = [
  { name: 'workspace-home', label: 'nav.home' },
  { name: 'workspace-tasks', label: 'nav.tasks' },
  { name: 'workspace-calendar', label: 'nav.calendar' },
  { name: 'workspace-inbox', label: 'nav.inbox' },
];

const userStore = useUserStore();
const projectStore = useProjectStore();
const notifications = useNotificationStore();
const user = computed(() => userStore.getUser);
const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K';

const canCreateProject = computed(() => user.value.plan === 'pro'
  || projectStore.projects.filter(p => (p.owner?._id ?? p.owner) === user.value.id).length < 3);
</script>
