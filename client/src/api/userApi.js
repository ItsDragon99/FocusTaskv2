import axios from "axios";

export const getUserByUUID = (uuid) => axios.get(`/api/user/${uuid}`);
