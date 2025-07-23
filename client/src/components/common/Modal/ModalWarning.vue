<template>
    <Modal :modalProps="modalProps" @closeModal="clearConfirmation">
        <template #trigger>
            <Button @click="modalProps.show = true" mode="destroy" class="w-full">
                {{ modalProps.title }}
            </Button>
        </template>

        <template #content>
            <div class="flex flex-col items-center justify-center">
                <p class="text-lg text-gray-700 dark:text-gray-300">
                    ¿Estás seguro de que deseas eliminar este {{ modalProps.entity }}?
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    Esta acción no se puede deshacer.
                </p>
            </div>

            <div class="flex justify-end gap-4 p-4">
                <Button mode="secondary" @click="clearConfirmation">Cancelar</Button>
                <Button mode="destroy" @click="confirmDeletion">Eliminar</Button>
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
    props.clearConfirmation()
}
</script>
