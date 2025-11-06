<template>
  <button type="button" @click="toggle" :aria-pressed="dark" :aria-label="$t('settings.darkTheme')"
    class="grid h-9 w-9 place-items-center rounded border border-ink/30 text-ink hover:border-ink dark:border-rule-dark dark:text-white dark:hover:border-white">
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path v-if="dark" stroke-linecap="round" stroke-linejoin="round"
        d="M12 3v1m4.22 1.22l-.7.7M21 12h-1m-2.22 5.78l-.7-.7M12 21v-1m-4.22-1.22l-.7-.7M3 12H2m2.22-5.78l-.7.7M16.95 7.05a7 7 0 11-9.9 9.9 7 7 0 019.9-9.9z" />
      <path v-else stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 118.646 3.646a9 9 0 0011.708 11.708z" />
    </svg>
  </button>
</template>

<script setup>
import { ref } from 'vue';
import { isDark, setTheme } from '@/helpers/theme';

const dark = ref(isDark());
const toggle = () => {
  dark.value = !dark.value;
  setTheme(dark.value);
};
</script>
