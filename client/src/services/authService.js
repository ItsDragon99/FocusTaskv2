import {
    getUserFromCookiesApi, loginApi,
    loginWithGoogleApi, registerApi, logoutApi
} from "../api/authApi"
import { tryCatchUtil } from "../utils/tryCatchUtil"

export const getUserFromSessionService = () => tryCatchUtil(async () => {
    const response = await getUserFromCookies();
    // return response.data.user;
});
export const loginService = tryCatchUtil(async (user) => {
    const response = await login(user);
    return response;
});

export const loginWithGoogleService = () => tryCatchUtil(async () => {
    await loginWithGoogle();
});


export const logoutService = () => tryCatchUtil(async () => {
    const response = await logout();
    // return response.status;
});

export const registerService = (user) => tryCatchUtil(async () => {
    const response = await register(user);
    // return response.status;
});