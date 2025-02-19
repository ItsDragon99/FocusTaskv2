<template>
  <div class="w-full h-screen text-2xl font-semibold text-white bg-slate-50 dark:bg-slate-900 ">
    <Suspense>
      <template #default>
        <div v-if="project" class="w-full h-full ">
          <h1 class="text-4xl mb-4">
            {{ project.name }}
          </h1>
          <p class="mb-2">
            {{ project.description }}
          </p>
          <div class="mb-4 ">
            <h2 class="text-3xl">Owner</h2>
            <div class="flex items-center mt-2">
              <img :src="project.owner.photo" alt="Owner Photo" class="w-14 h-14 rounded-full mr-4 shadow-lg">
              <div>
                <p class="text-lg">{{ project.owner.name }}</p>
                <p class="text-gray-400 dark:text-gray-300 text-sm">{{ project.owner.email }}</p>
              </div>
            </div>
          </div>

          <MembersBar v-if="project.members?.length" :members="project.members" />
        </div>
      </template>

      <template #fallback>
        <div class="w-full h-screen flex items-center justify-center text-lg">
          Cargando...
        </div>
      </template>
    </Suspense>
  </div>
</template>

<script>
import { projectStore } from "@/stores/projectStore";
import { watch, ref } from "vue";
import MembersBar from "../components/Projects/MembersBar.vue";

export default {
  name: "Projects",
  props: ["userId", "projectId"],
  components: {
    MembersBar,
  },
  setup(props) {
    const storeProject = projectStore();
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

    return { project };
  },
};
</script>
