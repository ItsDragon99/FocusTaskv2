<template>
    <div class="h-full w-full rounded-full relative overflow-hidden">
        <Spinner :condition="shouldShowSpinner" />
        <img v-if="user?.photo" :src="user.photo" :alt="user.name" :title="user.name"
            class="h-full w-full rounded-full object-cover transition-opacity duration-500"
            :class="isLoaded ? 'opacity-100 animate-fade-scale' : 'opacity-0'" @load="handleImageLoad" ref="imageRef" />

        <div v-else :title="user.name" class="flex h-full w-full items-center justify-center rounded-full bg-rack text-[0.8em] font-bold uppercase text-ink ring-[1.5px] ring-inset ring-ink/50 dark:bg-white/15 dark:text-white dark:ring-white/50">
            {{ user.nickname ? user.nickname.charAt(0) : (user.name ? user.name.charAt(0) : 'N/A') }}
        </div>
    </div>
</template>

<script>
import Spinner from "../../../../components/common/Spinners/PhotoSpinner.vue"
import { useImageStore } from '@/stores/imageStore'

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
            imageStore: useImageStore(),
            isChecking: true
        }
    },
    watch: {
        'user.photo'(newVal) {
            if (newVal) {
                this.isLoaded = false;
                this.isChecking = true;
                this.checkImageCache();
            }
        }
    },
    computed: {
        shouldShowSpinner() {
            return !!this.user.photo && !this.isLoaded && this.isChecking
        }
    },
    methods: {
        checkImageCache() {
            if (!this.user.photo) return
            if (this.imageStore.isImageLoaded(this.user.photo)) {
                this.isLoaded = true
                this.isChecking = false
                return
            }
            const img = new Image()
            img.src = this.user.photo
            if (img.complete) {
                this.isLoaded = true
                this.isChecking = false
                this.imageStore.setImageLoaded(this.user.photo)
            }
        },
        handleImageLoad() {
            setTimeout(() => {
                this.isLoaded = true
                this.isChecking = false
                this.imageStore.setImageLoaded(this.user.photo)
            }, 1500)
        }
    },
    mounted() {
        this.checkImageCache()
    }
}
</script>