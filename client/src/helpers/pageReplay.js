import { ref } from 'vue';

// Bumping it remounts the current page, so a theme or language change plays the same transition as navigating
export const pageVersion = ref(0);
export const replayPage = () => { pageVersion.value++; };
