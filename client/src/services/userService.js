import { tryCatchUtil } from "../utils/tryCatchUtil"
import { getUserByUUIDApi, updateUserApi, deleteUserApi } from "../api/userApi"

export const getUserByUUIDService = tryCatchUtil(async (uuid) => {
    const response = await getUserByUUIDApi(uuid);
    return response.data.user;
});

export const updateUserService = tryCatchUtil(async (user) => {
    const response = await updateUserApi(user);
    return response.status;
});

export const deleteUserService = tryCatchUtil(async (user) => {
    const response = await deleteUserApi(user);
    return response.status;
})
