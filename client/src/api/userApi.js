import axios from "axios";
export const getUserByUUID = (uuid) => axios.get(`/api/user/${uuid}`);
export const updateUser = (user) => axios.put(`/api/user/${user.id}`, user);
export const searchUser = () => axios.get("/api/user/search/:q");
