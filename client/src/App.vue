<template>
  <div class="min-h-screen bg-paper dark:bg-paper-dark">

    <Transition :name="$route.meta.transitionName || ''" mode="out-in">
      <div class="page-wrapper" :key="$route.meta.transitionName ? `${$route.fullPath}#${pageVersion}` : $route.matched[0]?.path">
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
import LoadingPage from './components/common/Modal/ModalLoading.vue';
import ModalError from './components/common/Modal/ModalError.vue';
import { storeToRefs } from 'pinia';
import { pageVersion } from '@/helpers/pageReplay';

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
      pageVersion,
      isLoading,
      modalError,
      clearError: errorStore.clearError,
    };
  },
  watch: {
    $route(to) {
      document.title = to.meta.title ? `${to.meta.title} | FocusTask` : 'FocusTask';
    },
  },
};

</script>
