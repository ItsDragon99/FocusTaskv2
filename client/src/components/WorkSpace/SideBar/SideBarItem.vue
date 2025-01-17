<template>
    <li>
        <a :href="to"
            class="block w-full rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 hover:text-gray-800 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-100">
            {{ text }}
        </a>
    </li>
</template>

<script>
export default {
    props: {
        to: {
            type: String,
            default: '#',
        },
        text: {
            type: String,
            required: true,
        },
        isButton: {
            type: Boolean,
            default: false,
        },
    },
};
</script>