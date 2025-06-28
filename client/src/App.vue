<template>
  <div class="bg-white dark:bg-gray-900 min-h-screen">
    <Transition :name="$route.meta.transitionName || ''" mode="out-in">
      <div class="page-wrapper" :key="$route.fullPath">
        <router-view />
      </div>
    </Transition>
  </div>
</template>



<script>
export default {
  watch: {
    $route(to, from) {
      document.title = to.meta.title || "Default Title";
    },
  },
  mounted() {
    const darkModePreference = localStorage.getItem('dark') === 'true';
    if (darkModePreference) {
      document.documentElement.classList.add('dark');
    }
  },
}
</script>
