<template>
    <slot name="trigger"></slot>
    <Teleport to="body">
        <transition name="modal-transition" appear>
            <div v-if="modalProps.show" ref="layer" tabindex="-1"
                class="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/50 px-4 py-16"
                @mousedown.self="handleClose">
                <section role="dialog" aria-modal="true" :aria-labelledby="titleId"
                    class="relative w-full max-w-lg rounded border-t-4 border-signal bg-sheet text-ink shadow-overlay dark:border-white dark:bg-sheet-dark dark:text-white">
                    <header class="flex items-center justify-between gap-4 px-6 pb-2 pt-5">
                        <slot name="title">
                            <h2 :id="titleId" class="text-xl font-semibold">{{ modalProps.title }}</h2>
                        </slot>
                        <button type="button" @click="handleClose" :aria-label="$t('common.close')"
                            class="grid h-8 w-8 shrink-0 place-items-center rounded text-ink-soft hover:bg-rack hover:text-ink dark:text-muted-dark dark:hover:bg-white/10 dark:hover:text-white">
                            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.2">
                                <path stroke-linecap="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </header>
                    <div class="max-h-[70vh] overflow-y-auto px-6 pb-6 pt-3">
                        <slot name="content"></slot>
                    </div>
                </section>
            </div>
        </transition>
    </Teleport>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useOverlay } from '@/composables/useOverlay';

const emit = defineEmits(['closeModal']);
const props = defineProps({ modalProps: { type: Object, required: true } });

const layer = ref(null);
const titleId = `modal-${Math.random().toString(36).slice(2, 8)}`;
const handleClose = () => emit('closeModal');

useOverlay(computed(() => !!props.modalProps.show), layer, { onEscape: handleClose });
</script>
