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
            <form @submit.prevent="handleSubmit">
                <Input v-model="project.name.value" :required="true" placeholder="Nombre del proyecto" />

                <Input v-model="project.description.value" placeholder="Descripción del proyecto" label="Descripción" />

                <div>
                    <label for="image" class="block text-sm mb-1">Foto:</label>
                    <Input type="file" @change="project.image" />
                </div> --

                <Button mode="primary" title="Crear Proyecto" type="submit" />
            </form>
        </template>
    </Modal>
</template>

<script setup>
import Modal from "@/components/Common/Modal/Modal.vue";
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


const project = reactive({
    name: {
        type: String,
        value: ''
    },
    description: {
        type: String,
        value: ''
    },
    image: {
        type: File
    },
    members: {
        type: Array,
        default: () => []
    }
})

const handleSubmit = () => {
    console.log('Proyecto creado:', project);
};
</script>