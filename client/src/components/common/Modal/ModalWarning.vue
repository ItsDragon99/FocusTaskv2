<template>
    <Modal :modalProps="modalProps" @closeModal="clearConfirmation">
        <template #trigger>
            <Button @click="modalProps.show = true" mode="destroy" class="w-full">
                {{ modalProps.title }}
            </Button>
        </template>

        <template #content>
            <div class="w-full flex flex-col gap-6">
                <div class="text-center space-y-2">
                    <p class="text-lg text-gray-700 dark:text-gray-300">
                        ¿Estás seguro de que deseas eliminar este {{ modalProps.entity }}?
                    </p>
                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Esta acción no se puede deshacer.
                    </p>
                </div>

                <div class="flex flex-col-reverse md:flex-row md:justify-end gap-3 md:gap-4">
                    <Button mode="warning" class="w-full md:w-28 md:h-10" @click="clearConfirmation">
                        Cancelar
                    </Button>

                    <Button mode="destroy" class="w-full md:w-28 md:h-10" @click="confirmDeletion">
                        Eliminar
                    </Button>
                </div>
            </div>
        </template>

    </Modal>
</template>

<script setup>
import Button from '../Buttons/Button.vue'
import Modal from './Modal.vue'

const emit = defineEmits(['confirm'])

const props = defineProps({
    modalProps: {
        type: Object,
        required: true
    },
    clearConfirmation: {
        type: Function,
        required: true
    }
})

const confirmDeletion = () => {
    emit('confirm')
}
</script>
