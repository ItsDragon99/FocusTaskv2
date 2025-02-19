<template>
  <div class="w-full h-screen text-2xl font-semibold text-white bg-slate-50 dark:bg-slate-900 flex flex-col p-4">
    <Suspense>
      <template #default>
        <div v-if="project" class="w-full h-full flex flex-col items-center justify-center">
          <h1 class="text-4xl mb-4">
            {{ project.name }}
          </h1>
          <p class="mb-2">
            {{ project.description }}
          </p>
          <div class="mb-4">
            <h2 class="text-3xl">Owner</h2>
            <div class="flex items-center mt-2">
              <img :src="project.owner.photo" alt="Owner Photo" class="w-12 h-12 rounded-full mr-4">
              <div>
                <p>{{ project.owner.name }}</p>
                <p>{{ project.owner.email }}</p>
              </div>
            </div>
          </div>
          <div>
            <h2 class="text-3xl">Members</h2>
            <ul class="list-disc list-inside mt-2">
              <li v-for="member in project.members" :key="member._id">
                {{ member.name }} - {{ member.email }}
              </li>
            </ul>
          </div>
        </div>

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
import { fetchMembersByProject } from "@/services/projectServices";
export default {
  name: "Projects",
  props: ["userId", "projectId"],
  data() {
    return {
      project: {},
      members: [],
      loading: false,
    };
  },
  setup(props) {
    const storeProject = projectStore();
    const project = ref({});
    const updateProject =  (newVal) => {
      console.log("newVal", newVal);
      project.value = storeProject.getProjectByUUID(newVal);
      console.log("project by id", project.value);


    };
    watch(() => props.projectId, updateProject, { immediate: true });

    return { project };

  },

};
</script>