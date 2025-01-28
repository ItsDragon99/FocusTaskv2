<template>
    <div class="w-full grid overflow-y-scroll h-screen space-y-6 bg-slate-900">

        <div :class="['z-10 w-full h-[10rem] flex items-end justify-center', 'dark:bg-black bg-white']"
            :style="{ backgroundColor: user.background || '' }">
            <div
                class="w-44 h-44 -mb-20 border dark:border-gray-700 flex items-center justify-center rounded-full bg-white shadow-lg">
                <img v-if="user.photo" :src="user.photo" alt="user" class="w-full h-full rounded-full object-cover" />
                <p v-else class="text-gray-700 text-4xl font-semibold">{{ user.name ? user.name.charAt(0).toUpperCase()
                    : "N/A" }}</p>
            </div>
        </div>

        <div class="bg-gray-900 text-white p-6 rounded-lg shadow-md space-y-6">
            <div class="flex justify-between items-center">
                <h2 class="text-xl font-semibold">Perfil</h2>
                <button @click="toggleEditMode"
                    class="flex items-center px-2 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                    <span class="mr-2">{{ editMode ? 'Deshabilitar' : 'Habilitar' }}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                    </svg>
                </button>
            </div>

            <form @submit.prevent="saveChanges">
                <div class="mb-5">
                    <div v-if="!editMode" class="text-2xl text-center font-semibold ">
                        {{ user.nickname ? user.nickname : user.name }}
                    </div>
                    <input v-if="editMode" v-model="user.nickname"
                        class="w-full text-center font-semibold bg-transparent border-none"
                        placeholder="Ingresa tu nickname" />
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <div>
                        <label for="name" class="block text-sm mb-2">Nombre:</label>
                        <input id="name" v-model="user.name" :disabled="!editMode"
                            class="border p-2 w-full bg-gray-800 text-white rounded-lg h-10"
                            placeholder="Nombre completo" />
                    </div>

                    <div>
                        <label for="email" class="block text-sm mb-2">Email:</label>
                        <input id="email" v-model="user.email" :disabled="!editMode" type="email"
                            class="border p-2 w-full bg-gray-800 text-white rounded-lg h-10"
                            placeholder="Correo electrónico" />
                    </div>

                    <div class="md:col-span-2">
                        <label for="bio" class="block text-sm mb-2">Biografía:</label>
                        <textarea id="bio" v-model="user.biography" :disabled="!editMode"
                            class="border p-2 w-full bg-gray-800 text-white rounded-lg"
                            placeholder="Escribe algo sobre ti"></textarea>
                    </div>

                    <div>
                        <label for="background" class="block text-sm mb-2">Color de Fondo:</label>
                        <input id="background" v-model="user.background" :disabled="!editMode" type="color"
                            class="border p-2 w-full h-10" />
                    </div>

                    <div>
                        <label for="image" class="block text-sm mb-2">Foto:</label>
                        <input id="image" type="file" @change="onFileChange" :disabled="!editMode"
                            class="border p-2 w-full bg-gray-800 rounded-lg h-10" />
                    </div>

                    <div v-if="editMode" class="md:col-span-2 flex justify-end">
                        <button type="submit"
                            class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                            :disabled="!editMode">
                            Guardar Cambios
                        </button>
                    </div>


                </div>
            </form>
        </div>
    </div>
</template>

<script>
import { ref, watch } from 'vue';
import { userStore } from "@/stores/userStore";
import { encodeFileAsBase64URL } from '@/helpers/imageBase64';
export default {
    setup() {
        const store = userStore();
        const user = store.getUser;
        const editMode = ref(false);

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
