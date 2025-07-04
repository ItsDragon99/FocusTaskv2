import {
    getUserFromCookiesApi, loginApi,
    loginWithGoogleApi, registerApi, logoutApi
} from "../api/authApi"
import { tryCatchUtil } from "../utils/tryCatchUtil"

export const getUserFromSessionService = () => tryCatchUtil(async () => {
    const response = await getUserFromCookiesApi();
    // return response.data.user;
});
export const loginService = tryCatchUtil(async (user) => {

    const response = await loginApi(user);
    return response;
});

export const loginWithGoogleService = () => tryCatchUtil(async () => {
    console.log("Login in google")
    return await loginWithGoogleApi();
});


export const logoutService = () => tryCatchUtil(async () => {
    const response = await logoutApi();
    // return response.status;
});

export const registerService = tryCatchUtil(async (user) => {
    const { status } = await registerApi(user);
    return status;
});
