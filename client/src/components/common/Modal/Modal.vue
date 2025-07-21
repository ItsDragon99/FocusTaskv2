<template>
    <slot name="trigger"></slot>
    <transition name="modal-transition" mode="out-in" appear>
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-700 bg-opacity-50 w-screen h-screen"
            @click.self="handleClose" v-if="modalProps.show" style="top:0;left:0;">
            <button
                class="absolute top-4 right-4 text-gray-950 dark:text-gray-300 hover:text-gray-100 dark:hover:text-gray-200"
                @click="handleClose">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            <div
                class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg w-full max-w-md md:max-w-xl max-h-[75vh] flex flex-col items-center">
                <slot name="titleModal">
                    <h2 class="text-2xl font-semibold mb-4 text-black dark:text-white">{{ modalProps.title }}</h2>
                </slot>

                <div class="overflow-y-auto md:w-10/12 p-1 md:p-2">
                    <slot name="content"></slot>
                </div>
            </div>

        </div>
    </transition>
</template>



<script setup>
import { reactive, watch } from 'vue'

const emit = defineEmits(['closeModal'])

const props = defineProps({
    modalProps: {
        title: {
            type: String,
            default: 'Modal Title'
        },
        show: {
            type: Boolean,
            default: false
        }
    }
})


const handleClose = () => {
    emit('closeModal')
}
watch(
    () => props.modalProps.show,
    (show) => {
        if (show) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
    }
)
</script>