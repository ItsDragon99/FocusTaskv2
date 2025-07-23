<template>
    <div
b        class="flex-1 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700 text-center">
        <h2 class="text-2xl font-semibold text-black dark:text-white mb-4">Miembros</h2>

        <div v-if="members.length > 0" class="flex flex-wrap justify-center gap-4">
            <div v-for="member in members.slice(0, 12)" :key="member._id"
                class="w-16 h-16 rounded-full overflow-hidden flex items-center justify-center border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-slate-700 hover:ring-2 hover:ring-blue-400 transition-shadow"
                title="Ver perfil">
                <Avatar :user="member" class="w-14 h-14" />
            </div>
        </div>

        <div v-else class="text-gray-500 dark:text-gray-400 italic bg-gray-50 dark:bg-slate-700 py-6 rounded-lg mt-2">
            No hay miembros
        </div>
    </div>
</template>



<script>
import Avatar from "../User/Avatar.vue";

export default {
    props: {
        members: {
            type: Array,
            default: () => [],
        },
    },
    components: {
        Avatar,
    },
};
</script>