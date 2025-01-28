<template>
    <main class="w-full h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-black sm:px-4">
        <div class="w-full space-y-6 text-gray-600 dark:text-gray-300 sm:max-w-md">
            <div class="text-center grid justify-items-center">
                <Logo></Logo>
                <div class="mt-5 space-y-2">
                    <h3 class="text-gray-800 dark:text-gray-100 text-2xl font-bold sm:text-3xl">
                        Create an account
                    </h3>
                    <p class="">
                        Already have an account?
                        <router-link to="/login">
                            <a class="font-medium text-[#206BDE] dark:text-[#67acfa] hover:text-[#67acfa]">
                                Log in
                            </a>
                        </router-link>
                    </p>
                </div>
            </div>
            <div class="bg-white dark:bg-black shadow p-4 py-6 sm:p-6 sm:rounded-lg">


                <!-- Aqui va la parte de registrarse -->
                <form class="space-y-5" @submit.prevent="addNewUser">
                    <div>
                        <label class="font-medium dark:text-gray-300">Name</label>
                        <input type="text" required v-model="name"
                            class="w-full mt-2 px-3 py-2 text-gray-500 dark:text-white bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:focus:border-indigo-500" />
                    </div>
                    <div>
                        <label class="font-medium dark:text-gray-300">Email</label>
                        <input type="email" required v-model="email"
                            class="w-full mt-2 px-3 py-2 text-gray-500 dark:text-white bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:focus:border-indigo-500" />
                    </div>
                    <div>
                        <label class="font-medium dark:text-gray-300">Password</label>
                        <input type="password" required v-model="password"
                            class="w-full mt-2 px-3 py-2 text-gray-500 dark:text-white bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:focus:border-indigo-500" />
                    </div>
                    <button type="submit"
                        class="w-full px-4 py-2 text-white font-medium bg-[#206BDE] hover:bg-[#2082de] active:bg-[#2082de] rounded-lg duration-150">
                        Create account
                    </button>
                </form>


                <div class="mt-5">
                    <button @click="loginWithGoogle"
                        class="w-full flex items-center justify-center gap-x-3 py-2.5 mt-5 border dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 duration-150 active:bg-gray-100 dark:active:bg-gray-600">
                        <img src="https://raw.githubusercontent.com/sidiDev/remote-assets/7cd06bf1d8859c578c2efbfda2c68bd6bedc66d8/google-icon.svg"
                            alt="Google" class="w-5 h-5" />
                        Continue with Google
                    </button>
                </div>

            </div>
        </div>
    </main>
</template>
<script>
import Logo from '@/components/Logo/Logo.vue';
import { userStore } from "@/stores/userStore";

export default {
    name: "App",
    components: {
        Logo
    },
    data() {
        return {
            name: "",
            email: "",
            password: ""
        };
    },
    methods: {
        async addNewUser() {
            const store = userStore();
            const user = {
                name: this.name,
                email: this.email,
                password: this.password
            };
            // e.preventDefault();
            const status = await store.register(user);
            if (status === 200) {
                this.$router.push("/login");
            }
        },
        async loginWithGoogle() {
            try {
                await store.loginWithGoogle();
            } catch (err) {
                console.log(err);
            }
        }
    }
};
</script>
