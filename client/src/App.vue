<template>
  <router-view />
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
