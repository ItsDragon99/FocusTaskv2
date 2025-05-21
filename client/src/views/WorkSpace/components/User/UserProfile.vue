<template>
    <div  class="sticky inset-x-0 bottom-0 border-t border-gray-100 dark:border-gray-800">
        <router-link :to="{ name: 'workspace-account', params: { userId: user.id } }"
            class="flex items-center gap-2 bg-white p-4 hover:bg-gray-50 dark:bg-black dark:hover:bg-gray-900">
           <div class="w-10 h-10">
            <Avatar :user="user" />
           </div>
            <p class="text-xs">
                <strong class="block font-medium text-gray-700 dark:text-gray-300">
                    {{ user.nickname ? user.nickname : (user.name ?
                        user.name.charAt(0).toUpperCase() : 'No existe nombre') }}
                </strong>
                <span class="text-gray-500 dark:text-gray-400">{{ user.email }}</span>
            </p>
        </router-link>
    </div>
</template>

<script>
import Avatar from './Avatar.vue'
export default {
    components: {
        Avatar,
    },
    props: {
        user: {
            type: Object,
            required: true,
        },
    },
};
</script>
