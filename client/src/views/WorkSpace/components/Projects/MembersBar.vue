<template>
    <div class="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg shadow-lg w-full ">
        <h2 class="text-2xl font-semibold ">Members</h2>
        <ul class="flex flex-wrap items-center  mt-4 space-x-4">
            <li v-if="members.length > 0" v-for="member in members.slice(0, 5)" :key="member._id" class="w-12 h-12">
                <Avatar :user="member" />
            </li>
            <li v-if="members.length === 0" class="flex items-center justify-center w-full py-6 text-gray-400 text-base italic bg-slate-100 dark:bg-slate-800 rounded">
                <span class="mx-auto">No hay miembros</span>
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