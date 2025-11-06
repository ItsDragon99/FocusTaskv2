<template>
    <Modal :modalProps="modalProps" @closeModal="clearConfirmation">
        <template #trigger>
            <Button @click="modalProps.show = true" mode="dangerSubtle">
                {{ modalProps.title }}
            </Button>
        </template>

        <template #content>
            <div class="flex flex-col gap-6">
                <div class="space-y-2">
                    <p class="text-lg font-medium">{{ $t('confirm.delete', { entity: modalProps.entity }) }}</p>
                    <p class="text-sm text-muted dark:text-muted-dark">{{ $t('confirm.irreversible') }}</p>
                </div>
                <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button mode="secondary" @click="clearConfirmation">{{ $t('common.cancel') }}</Button>
                    <Button mode="destroy" @click="confirmDeletion">{{ $t('common.delete') }}</Button>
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
