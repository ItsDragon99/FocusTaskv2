<template>
  <div class="w-full min-w-0">
    <div v-if="project" class="mx-auto max-w-[1400px] px-4 py-6 md:px-8">
      <nav :aria-label="$t('nav.breadcrumbs')" class="mb-3 text-sm text-muted dark:text-muted-dark">
        <router-link :to="{ name: 'workspace-home' }" class="hover:text-ink hover:underline dark:hover:text-white">{{ $t('nav.projects') }}</router-link>
        <span class="mx-1.5" aria-hidden="true">/</span>{{ project.name }}
      </nav>
      <header class="flex flex-wrap items-start justify-between gap-4">
        <div class="flex min-w-0 items-center gap-3">
          <img v-if="project.image && !isColor(project.image)" :src="project.image" alt=""
            class="h-10 w-10 flex-shrink-0 rounded object-cover" />
          <ProjectTile v-else :project="project" size="lg" />
          <div class="min-w-0">
            <h1 class="break-words font-wide text-2xl font-bold leading-tight">{{ project.name }}</h1>
            <p v-if="project.description" class="max-w-prose text-sm text-ink-soft dark:text-muted-dark">{{ project.description }}</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1">
          <template v-if="isOwner">
            <NewProject :project="project" />
            <ModalWarning :modalProps="modalConfirmation" :clearConfirmation="clearConfirmation"
              @confirm="handleDeleteProject" />
          </template>
          <Button v-else mode="dangerSubtle" :action="handleLeaveProject">{{ $t('project.leave') }}</Button>
        </div>
      </header>

      <div role="tablist" class="mt-5 flex gap-1 border-b-2 border-rule dark:border-rule-dark" @keydown="moveTab">
        <button v-for="item in TABS" :key="item" role="tab" type="button" :id="`tab-${item}`" :aria-controls="`panel-${item}`"
          :aria-selected="tab === item" :tabindex="tab === item ? 0 : -1" @click="tab = item"
          class="-mb-0.5 border-b-2 px-3 py-2 text-sm font-semibold"
          :class="tab === item ? 'border-signal text-signal-deep dark:border-white dark:text-white' : 'border-transparent text-ink-soft hover:border-rule hover:text-ink dark:text-muted-dark dark:hover:text-white'">
          {{ $t(`project.tabs.${item}`) }}
        </button>
      </div>

      <div :id="`panel-${tab}`" role="tabpanel" :aria-labelledby="`tab-${tab}`" class="pt-5">
        <div v-show="tab === 'board'" class="space-y-4">
          <TodoList :project="project" :isOwner="isOwner">
            <template #toolbar>
              <MembersBar :owner="project.owner" :members="project.members" :projectId="project._id" :isOwner="isOwner" />
            </template>
          </TodoList>
        </div>
        <ProjectAnalytics v-if="tab === 'insights'" :project="project" />
        <ActivityFeed v-if="tab === 'activity'" :project="project" />
      </div>
    </div>
  </div>
</template>
<script>
import { t } from "@/i18n";
import { useProjectStore } from "@/stores/projectStore";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/userStore";
import MembersBar from "../components/Projects/MembersBar.vue";
import TodoList from "../components/Tasks/TodoList.vue";
import ActivityFeed from "../components/Projects/ActivityFeed.vue";
import ProjectAnalytics from "../components/Projects/ProjectAnalytics.vue";
import { isColor } from "@/helpers/randomColor";
import NewProject from "../components/Projects/NewProject.vue";
import ProjectTile from "../components/Projects/ProjectTile.vue";
import Button from "@/components/common/Buttons/Button.vue";
import ModalWarning from "@/components/common/Modal/ModalWarning.vue";

export default {
  name: "Projects",
  props: ["userId", "projectId"],
  components: {
    Button,
    MembersBar,
    TodoList,
    ActivityFeed,
    ProjectAnalytics,
    NewProject,
    ProjectTile,
    ModalWarning
  },
  methods: {
    isColor,
  },
  setup(props) {
    const storeProject = useProjectStore();
    const userStore = useUserStore();
    const router = useRouter();
    const project = computed(() => storeProject.getProjectByUUID(props.projectId) || null);
    const TABS = ['board', 'insights', 'activity'];
    const tab = ref('board');
    // Arrow keys move between tabs, as the tabs pattern expects
    const moveTab = (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      const next = TABS[(TABS.indexOf(tab.value) + step + TABS.length) % TABS.length];
      tab.value = next;
      document.getElementById(`tab-${next}`)?.focus();
    };
    const isOwner = computed(() => project.value?.owner?._id === userStore.getUser?.id);

    const clearConfirmation = () => {
      modalConfirmation.value.show = false;
    };

    const handleDeleteProject = async () => {
      if (project.value?._id) {
        await storeProject.deleteProject(project.value._id);
        clearConfirmation();
        router.push({ name: 'workspace-home' });
      }
    };

    const handleLeaveProject = async () => {
      const left = await storeProject.leaveProject(project.value._id, userStore.getUser.id);
      if (left) router.push({ name: 'workspace-home' });
    };

    const modalConfirmation = ref({
      show: false,
      get title() { return t('project.delete'); },
      get entity() { return t('project.entity', { name: project.value?.name }); },
    });

    return {
      TABS,
      tab,
      moveTab,
      project,
      isOwner,
      handleLeaveProject,
      modalConfirmation,
      clearConfirmation,
      handleDeleteProject,
    };
  },
};
</script>
