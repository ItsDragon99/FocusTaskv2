<template>
    <div class="h-full w-full rounded-full relative overflow-hidden">
        <div v-if="user.photo && !isLoaded"
            class="animate-circle absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
            <div
                class="w-6 h-6 border-4 border-gray-300 dark:border-gray-700 border-t-blue-500 dark:border-t-blue-400 rounded-full animate-spin">
            </div>
        </div>
        <img v-if="user.photo" :src="user.photo" :alt="user.name" :title="user.name"
            class="h-full w-full rounded-full object-cover transition-opacity duration-500"
            :class="isLoaded ? 'opacity-100  animate-fade-scale' : 'opacity-0 '" @load="loadPhoto()" />
        <div v-else
            class="h-full w-full rounded-full dark:bg-gray-300 bg-black flex items-center justify-center dark:text-black text-white"
            :title="user.name">
            {{ user.nickname ? user.nickname.charAt(0).toUpperCase() : (user.name ? user.name.charAt(0).toUpperCase() :
                'N/A') }}
        </div>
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

<style scoped>
@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

.animate-spin {
    animation: spin 1s linear infinite;
}

@keyframes fade-scale {
    0% {
        opacity: 0;
        transform: scale(0.8);
    }

    50% {
        opacity: 1;
        transform: scale(1.05);
    }

    100% {
        opacity: 1;
        transform: scale(1);
    }
}

.animate-fade-scale {
    animation: fade-scale 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes circle-in-hesitate {
  0% {
    clip-path: circle(0%);
  }
  40% {
    clip-path: circle(40%);
  }
  100% {
    clip-path: circle(125%);
  }
}

.animate-circle {
  animation: 2.5s cubic-bezier(.25, 1, .30, 1) circle-in-hesitate both;
}
</style>
