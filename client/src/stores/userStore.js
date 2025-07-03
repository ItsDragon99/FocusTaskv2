import { defineStore } from "pinia";
import { ref } from "vue";

import {
    getUserFromSessionService, loginService,
    loginWithGoogleService, logoutService, registerService
} from "../services/authService"


import { updateUserService } from "@/services/userService";

export const userStore = defineStore('user', {
    state: () => ({
        user: null,
    }),
    actions: {
        async getUserFromCookies() {
            this.user = getUserFromSessionService();
        },
        async login(user) {
            return await loginService(user);
        },
        async loginWithGoogle() {
            const response = await loginWithGoogleService();
            return response;
        },
        async logout() {
            const reponse = await logoutService();
            if (reponse.status === 200) {
                this.user = null;
            }
            return reponse.status;
        },
        async register(user) {
            const response = await registerService(user);
            return response.status;
        },
        async updateUser(user) {
            const response = await updateUserService(user);
            this.user = user;
        },
    },
    getters: {
        getUser: (state) => state.user,
    },

});