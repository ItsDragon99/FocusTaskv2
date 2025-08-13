import {
    getUserFromCookiesApi, loginApi,
    loginWithGoogleApi, registerApi, logoutApi
} from "../api/authApi"
import { tryCatchUtil } from "../utils/tryCatchUtil"

export const getUserFromSessionService = tryCatchUtil(
    async () => {
        const response = await getUserFromCookiesApi();
        return response.data.data.user;
    },
    { setErrorInStore: false }
);
export const loginService = tryCatchUtil(async (user) => {
    const response = await loginApi(user);
    return { status: response.status };
});

export const loginWithGoogleService = () => {
    return loginWithGoogleApi();
};


export const logoutService = tryCatchUtil(async () => {
    const response = await logoutApi();
    return response.status;
});

export const registerService = tryCatchUtil(async (user) => {
    const { status } = await registerApi(user);
    return status;
});
