import { defineStore } from "pinia";

import {
    getUserFromSessionService, loginService,
    loginWithGoogleService, logoutService, registerService
} from "../services/authService"

import { defaultUser } from "@/schemas/userSchema"
import { updateUserService } from "@/services/userService";

export const useUserStore = defineStore('user', {
    state: () => ({
        user: defaultUser
    }),
    actions: {
        async getUserFromCookies() {
            this.user = getUserFromSessionService();
        },
        async login(user) {
            return await loginService(user);
        },
        async loginWithGoogle() {
            return loginWithGoogleService();
        },
        async logout() {
            const reponse = await logoutService();
            if (reponse.status === 200) {
                this.user = null;
            }
            return reponse.status;
        },
        async register(user) {
            return await registerService(user);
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