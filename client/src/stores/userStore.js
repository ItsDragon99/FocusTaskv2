import { defineStore } from "pinia";

import {
    getUserFromSessionService, loginService,
    loginWithGoogleService, logoutService, registerService
} from "../services/authService"

import { defaultUser } from "@/schemas/userSchema"
import { updateUserService, deleteUserService, searchUserService } from "@/services/userService";

export const useUserStore = defineStore('user', {
    state: () => ({
        user: defaultUser
    }),
    actions: {
        async getUserFromCookies() {
            this.user = (await getUserFromSessionService()) ?? { ...defaultUser };
        },
        async login(user) {
            return await loginService(user);
        },
        async loginWithGoogle() {
            return loginWithGoogleService();
        },
        async logout() {
            const status = await logoutService();
            if (status === 200) {
                this.user = { ...defaultUser }
            }
            return status;
        },
        async register(user) {
            return await registerService(user);
        },
        async updateUser(user) {
            const status = await updateUserService(user);
            if (status === 204)
                this.user = user;
            return { status }
        },
        async deleteUser() {
            const status = await deleteUserService(this.user);
            if (status === 204)
                this.user = { ...defaultUser }
            return status;
        },
        async searchUser(query) {
            return await searchUserService(query);
        }
    },
    getters: {
        getUser: (state) => state.user,
    },

});