<template>
    <div v-if="modalError" class="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
        @click.self="clearErrors">
        <div class="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-2xl text-center border border-gray-500">
            <div class="flex flex-col items-center">
                <Attention></Attention>
                <p class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-3 drop-shadow">¡Ha ocurrido un error!
                </p>
                <p class="text-base text-gray-700 dark:text-gray-300 mb-6">{{ errorMessage }}</p>
                <Button mode="destroy" type="button" :action="clearErrors">
                    Cerrar
                </Button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import Button from '../Buttons/Button.vue';
import Attention from '@/assets/icons/Attention.vue';
const props = defineProps({
    modalError: {
        type: Object,
        required: false,
        default: null
    },
    clearErrors: {
        type: Function,
        required: true
    }
})
const errorMessage = computed(() => {
    if (!props.modalError || !props.modalError.data || !props.modalError.data.error) {
        const { message } = props.modalError || { data: { error: { message: 'Un error ha ocurrido prueba mas tarde.' } } };
        return message;
    }
    const { message } = props.modalError.data.error
    return message
})

</script>