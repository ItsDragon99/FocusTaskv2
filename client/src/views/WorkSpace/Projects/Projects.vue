<template>
  <div class="w-full h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center  justify-start overflow-y-auto ">
    <Suspense>
      <template #default>
        <h1 class="text-2xl font-semibold text-white">
          {{ project.name }}
        </h1>
      </template>

      <template #fallback>
        <div class="w-full h-screen flex items-center justify-center">
          Cargando...
        </div>
      </template>
    </Suspense>
  </div>
</template>
<script>
import { projectStore } from "@/stores/projectStore";
import { watch, ref } from "vue";
export default {
  name: "Projects",
  props: ["userId", "projectId"],
  data() {
    return {
      project:{},
      loading: false,
    };
  },
  setup(props) {
    const storeProject = projectStore();
    const project = ref({});

    const updateProject = (newVal) => {
      console.log("newVal", newVal);
      project.value = storeProject.getProjectByUUID(newVal);
      console.log("project by id", project.value);
    };
    watch(() => props.projectId, updateProject, { immediate: true });

    return { project };

  },

};
</script>