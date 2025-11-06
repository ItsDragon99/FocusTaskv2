<template>
    <Teleport to="body">
        <div v-if="modalError" ref="layer" tabindex="-1"
            class="fixed inset-0 z-[80] flex items-center justify-center bg-ink/60 px-4 backdrop-blur-[2px]"
            @mousedown.self="clearErrors">
            <div role="alertdialog" aria-modal="true" aria-labelledby="error-title"
                class="w-full max-w-md rounded border-t-4 border-alert bg-sheet text-ink shadow-overlay dark:bg-sheet-dark dark:text-white">
                <div class="flex gap-4 p-6">
                    <span class="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-alert text-base font-semibold text-alert">!</span>
                    <div>
                        <p id="error-title" class="text-base font-semibold">{{ $t('errors.title') }}</p>
                        <p class="mt-1 text-ink-soft dark:text-muted-dark">{{ errorMessage }}</p>
                    </div>
                </div>
                <div class="flex justify-end border-t border-rule px-6 py-4 dark:border-rule-dark">
                    <Button mode="primary" :action="clearErrors">{{ $t('common.close') }}</Button>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { computed, ref } from 'vue';
import { t } from '@/i18n';
import Button from '../Buttons/Button.vue';
import { useOverlay } from '@/composables/useOverlay';

const props = defineProps({
    modalError: { type: Object, required: false, default: null },
    clearErrors: { type: Function, required: true },
});
const layer = ref(null);
useOverlay(computed(() => !!props.modalError), layer, { onEscape: () => props.clearErrors() });

const errorMessage = computed(() =>
    props.modalError?.data?.error?.message ?? props.modalError?.message ?? t('errors.generic'));
</script>
