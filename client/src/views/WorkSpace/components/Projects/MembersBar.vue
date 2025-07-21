<template>
    <div
        class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-gray-300 dark:border-gray-700 w-full">
        <h2 class="text-2xl font-semibold text-black dark:text-white mb-4">Members</h2>

        <ul class="flex flex-wrap items-center gap-4">
            <li v-if="members.length > 0" v-for="member in members.slice(0, 8)" :key="member._id"
                class="w-14 h-14 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-slate-700">
                <Avatar :user="member" class="w-12 h-12" />
            </li>

            <li v-else
                class="w-full py-6 text-center text-gray-500 dark:text-gray-400 italic bg-gray-50 dark:bg-slate-700 rounded-lg">
                No hay miembros
            </li>
        </ul>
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