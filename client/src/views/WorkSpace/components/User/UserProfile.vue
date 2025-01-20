<template>
    <div v-if="user" class="sticky inset-x-0 bottom-0 border-t border-gray-100 dark:border-gray-800">
        <router-link :to="{ name: 'my-account', params: { userId: user.id } }"
            class="flex items-center gap-2 bg-white p-4 hover:bg-gray-50 dark:bg-black dark:hover:bg-gray-900">
            <p class="text-xs">
                <strong class="block font-medium text-gray-700 dark:text-gray-300">
                    {{ user.name ? user.name : 'No existe nombre' }}
                </strong>
                <span class="text-gray-500 dark:text-gray-400">{{ user.email }}</span>
            </p>
        </router-link>
    </div>
</template>

<script>
export default {
    props: {
        user: {
            type: Object,
            required: true,
        },
    },
};
</script>
