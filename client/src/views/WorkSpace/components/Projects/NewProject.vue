<template>
    <Modal :modalProps="modal" @closeModal="closeModal">
        <template #trigger>
            <div class="flex gap-3 items-center w-full">

                <div v-if="!projectInProps._id"
                    class="flex items-center gap-2 text-black dark:text-gray-300 hover:text-gray-600 dark:hover:text-gray-200 px-4 py-2 cursor-pointer rounded transition-colors">
                    <AddIcon />
                    <button type="button" @click="openModal" class="font-semibold focus:outline-none"
                        aria-label="Crear nuevo proyecto">
                        Nuevo Proyecto
                    </button>
                </div>

                <Button
                    v-if="projectInProps && projectInProps._id"
                    mode="secondary"
                    :action="openModal"
                    :title="`Editar ${projectInProps.name}`"
                />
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
                <ProjectBackground
                    v-if="previewProject && previewProject.image && !previewProject.image.startsWith('#')"
                    :key="previewProject.image" :project="previewProject" />
                <AddMembersProject :usersInProject="projectInProps.members" @update:members="onMembersUpdate" />
                <div class="flex justify-end">
                    <Button mode="success" :title="titleOfButton" type="submit" />
                </div>
            </form>

        </template>
    </Modal>
</template>

<script setup>
import { defineProps, reactive, ref, onMounted, watch } from 'vue';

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
const titleOfButton = ref("Crear proyecto");

onMounted(() => {
    if (projectInProps) {
        Object.keys(errors).forEach(key => delete errors[key]);
        previewProject.value = { ...projectInProps };
        const sanitized = {
            ...projectInProps,
            owner: projectInProps.owner?._id || '',
            image:
                typeof projectInProps.image === 'string' &&
                    (projectInProps.image.startsWith('data:image/') || projectInProps.image.startsWith('http'))
                    ? projectInProps.image
                    : '',
            members: Array.isArray(projectInProps.members)
                ? projectInProps.members.map(m => typeof m === 'object' ? m._id : m)
                : []
        };

        Object.assign(form.value, sanitized);
        titleOfButton.value = "Editar Proyecto";
    }
});

const onMembersUpdate = (ids) => {
    form.value.members = ids;
};

const modal = reactive({
    title: 'Nuevo Proyecto',
    show: false
});

watch(() => form.value.name, (newName) => {
    modal.title = newName ? newName : 'Nuevo Proyecto';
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
    form.value.owner = projectInProps?.owner?._id || '';
    const isValid = validate();
    const projectDTO = form.value
    console.log(errors)
    if (isValid) {
        if (!projectInProps._id) {
            const { createProject } = useProjectStore();
            createProject(projectDTO).then((success) => {
                if (success) {
                    closeModal();
                    clear();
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
                }
            }).finally(() => {
                window.location.reload();
            });
        }
    }
};
</script>