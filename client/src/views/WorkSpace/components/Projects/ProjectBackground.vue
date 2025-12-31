<template>
    <div class="mb-4 relative w-full h-28 rounded border border-rule overflow-hidden bg-rack dark:border-rule-dark dark:bg-rack-dark" role="img"
        :aria-busy="shouldShowSpinner">

        <Spinner :condition="shouldShowSpinner" />
        <img v-if="project && project.image" :src="project.image" :alt="project.name" :title="project.name"
            :key="project.image" class="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
            :class="isLoaded ? 'opacity-100 animate-fade-scale' : 'opacity-0'" @load="handleImageLoad" />

    </div>
</template>



<script>
import Spinner from "../../../../components/common/Spinners/PhotoSpinner.vue"
import { defaultProject } from "../../../../schemas/projectSchema"
import { useImageStore } from '@/stores/imageStore'

export default {
    components: {
        Spinner
    },
    props: {
        project: {
            type: Object,
            required: true,
            default: () => ({ image: '', name: '' })
        }
    },
    data() {
        return {
            isLoaded: false,
            imageStore: useImageStore(),
            isChecking: true
        }
    },
    watch: {
        'project.image': {
            handler(newImage) {
                if (typeof newImage === 'string' && newImage.length > 0) {
                    this.isLoaded = false;
                    this.isChecking = true;
                    this.checkImageCache();
                }
            },
            immediate: true
        }
    },
    computed: {
        shouldShowSpinner() {
            const img = this.project.image;
            const isValidImage = typeof img === 'string' && (img.startsWith('data:image/') || img.startsWith('http'));
            return isValidImage && !this.isLoaded && this.isChecking;
        }
    },
    methods: {
        checkImageCache() {
            const img = this.project.image;

            const isValidImage = typeof img === 'string' && (img.startsWith('data:image/') || img.startsWith('http'));
            if (!isValidImage) {
                this.isLoaded = false;
                this.isChecking = false;
                return;
            }

            if (this.imageStore.isImageLoaded(img)) {
                this.isLoaded = true;
                this.isChecking = false;
                return;
            }

            const image = new Image();
            image.onload = () => {
                this.isLoaded = true;
                this.isChecking = false;
                this.imageStore.setImageLoaded(img);
            };
            image.onerror = () => {
                this.isLoaded = false;
                this.isChecking = false;
            };

            image.src = img;
        },
        handleImageLoad() {
            setTimeout(() => {
                this.isLoaded = true
                this.isChecking = false
                this.imageStore.setImageLoaded(this.project.image)
            }, 1500)
        }
    },
    mounted() {
        this.checkImageCache()
    }
}
</script>