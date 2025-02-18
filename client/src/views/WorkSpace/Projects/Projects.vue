<template>
  <div
    class="w-full h-screen bg-slate-50 text-white dark:bg-slate-900 flex flex-col items-center  justify-start overflow-y-auto ">
    {{ projectId }}
  </div>
  
</template>
<script>
export default {
  name: "Projects",
  props: ["userId", "projectId"],
  data() {
    return {
      projects: [],
      loading: false,
    };
  },

};
</script>