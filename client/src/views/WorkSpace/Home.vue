<template>
    <div class="w-full min-w-0">
        <div class="mx-auto max-w-5xl space-y-10 px-4 py-6 md:px-8">
            <PageHeader :title="$t('home.hello', { name: firstName })" :subtitle="`${today}. ${summary}`" class="!mb-0" />

            <section v-if="projects.length" :aria-labelledby="'home-projects'">
                <h2 id="home-projects" class="mb-3 text-base font-semibold">{{ $t('home.projects') }}</h2>
                <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <li v-for="project in projects" :key="project._id">
                        <router-link :to="{ name: 'workspace-project', params: { projectId: project._id } }"
                            class="flex h-full flex-col gap-3 rounded bg-sheet p-4 shadow-card hover:bg-paper dark:bg-sheet-dark dark:hover:bg-[#173a7a]">
                            <span class="flex items-center gap-2">
                                <ProjectTile :project="project" />
                                <span class="truncate text-sm font-semibold">{{ project.name }}</span>
                            </span>
                            <span class="text-xs text-ink-soft dark:text-muted-dark">{{ $t('home.openForYou', openFor(project._id)) }}</span>
                        </router-link>
                    </li>
                </ul>
            </section>

            <section v-for="group in groups" :key="group.key" :aria-label="$t(`buckets.${group.key}`)">
                <h2 class="mb-3 flex items-center gap-2 text-base font-semibold"
                    :class="{ 'text-alert dark:text-alert-light': group.key === 'overdue' }">
                    {{ $t(`buckets.${group.key}`) }}
                    <span class="balloon">{{ group.tasks.length }}</span>
                </h2>
                <div class="flex flex-col gap-2">
                    <TaskCard v-for="task in group.tasks" :key="task._id" :task="task"
                        :prefix="projectPrefix(task.project?.name)" @open="open" />
                </div>
            </section>

            <p v-if="loaded && !groups.length" class="rounded border-2 border-dashed border-rule px-5 py-6 text-ink-soft dark:border-rule-dark dark:text-muted-dark">
                {{ $t('home.emptyBefore') }}
                <router-link :to="{ name: 'workspace-tasks' }" class="font-semibold text-signal underline underline-offset-4 dark:text-signal-light">{{ $t('nav.tasks') }}</router-link>
                {{ $t('home.emptyAfter') }}
            </p>

            <FocusHeatmap />

            <PendingInvitations />
        </div>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/userStore";
import { t, dateLocale } from "@/i18n";
import { getAllMyTasksService } from "@/services/taskService";
import { groupTasks } from "@/helpers/taskBuckets";
import PendingInvitations from "./components/Invitations/PendingInvitations.vue";
import TaskCard from "./components/Tasks/TaskCard.vue";
import FocusHeatmap from "./components/Focus/FocusHeatmap.vue";
import PageHeader from "@/components/common/PageHeader.vue";
import ProjectTile from "./components/Projects/ProjectTile.vue";
import { useProjectStore } from "@/stores/projectStore";
import { projectPrefix } from "./components/Tasks/taskMeta";

const router = useRouter();
const user = computed(() => useUserStore().getUser);
const tasks = ref([]);
const loaded = ref(false);
const projectStore = useProjectStore();
const projects = computed(() => projectStore.projects.filter(p => p._id).slice(0, 4));
const openFor = (projectId) => tasks.value.filter(task => task.project?._id === projectId && task.status !== 'completed').length;

const firstName = computed(() => user.value?.name?.split(' ')[0] ?? '');
const today = computed(() => new Date().toLocaleDateString(dateLocale(), { weekday: 'long', day: 'numeric', month: 'long' }));

const groups = computed(() => groupTasks(tasks.value).filter(g => ['overdue', 'today'].includes(g.key) && g.tasks.length));
const summary = computed(() => {
    const count = groups.value.reduce((sum, g) => sum + g.tasks.length, 0);
    return t('home.summary', count);
});

onMounted(async () => {
    tasks.value = await getAllMyTasksService() ?? [];
    loaded.value = true;
});

const open = (task) => router.push({ name: 'workspace-project', params: { projectId: task.project._id }, query: { task: task._id } });
</script>
