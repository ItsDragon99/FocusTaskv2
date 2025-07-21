import axios from "axios";

const USER_EDNPOINT = "/api/v1/user";

export const getUserByUUIDApi = (uuid) =>
    axios.get(`${USER_EDNPOINT}/${uuid}`);

export const updateUserApi = (user) =>
    axios.put(`${USER_EDNPOINT}/${user.id}`, user);

export const deleteUserApi = (user) =>
    axios.delete(`${USER_EDNPOINT}/${user.id}`, user);

export const searchUser = (query) =>
    axios.get(`${USER_EDNPOINT}/search?q=${encodeURIComponent(query)}`);
