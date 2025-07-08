<template>
    <div
        class="p-11 md:p-0 w-full bg-gray-100 dark:bg-gray-900  min-h-screen flex flex-col items-center justify-center space-y-24">
        <div class=" w-full md:w-7/12 " v-for="action in actions" :key="action.title">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">{{ action.title }}</h2>
            <p class="text-gray-700 dark:text-gray-300 mb-4">
                {{ action.subtitle }}
            </p>
            <Button :title="action.buttonText" :action="action.action" :mode="action.type" />
        </div>
    </div>
</template>

<script>
import { useUserStore } from "@/stores/userStore";
import { useProjectStore } from "@/stores/projectStore";
import Button from "@/components/Common/Buttons/Button.vue";
import { useRouter } from "vue-router";

export default {
    components: {
        Button
    },
    data() {
        return {
            actions: [
                {
                    title: 'Cerrar Sesión',
                    subtitle: 'Al cerrar sesión, se finalizará tu sesión actual y no tendrás acceso a tus datos guardados hasta que vuelvas a iniciar sesión. Asegúrate de guardar tu trabajo antes de continuar.',
                    buttonText: 'Cerrar Sesión',
                    action: this.logout,
                    type: 'destroy'

                },
                {
                    title: 'Borrar Cuenta',
                    subtitle: 'Al borrar tu cuenta, se eliminarán todos los datos asociados de forma permanente, incluyendo configuraciones, publicaciones y cualquier otra información almacenada. Esta acción no se puede deshacer.',
                    buttonText: 'Borrar Cuenta',
                    action: this.deleteAccount,
                    type: 'destroy'
                }
            ]

        }
    },
    methods: {
        async logout() {
            const router = useRouter();

            const store = useUserStore();
            const response = await store.logout();

            if (response == 200) {
                const storeProject = useProjectStore();
                storeProject.logout();
                router.push('/login');
            }

        },
        deleteAccount() {
            console.log('Borrando cuenta...');
        }
    }
}
</script>
