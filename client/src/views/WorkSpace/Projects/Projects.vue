<template>
  <div class="w-full h-screen overflow-y-auto p-6 bg-slate-100 dark:bg-slate-900 text-white flex flex-col">

    <div v-if="project" class="flex flex-col h-full space-y-5">
      <header
        class="mb-6 flex flex-col items-center w-full space-y-6 border-b pb-4 border-gray-300 dark:border-gray-700">
        <div v-if="isColor(project.image)" :style="{ background: project.image }"
          class="h-40 rounded-xl w-full shadow-md"></div>
        <div v-else-if="project.image" class="w-full">
          <img :src="project.image" alt="Project Photo" class="h-40 rounded-xl w-full shadow-md object-cover">
        </div>


        <div class=" bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md flex flex-col  text-start w-full">
          <h1 class="text-4xl font-bold text-gray-900 dark:text-white">{{ project.name }}</h1>
          <p class="text-gray-500 dark:text-gray-300 text-lg">{{ project.description }}</p>
          <p class="text-gray-500 text-sm dark:text-gray-300  text-left">{{ project.created_at }}</p>
        </div>
      </header>

      <div class="flex flex-col md:flex-row  gap-6 ">

        <div class="basis-1/3 w-full bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md flex flex-col items-center">
          <h2 class="text-2xl font-semibold mb-4">Owner</h2>

          <div class="w-20 h-20">
            <Avatar :user="project.owner" />
          </div>

          <p class="text-lg font-medium text-gray-900 dark:text-white">{{ project.owner.name }}</p>
          <p class="text-gray-500 dark:text-gray-300 text-sm">{{ project.owner.email }}</p>
        </div>

        <div class="basis-2/3 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md col-span-2">
          <h2 class="text-2xl font-semibold mb-4">Team Members</h2>
          <MembersBar :members="project.members" />
        </div>

      </div>

      <div class="flex-grow mt-6 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
        <h2 class="text-2xl font-semibold mb-4">Tasks</h2>
        <Suspense>
          <!-- <TodoList :projectId="project._id" /> -->
          <template #fallback>
            Loading...
          </template>
        </Suspense>
      </div>
    </div>
  </div>
</template>

<script>
import { useProjectStore } from "@/stores/projectStore";
import { watch, ref } from "vue";
import MembersBar from "../components/Projects/MembersBar.vue";
import TodoList from "../components/Projects/TodoList.vue";
import Avatar from "../components/User/Avatar.vue"
import { isColor } from "@/helpers/randomColor";
export default {
  name: "Projects",
  props: ["userId", "projectId"],
  components: {
    MembersBar, TodoList, Avatar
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
          console.log(project.value)
        }
      },
      { immediate: true }
    );

    return { project };
  }
};
</script>
