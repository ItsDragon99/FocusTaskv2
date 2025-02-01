<template>

    <div
        class="w-full h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center  justify-start overflow-y-auto ">

        <div class="w-full  flex items-center justify-center" :style="{ backgroundColor: user.background || '' }">

            <div class=" w-48 h-48     flex items-center justify-center ">
                <img v-if="user.photo" :src="user.photo" alt="user"
                    class="-mb-20 shadow-lg border-4 border-gray-700 rounded-full w-48 h-48 object-cover" />
                <p v-else class="border-gray-700 rounded-full text-gray-700 dark:text-gray-300 text-4xl font-semibold">
                    {{ user.name ? user.name.charAt(0).toUpperCase() : "N/A" }}
                </p>
            </div>

        </div>


        <div class="mt-16 w-full max-w-2xl  dark:bg-gray-900 dark:text-white text-black p-6 rounded-lg ">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl w-full font-semibold">Perfil</h2>

                <div class="flex w-full items-center justify-end space-x-5">
                    <button @click="toggleEditMode"
                        class="flex items-center px-4 py-2 bg-[#206BDE] text-white rounded-lg hover:bg-[#1858B0] transition">
                        <span class="mr-2">{{ editMode ? 'Deshabilitar' : 'Habilitar' }}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                        </svg>
                    </button>
                    <ThemeToggle />
                </div>

            </div>

            <form @submit.prevent="saveChanges" class="space-y-4">
                <div class="text-center">
                    <div v-if="!editMode" class="text-2xl font-semibold">
                        {{ user.nickname ? user.nickname : user.name }}
                    </div>
                    <input v-if="editMode" v-model="user.nickname"
                        class="w-full text-center font-semibold bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 p-2 rounded-lg focus:ring focus:ring-[#206BDE]"
                        placeholder="Ingresa tu nickname" />
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label for="name" class="block text-sm mb-1">Nombre:</label>
                        <input id="name" v-model="user.name" :disabled="!editMode"
                            class="border p-2 w-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded-lg h-10 focus:ring focus:ring-[#206BDE]"
                            placeholder="Nombre completo" />
                    </div>

                    <div>
                        <label for="email" class="block text-sm mb-1">Email:</label>
                        <input id="email" v-model="user.email" :disabled="!editMode" type="email"
                            class="border p-2 w-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded-lg h-10 focus:ring focus:ring-[#206BDE]"
                            placeholder="Correo electrónico" />
                    </div>

                    <div class="md:col-span-2">
                        <label for="bio" class="block text-sm mb-1">Biografía:</label>
                        <textarea id="bio" v-model="user.biography" :disabled="!editMode"
                            class="border p-2 w-full bg-gray-200 dark:bg-gray-800 text-black dark:text-white rounded-lg resize-none h-20 focus:ring focus:ring-[#206BDE]"
                            placeholder="Escribe algo sobre ti"></textarea>
                    </div>

                    <div>
                        <label for="background" class="block text-sm mb-1">Color de Fondo:</label>
                        <input id="background" v-model="user.background" :disabled="!editMode" type="color"
                            class="border w-full h-10 rounded-lg cursor-pointer bg-gray-200 dark:bg-gray-800 p-1" />
                    </div>

                    <div>
                        <label for="image" class="block text-sm mb-1">Foto:</label>
                        <input id="image" type="file" @change="onFileChange" :disabled="!editMode"
                            class="border w-full bg-gray-200 dark:bg-gray-800 rounded-lg h-10 cursor-pointer file:cursor-pointer file:bg-gray-300 dark:file:bg-slate-800
                                 file:text-black dark:file:text-white file:rounded-lg file:px-3 file:py-1.5 hover:file:bg-gray-400 dark:hover:file:bg-slate-600 transition translate-x-0" />
                    </div>
                </div>

                <div v-if="editMode" class="flex justify-end">
                    <button type="submit"
                        class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                        Guardar Cambios
                    </button>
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
export default {
    components: {
        ThemeToggle,
    },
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
