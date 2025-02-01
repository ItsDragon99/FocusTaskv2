<template>
  <button @click="toggleDarkMode" class="text-white bg-gray-700 hover:bg-gray-600 p-2 rounded-full">
    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path v-if="isDarkMode" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M12 3v1m4.22 1.22l-.7.7M21 12h-1m-2.22 5.78l-.7-.7M12 21v-1m-4.22-1.22l-.7-.7M3 12H2m2.22-5.78l-.7.7M16.95 7.05a7 7 0 11-9.9 9.9 7 7 0 019.9-9.9z" />
      <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M20.354 15.354A9 9 0 118.646 3.646a9 9 0 0011.708 11.708z" />
    </svg>
  </button>
</template>

<script>
export default {
  data() {
    return {
      isDarkMode: false
    }
  },
  methods: {
    toggleDarkMode() {
      if (localStorage.getItem('dark') === 'true') {
        this.isDarkMode = true;
      } else{
        this.isDarkMode = false;
      }
      this.isDarkMode = !this.isDarkMode;
      document.documentElement.classList.toggle('dark', this.isDarkMode);
      localStorage.setItem('dark', this.isDarkMode);

    },
  }
}
</script>