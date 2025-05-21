<template>
    <button @click="loginWithGoogle" class="w-full flex items-center justify-center gap-x-3 py-2.5 px-4 border rounded-lg text-sm font-medium  transform hover:scale-95
             transition-all duration-200 ease-in-out  
             bg-white text-gray-700 border-gray-300 shadow-sm 
             hover:bg-gray-100 hover:shadow-md active:scale-95
             dark:bg-gray-900 dark:text-gray-200 dark:border-gray-700 
             dark:hover:bg-gray-800 dark:hover:shadow-md dark:active:scale-95">
        <img src="https://raw.githubusercontent.com/sidiDev/remote-assets/7cd06bf1d8859c578c2efbfda2c68bd6bedc66d8/google-icon.svg"
            alt="Google" class="w-5 h-5" />
        Continue with Google
    </button>
</template>


<script>
import { userStore } from "@/stores/userStore";

export default {
    methods: {
        async loginWithGoogle() {
            try {
                const store = userStore();
                await store.loginWithGoogle();
            } catch (err) {
                console.log(err);
            }
        }
    }
}
</script>