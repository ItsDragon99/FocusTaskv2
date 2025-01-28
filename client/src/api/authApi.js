import axios from "axios";

export const login = (user) => axios.post("api/auth/", user);
export const loginWithGoogle = () => window.location.href = 'http://localhost:3000/api/auth';
export const logout = () => axios.post("/api/auth/signout");
export const register = (user) => axios.post("api/auth/register", user);
export const getUserFromCookies = () => axios.get("/api/auth/getUserFromCookies");
export const updateUser = (user) => axios.put(`/api/user/${user.id}`, user);


