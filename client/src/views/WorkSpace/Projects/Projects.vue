<template>
  <div class="w-full min-h-screen max-h-screen bg-white dark:bg-slate-950 text-black dark:text-white overflow-y-auto">
    <div v-if="project" class="max-w-6xl mx-auto py-6 px-2 space-y-10">

      <div class="rounded-xl h-52 w-full overflow-hidden shadow-lg">
        <div v-if="isColor(project.image)" :style="{ backgroundColor: project.image }" class="w-full h-full">
        </div>
        <img v-else-if="project.image" :src="project.image" alt="Project Cover" class="w-full h-full object-cover" />
      </div>
      <div
        class="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700 space-y-4 md:space-y-0 md:space-x-6">
        <div class="w-full md:w-auto text-center md:text-left">
          <h1 class="text-3xl md:text-4xl font-bold break-words">{{ project.name }}</h1>
          <p class="text-base md:text-lg text-gray-700 dark:text-gray-300 break-words">{{ project.description }}</p>
          <p class="text-xs md:text-sm text-gray-500 dark:text-gray-400">{{ project.createdAt }}</p>
        </div>
        <div class="flex flex-col-reverse  items-center gap-2 w-full md:w-auto justify-center md:justify-end">
          <template v-if="isOwner">
            <ModalWarning :modalProps="modalConfirmation" :clearConfirmation="clearConfirmation"
              @confirm="handleDeleteProject" />
            <NewProject :project="project" />
          </template>
          <Button v-else mode="destroy" :action="handleLeaveProject">Salir del proyecto</Button>
        </div>
      </div>

      <div class="flex flex-col h-auto lg:flex-row gap-6 items-stretch w-full">
        <div
          class="flex-1  flex flex-col  justify-around bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-600 text-center">

          <h2 class="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            Propietario
          </h2>

          <div class="w-24 h-24 mx-auto mb-3">
            <Avatar :user="project.owner"
              class="w-full h-full border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-slate-700 hover:ring-4 hover:ring-blue-300 dark:hover:ring-blue-500 transition-all duration-300 transform hover:scale-11" />
          </div>

          <p class="text-lg font-medium text-black dark:text-white">{{ project.owner.name }}</p>
          <p class="text-sm text-gray-600 dark:text-gray-400 truncate">{{ project.owner.email }}</p>
        </div>

        <div class="flex-none md:w-3/4">
          <MembersBar :members="project.members" :projectId="project._id" :isOwner="isOwner" />
        </div>
      </div>

      <TodoList :project="project" :isOwner="isOwner" />
      <ActivityFeed :project="project" />
    </div>
  </div>
</template>
<script>
import { useProjectStore } from "@/stores/projectStore";
import { watch, ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/userStore";
import MembersBar from "../components/Projects/MembersBar.vue";
import TodoList from "../components/Tasks/TodoList.vue";
import ActivityFeed from "../components/Projects/ActivityFeed.vue";
import Avatar from "../components/User/Avatar.vue";
import { isColor } from "@/helpers/randomColor";
import NewProject from "../components/Projects/NewProject.vue";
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
    Avatar,
    NewProject,
    ModalWarning
  },
  methods: {
    isColor,
  },
  setup(props) {
    const storeProject = useProjectStore();
    const userStore = useUserStore();
    const router = useRouter();
    const project = ref(null);
    const isOwner = computed(() => project.value?.owner?._id === userStore.getUser?.id);

    watch(
      () => props.projectId,
      (newVal) => {
        if (newVal) {
          project.value = storeProject.getProjectByUUID(newVal) || null;
        }
      },
      { immediate: true }
    );

    const clearConfirmation = () => {
      modalConfirmation.value.show = false;
    };

    const handleDeleteProject = async () => {
      if (project.value?._id) {
        await storeProject.deleteProject(project.value._id).then(() => {
          clearConfirmation();
        }).finally(() => {
          window.location.reload();
        });
      }
    };

    const handleLeaveProject = async () => {
      const left = await storeProject.leaveProject(project.value._id, userStore.getUser.id);
      if (left) router.push({ name: 'workspace-home' });
    };

    const subjectOfModal = `proyecto: ${project.value?.name}`;
    const modalConfirmation = ref({
      show: false,
      title: "Eliminar proyecto",
      entity: subjectOfModal,
    });

    return {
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
