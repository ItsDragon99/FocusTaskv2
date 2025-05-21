<template>
    <li>
        <router-link :to="to"
            :class="[' w-full flex items-center space-x-2 rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800',
                isActive ? 'text-gray-900 bg-gray-300 dark:text-gray-100 dark:bg-gray-700' : 'text-gray-700 hover:text-gray-800 dark:text-gray-300 dark:hover:text-gray-100']">
            <p>
                <slot></slot>
            </p>
            <p>
                {{ text }}
            </p>
        </router-link>
    </li>
</template>

<script>
import { useRouter } from 'vue-router';
import { ref, watch } from 'vue';

export default {
    props: {
        to: {
            type: [String, Object],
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
    setup(props) {
        const router = useRouter();
        const isActive = ref(false);

        watch(router.currentRoute, (newRoute) => {
            if(props.to.params && props.to.params.projectId) {
                isActive.value = newRoute.params.projectId === props.to.params.projectId;
            } else {
                isActive.value = newRoute.name === props.to.name;
            }
        });

        return {
            isActive,
        };
    },
};

</script>
