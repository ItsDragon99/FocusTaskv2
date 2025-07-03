import axios from "axios";

export const getUserByUUIDApi = (uuid) =>
    axios.get(`/api/user/${uuid}`);

export const updateUserApi = (user) =>
    axios.put(`/api/user/${user.id}`, user);

// export const searchUser = () =>
//     axios.get("/api/user/search/:q");
