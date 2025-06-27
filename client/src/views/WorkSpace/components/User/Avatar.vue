<template>
    <div class="h-full w-full rounded-full relative overflow-hidden">
        <Spinner :condition="user.photo && !isLoaded" />
        <img v-if="user.photo" :src="user.photo" :alt="user.name" :title="user.name"
            class="h-full w-full rounded-full object-cover transition-opacity duration-500"
            :class="isLoaded ? 'opacity-100  animate-fade-scale' : 'opacity-0 '" @load="loadPhoto()" />
        <div v-else :title="user.name" class="h-full w-full rounded-full bg-neutral-200 dark:bg-neutral-700 flex
             items-center justify-center text-neutral-800 dark:text-neutral-200 font-semibold text-lg uppercase">
            {{ user.nickname ? user.nickname.charAt(0) : (user.name ? user.name.charAt(0) : 'N/A') }}
        </div>

    </div>
</template>

<script>
import Spinner from "../Common/Spinner.vue"
export default {
    components: {
        Spinner
    },
    props: {
        user: {
            type: Object,
            required: true,
        },
    },
    data() {
        return {
            isLoaded: false,
        }
    },
    methods: {
        loadPhoto() {
            setTimeout(() => {
                this.isLoaded = true;
            }, 1500);
        },
    },
}
</script>
