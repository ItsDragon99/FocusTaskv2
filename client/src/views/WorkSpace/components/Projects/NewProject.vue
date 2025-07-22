<template>
    <Modal :modalProps="modal" @closeModal="closeModal">
        <template #trigger>
            <div class="flex gap-3 items-center">

                <div v-if="!projectInProps._id"
                    class="flex items-center gap-2 text-black dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-200 px-4 py-2 cursor-pointer rounded transition-colors">
                    <AddIcon />
                    <button type="button" @click="openModal" class="font-semibold focus:outline-none"
                        aria-label="Crear nuevo proyecto">
                        Nuevo Proyecto
                    </button>
                </div>

                <Button v-if="projectInProps && projectInProps._id" mode="secondary" :action="openModal"
                    title="Editar Proyecto">
                    ✏️ Editar
                </Button>
            </div>
        </template>


        <template #content class="w-full">
            <form @submit.prevent="handleSubmit" class="space-y-4">
                <Input v-model="form.name" :errorModelValue="errors.name" labelValue="Nombre del Proyecto:"
                    :required="true" placeholder="Nombre del proyecto" class="w-full" />

                <Input v-model="form.description" :errorModelValue="errors.description"
                    placeholder="Descripción del proyecto" labelValue="Descripción:" class="w-full" required />

                <Input type="file" @change="onFileChange" :error-model-value="errors.image" label-value="Foto:"
                    class="w-full" />

                <ProjectBackground v-if="previewProject" :key="previewProject.image" :project="previewProject" />
                <AddMembersProject @update:members="onMembersUpdate" />
                <div class="flex justify-end">
                    <Button mode="primary" title="Crear Proyecto" type="submit" />
                </div>
            </form>

        </template>
    </Modal>
</template>

<script setup>
import { defineProps, reactive, ref, onMounted } from 'vue';

import Modal from "@/components/Common/Modal/Modal.vue";
import Button from "@/components/Common/Buttons/Button.vue";
import Input from "@/components/Common/Inputs/Input.vue";
import AddIcon from "@/assets/icons/AddIcon.vue";
import ProjectBackground from "./ProjectBackground.vue"
import AddMembersProject from "./AddMembersProject.vue"
import { encodeFileAsBase64URL } from '@/helpers/imageBase64';
import { useProjectStore } from "@/stores/projectStore";
import { useFormValidation } from '@/composables/useFormComposable';
import {
    defaultProject,
    fullProjectSchema
} from '@/schemas/projectSchema';



const { form, errors, validate, clear } = useFormValidation(fullProjectSchema);

const props = defineProps({
    project: {
        type: Object,
        required: false,
        default: () => ({ ...defaultProject })
    }
});

const projectInProps = props.project;

onMounted(() => {
    if (projectInProps) {
        console.log(projectInProps)
        Object.keys(errors).forEach(key => delete errors[key]);
        Object.assign(form.value, projectInProps);
        console.log(form.value)
    }
});

const onMembersUpdate = (ids) => {
    form.value.members = ids;
};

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

const previewProject = ref(null)

const onFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const base64 = await encodeFileAsBase64URL(file);
    form.value.image = base64;

    previewProject.value = { ...form.value };
};




const handleSubmit = () => {
    const isValid = validate();
    const projectDTO = form.value
    console.log(errors)
    if (isValid) {
        if (projectInProps) {
            const { createProject } = useProjectStore();
            createProject(projectDTO).then((success) => {
                if (success) {
                    closeModal();
                    clear();
                    const { fetchProjects } = useProjectStore();
                    fetchProjects();
                }
            }).finally(() => {
                window.location.reload();
            });
        } else {
            const { updateProject } = useProjectStore();
            updateProject(projectDTO).then((success) => {
                if (success) {
                    closeModal();
                    clear();
                    const { fetchProjects } = useProjectStore();
                    fetchProjects();
                }
            }).finally(() => {
                window.location.reload();
            });
        }
    }
};
</script>