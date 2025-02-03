import { defineStore } from "pinia";
import { ref } from "vue";

import { loginWithGoogle, login, logout, register, getUserFromCookies } from "@/api/authApi";

import { updateUser } from "@/api/userApi";
export const userStore = defineStore('user', {
    state: () => ({
        user: ref(null),
    }),
    actions: {
        async getUserFromCookies() {
            try {
                const response = await getUserFromCookies();
                this.user = response.data.user;
                return this.user;
            } catch (error) {
                console.error('Error en getUserFromCookies', error);
                throw error;
            }
        },
        async login(user) {
            console.log('Logging in', user);
            try {
                const response = await login(user);
                return response;
            } catch (error) {
                console.error('Login failed', error);
            }
        },
        async loginWithGoogle() {
            try {
                console.log('Logging in with Google');
                // const response = await axios.get("api/auth/");
                await loginWithGoogle();
                return response.status;
            } catch (error) {
                console.error('Login with Google failed', error);
            }
        },
        async logout() {
            try {
                const reponse = await logout();
                if (reponse.status === 200) {
                    this.user = null;
                }
                return reponse.status;
            } catch (error) {
                console.error('Logout failed', error);
            }
        },
        async register(user) {
            try {
                const response = await register(user);
                return response.status;
            } catch (error) {
                console.error('Register failed', error);
            }
        },
        async updateUser(user) {
            try {
                // console.log('Updating user', user);
                const response = await updateUser(user);
                this.user = user;
                console.log('User updated from databases', response.data);
                console.log('User updated from pinia', this.user);
            } catch (error) {
                console.error('Update user failed', error);
            }
        },
    },
    getters: {
        getUser: (state) => state.user,
    },

});