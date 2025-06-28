<template>
    <Modal :modalProps="modal" @closeModal="closeModal">
        <template v-slot:trigger>
            <button
                class="text-black dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-200 px-4 py-2 cursor-pointer rounded"
                @click="openModal">
                Nuevo Projecto
            </button>
        </template>
        <template v-slot:content>
            <Input :required="true" placeholder="Ingresa " />
            <Button mode="primary" title="Crear Proyecto" @action="closeModal" />
        </template>
    </Modal>
</template>

<script setup>
import Modal from "@/components/Common/Modal.vue";
import { reactive } from 'vue';
import Button from "@/components/Common/Buttons/Button.vue";
import Input from "@/components/Common/Inputs/Input.vue";
const modal = reactive({
    title: 'Nuevo Proyecto',
    show: false
});

const openModal = () => {
    modal.show = true;
};

const closeModal = () => {
    modal.show = false;
};
</script>