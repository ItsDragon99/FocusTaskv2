import axios from "axios";

export const getUserByUUID = (uuid) => axios.get(`/api/user/${uuid}`);

export const searchUser = () => axios.get("/api/user/search/:q");
