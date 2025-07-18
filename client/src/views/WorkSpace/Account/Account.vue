<template>

    <div
        class="w-full h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center  justify-start overflow-y-auto ">

        <div class="w-full  flex items-end  justify-center" :style="{ backgroundColor: form.background || '' }">
            <div
                class="w-56 h-56 shadow-lg border-4 border-gray-700 rounded-full object-cover text-gray-700 font-semibold flex items-center justify-center  transform translate-y-16 md:translate-y-11 mb-7 md:-mb-3">
                <Avatar :user="form" />
            </div>

        </div>


        <div class="mt-16 w-full max-w-2xl  dark:bg-gray-900 dark:text-white text-black p-6 rounded-lg ">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl w-full font-semibold">Perfil</h2>

                <div class="flex items-center justify-end space-x-5">
                    <Button :mode="'primary'" :title="editMode ? 'Deshabilitar' : 'Habilitar'" :action="toggleEditMode">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                :d="editMode ? 'M5 12h14m-7-7l7 7-7 7' : 'M11 17l-5-5m0 0l5-5m-5 5h12'" />
                        </svg>
                    </Button>
                    <ThemeToggle />
                </div>

            </div>

            <form @submit.prevent="saveChanges" class="space-y-4">

                <div class="text-center">
                    <div v-if="!editMode" class="text-2xl font-semibold">
                        {{ form.nickname ? form.nickname : form.name }}
                    </div>
                    <div v-if="editMode">
                        <Input :customClass="`text-center`" v-model="form.nickname" :error-model-value="errors.nickname"
                            placeholder="Ingresa tu apodo" type="text" />
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Input v-model="form.name" :error-model-value="errors.name" :disabled="!editMode"
                            label-value="Nombre" placeholder="Nombre completo" required />
                    </div>

                    <div>
                        <Input v-model="form.email" :error-model-value="errors.email" :type="`email`"
                            :disabled="!editMode" label-value="Correo Electrónico" placeholder="Correo electrónico"
                            required />
                    </div>

                    <div class="md:col-span-2">
                        <TextArea v-model="form.biography" :error-model-value="errors.biography" :disabled="!editMode"
                            label-value="Biografia:" placeholder="Escribe algo sobre ti" />
                    </div>

                    <div>
                        <Input v-model="form.background" :error-model-value="errors.background" :disabled="!editMode"
                            error-model-value="errors.background" label-value="Color de fondo:" :type="`color`" />
                    </div>

                    <div>
                        <Input type="file" @change="onFileChange" :error-model-value="errors.photo" label-value="Foto:"
                            :disabled="!editMode" />
                    </div>
                </div>

                <div v-if="editMode" class="flex justify-end">
                    <Button :mode="'success'" :title="'Guardar cambios'" :type="`submit`" />
                </div>
            </form>
        </div>


    </div>
</template>


<script setup>
import { ref, watch, onMounted } from 'vue';

import ThemeToggle from '@/components/Common/Buttons/ThemeToggle.vue';
import Avatar from '../components/User/Avatar.vue';
import Button from '@/components/Common/Buttons/Button.vue';
import Input from '@/components/Common/Inputs/Input.vue';
import TextArea from '@/components/Common/Inputs/TextArea.vue';

import { useUserStore } from "@/stores/userStore";
import { encodeFileAsBase64URL } from '@/helpers/imageBase64';


import { useFormValidation } from '@/composables/useFormComposable';
import {
    fullUserSchema
} from '@/schemas/userSchema';

const { form, errors, validate } = useFormValidation(fullUserSchema);


const userStore = useUserStore();
const editMode = ref(false);

onMounted(() => {
    if (userStore.getUser) {
        Object.keys(errors).forEach(key => delete errors[key]);
        Object.assign(form.value, userStore.getUser);
    }
});

const toggleEditMode = () => {
    editMode.value = !editMode.value;
};

const saveChanges = () => {
    const isValid = validate();
    const { password, ...userDTO } = form.value
    console.log(errors)
    if (isValid) {
        const { updateUser } = useUserStore();
        updateUser(userDTO).then(({ status }) => {
            if (status === 204)
                editMode.value = false;
        });
    }
};
const onFileChange = async (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            form.photo = e.target.result;
        };
        reader.readAsDataURL(file);
    }
    const newFile = await encodeFileAsBase64URL(file);
    form.value.photo = newFile;
    console.log(form.value.photo)
};


</script>
