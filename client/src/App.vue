<template>
  <div class="bg-gray-200 dark:bg-gray-900 min-h-screen">

    <Transition :name="$route.meta.transitionName || ''" mode="out-in">
      <div class="page-wrapper bg-white dark:bg-black" :key="$route.fullPath">
        <router-view />
      </div>
    </Transition>
    <LoadingPage v-if="isLoading && !modalError" />
    <ModalError :clear-errors="clearError" :modal-error="modalError" />

  </div>
</template>



<script>
import { useErrorStore } from '@/stores/errorStore';
import { useLoadingStore } from '@/stores/loadingStore';
import LoadingPage from './components/Common/Modal/ModalLoading.vue';
import ModalError from './components/Common/Modal/ModalError.vue';
import { storeToRefs } from 'pinia';

export default {
  components: {
    LoadingPage,
    ModalError,
  },
  setup() {
    const loadingStore = useLoadingStore();
    const errorStore = useErrorStore();
    const { isLoading } = storeToRefs(loadingStore);
    const { modalError } = storeToRefs(errorStore);

    return {
      isLoading,
      modalError,
      clearError: errorStore.clearError,
    };
  },
  watch: {
    $route(to) {
      document.title = to.meta.title || 'Default Title';
    },
  },
  mounted() {
    const darkModePreference = localStorage.getItem('dark') === 'true';
    if (darkModePreference) {
      document.documentElement.classList.add('dark');
    }
  },
};

</script>
