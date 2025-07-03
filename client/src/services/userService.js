import { tryCatchUtil } from "../utils/tryCatchUtil"
import { getUserByUUIDApi, updateUserApi } from "../api/userApi"

export const getUserByUUIDService = tryCatchUtil(async (uuid) => {
    const response = await getUserByUUIDApi(uuid);
    return response.data.user;
});

export const updateUserService = tryCatchUtil(async (user) => {
    const response = await getUserByUUIDApi(user);
    return response.status;
});
