<template>
  <div class="w-full min-h-screen max-h-screen bg-white dark:bg-slate-950 text-black dark:text-white overflow-y-auto">
    <div v-if="project" class="max-w-6xl mx-auto py-6 px-2 space-y-10">

      <div class="rounded-xl h-52 w-full overflow-hidden shadow-lg">
        <div v-if="isColor(project.image)" :style="{ backgroundColor: project.image }" class="w-full h-full">
        </div>
        <img v-else-if="project.image" :src="project.image" alt="Project Cover" class="w-full h-full object-cover" />
      </div>

      <div
        class="flex items-center justify-between bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700 space-y-3">
        <div>
          <h1 class="text-4xl font-bold">{{ project.name }}</h1>
          <p class="text-lg text-gray-700 dark:text-gray-300">{{ project.description }}</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">{{ project.createdAt }}</p>
        </div>
        <div class="grid justify-items-center justify-self-auto gap-2">

          <ModalWarning :modalProps="modalConfirmation" :clearConfirmation="clearConfirmation"
            @confirm="handleDeleteProject" />


          <NewProject :project="project" />
        </div>
      </div>

      <div class="flex flex-col lg:flex-row gap-6 items-stretch w-full">
        <div
          class="flex-1 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-600 text-center">
          <h2 class="text-2xl font-semibold text-black dark:text-white mb-4">Propietario</h2>
          <div class="w-24 h-24 mx-auto mb-3">
            <Avatar :user="project.owner" class="w-full h-full" />
          </div>
          <p class="text-lg font-medium text-black dark:text-white">{{ project.owner.name }}</p>
          <p class="text-sm text-gray-600 dark:text-gray-400 truncate">{{ project.owner.email }}</p>
        </div>

        <MembersBar :members="project.members" />
      </div>

      <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700">
        <h2 class="text-2xl font-semibold mb-4">Tareas</h2>
        <TodoList :projectId="project._id" />
      </div>
    </div>
  </div>
</template>
<script>
import { useProjectStore } from "@/stores/projectStore";
import { watch, ref } from "vue";
import MembersBar from "../components/Projects/MembersBar.vue";
import TodoList from "../components/Projects/TodoList.vue";
import Avatar from "../components/User/Avatar.vue";
import { isColor } from "@/helpers/randomColor";
import NewProject from "../components/Projects/NewProject.vue";
import Button from "@/components/Common/Buttons/Button.vue";
import ModalWarning from "@/components/Common/Modal/ModalWarning.vue";

export default {
  name: "Projects",
  props: ["userId", "projectId"],
  components: {
    Button,
    MembersBar,
    TodoList,
    Avatar,
    NewProject,
    ModalWarning
  },
  methods: {
    isColor,
  },
  setup(props) {
    const storeProject = useProjectStore();
    const project = ref(null);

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
          storeProject.removeProject(project.value._id);
          clearConfirmation();
        }).finally(() => {
          window.location.reload();
        });
      }
    };

    const titleOfModalWarning = `proyecto: ${project.value?.name}`;
    const modalConfirmation = ref({
      show: false,
      title: "Eliminar proyecto",
      entity: titleOfModalWarning,
    });

    return {
      project,
      modalConfirmation,
      clearConfirmation,
      handleDeleteProject,
    };
  },
};
</script>
