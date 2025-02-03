<template>
    <main class="w-full h-screen flex flex-col items-center justify-center px-4 dark:bg-black">
        <div class="max-w-sm w-full text-gray-600 space-y-5 dark:text-gray-300">
            <div class="text-center grid justify-center justify-items-center pb-8">
                <Logo></Logo>
                <div class="mt-5">
                    <h3 class="text-gray-800 text-2xl font-bold sm:text-3xl dark:text-gray-100">
                        Log in to your account
                    </h3>
                </div>
            </div>

            <form @submit.prevent="login" class="space-y-5">
                <div>
                    <label class="font-medium dark:text-gray-300"> Email </label>
                    <input v-model="email" type="email" required
                        class="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:focus:border-indigo-500" />
                </div>
                <div>
                    <label class="font-medium dark:text-gray-300"> Password </label>
                    <input v-model="password" type="password" required
                        class="w-full mt-2 px-3 py-2 text-gray-500 bg-transparent outline-none border focus:border-indigo-600 shadow-sm rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:focus:border-indigo-500" />
                </div>
                <div class="flex items-center justify-between text-sm">
                    <div class="flex items-center gap-x-3">

                        <input v-model="passwordRemembered" type="checkbox" id="remember-me-checkbox"
                            class="checkbox-item peer hidden" />


                        <label for="remember-me-checkbox"
                            class="relative flex w-5 h-5 bg-white peer-checked:bg-[#206BDE] rounded-md border ring-offset-2 ring-[#206BDE] duration-150 peer-active:ring cursor-pointer after:absolute after:inset-x-0 after:top-[3px] after:m-auto after:w-1.5 after:h-2.5 after:border-r-2 after:border-b-2 after:border-white after:rotate-45 dark:bg-gray-800 dark:border-gray-700"></label>
                        <span class="dark:text-gray-300">Remember me</span>


                    </div>
                    <a href="javascript:void(0)"
                        class="text-center text-[#206BDE] hover:text-[#67acfa] dark:text-indigo-400 dark:hover:text-indigo-300">Forgot
                        password?</a>
                </div>
                <button type="submit"
                    class="w-full px-4 py-2 text-white font-medium bg-[#206BDE] hover:bg-[#2082de] active:bg-[#2082de] rounded-lg duration-150 dark:bg-indigo-600 dark:hover:bg-indigo-500 dark:active:bg-indigo-700">
                    Sign in
                </button>
            </form>

            <button @click="loginWithGoogle"
                class="w-full flex items-center justify-center gap-x-3 py-2.5 border rounded-lg text-sm font-medium hover:bg-gray-50 duration-150 active:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800 dark:active:bg-gray-700">
                <img src="https://raw.githubusercontent.com/sidiDev/remote-assets/7cd06bf1d8859c578c2efbfda2c68bd6bedc66d8/google-icon.svg"
                    alt="Google" class="w-5 h-5" />
                Continue with Google
            </button>

            <p class="text-center dark:text-gray-300">
                Don't have an account?
                <router-link :to="{ name: 'signup' }">
                    <span
                        class="font-medium text-[#206BDE] hover:text-[#2082de] dark:text-indigo-400 dark:hover:text-indigo-300">
                        Sign up
                    </span>
                </router-link>
            </p>
        </div>
    </main>
</template>
<script>
import Logo from '@/components/Logo/Logo.vue';
import { userStore } from "@/stores/userStore";
import { getAccount, saveAccount } from "@/helpers/accountLocalStorage";

export default {
    components: {
        Logo
    },
    data() {
        return {
            email: '',
            password: '',
            passwordRemembered: false
        }
    },
    async mounted() {
        const account = getAccount();
        if (account) {
            this.email = account.email;
            this.password = account.password;
            this.passwordRemembered = true;
        }
    },
    methods: {
        async rememberPassword() {
            this.passwordRemembered = !this.passwordRemembered;
            console.log(this.passwordRemembered);
        },
        async login() {
            try {
                const user = {
                    email: this.email,
                    password: this.password
                }
                const store = userStore();
                const response = await store.login(user);
                if (response.status === 200) {
                    const { password } = response.data;
                    if (this.passwordRemembered) {
                        const account = { email: this.email, password };
                        console.log('saving password', account);
                        saveAccount(account);
                    }
                    this.$router.push({ name: 'home' });
                }
            } catch (err) {
                console.log(err);
            }
        },
        async loginWithGoogle() {
            try {
                const store = userStore();
                await store.loginWithGoogle();
            } catch (err) {
                console.log(err);
            }
        }
    },

}
</script>