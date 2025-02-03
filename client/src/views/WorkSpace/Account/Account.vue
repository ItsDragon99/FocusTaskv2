<template>

    <div
        class="w-full h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center  justify-start overflow-y-auto ">

        <div class="w-full  flex items-center justify-center" :style="{ backgroundColor: user.background || '' }">

            <div class=" w-48 h-48     flex items-center justify-center  ">
                <img v-if="user.photo" :src="user.photo" alt="user"
                    class="-mb-20 shadow-lg border-4 border-gray-700 rounded-full w-48 h-48 object-cover" />
                <p v-else
                    class="-mb-20 shadow-lg border-4 border-gray-700 rounded-full w-48 h-48 object-cover text-gray-700  font-semibold">
                    {{ user.name ? user.name.charAt(0).toUpperCase() : "N/A" }}
                </p>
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
                        {{ user.nickname ? user.nickname : user.name }}
                    </div>
                    <div v-if="editMode">
                        <Input :customClass="`text-center`" v-model="user.nickname" placeholder="Ingresa tu apodo"
                            type="text" />
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label for="name" class="block text-sm mb-1">Nombre:</label>
                        <Input v-model="user.name" :disabled="!editMode" required placeholder="Nombre completo" />
                    </div>

                    <div>
                        <label for="email" class="block text-sm mb-1">Email:</label>
                        <Input required v-model="user.email" :type="`email`" :disabled="!editMode"
                            placeholder="Correo electrónico" />
                    </div>

                    <div class="md:col-span-2">
                        <label for="bio" class="block text-sm mb-1">Biografía:</label>
                        <TextArea v-model="user.biography" :disabled="!editMode" placeholder="Escribe algo sobre ti" />
                    </div>

                    <div>
                        <label for="background" class="block text-sm mb-1">Color de Fondo:</label>
                        <Input v-model="user.background" :disabled="!editMode" :type="`color`" />
                    </div>

                    <div>
                        <label for="image" class="block text-sm mb-1">Foto:</label>
                        <Input type="file" @change="onFileChange" :disabled="!editMode" />
                    </div>
                </div>

                <div v-if="editMode" class="flex justify-end">
                    <Button :mode="'success'" :title="'Guardar cambios'" :type="`submit`" />
                </div>
            </form>
        </div>


    </div>
</template>


<script>
import { ref, watch } from 'vue';
import ThemeToggle from '@/components/Common/ThemeToggle.vue';
import { userStore } from "@/stores/userStore";
import { encodeFileAsBase64URL } from '@/helpers/imageBase64';
import Button from '@/components/Common/Button.vue';
import Input from '@/components/Common/Input.vue';
import TextArea from '@/components/Common/TextArea.vue';
export default {
    components: {
        ThemeToggle,
        Button,
        Input,
        TextArea
    },
    setup() {
        const store = userStore();
        const user = store.getUser;
        const editMode = ref(false);
        user.background = user.background || '#ffffff';
        const toggleEditMode = () => {
            editMode.value = !editMode.value;
        };
        const saveChanges = () => {
            console.log('Guardando cambios...');
            store.updateUser(user);
            editMode.value = false;

        };
        const onFileChange = async (event) => {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    user.photo = e.target.result;
                };
                reader.readAsDataURL(file);
            }
            const newFile = await encodeFileAsBase64URL(file);
            user.photo = newFile;
        };

        return {
            onFileChange,
            user,
            editMode,
            toggleEditMode,
            saveChanges,
            onFileChange,
        };
    },
};
</script>
