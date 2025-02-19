<template>
    <div class="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg shadow-lg w-full max-w-md">
        <h2 class="text-2xl font-semibold text-center">Members</h2>
        <ul class="flex flex-wrap items-center justify-center mt-4 space-x-4">
            <li v-for="member in members" :key="member._id" class="w-12 h-12">
                <Avatar :user="member" />
            </li>
            <li v-if="!members.length" class="text-gray-500 text-sm">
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