import axios from "axios";
import { API_URL } from "../conf/config"

export const loginApi = (user) =>
    axios.post("api/v1/auth/", user);

export const loginWithGoogleApi = () =>
    window.location.href = 'http://localhost:3000/api/v1/auth'; 

export const logoutApi = () =>
    axios.post("/api/v1/auth/signout");

export const registerApi = (user) =>
    axios.post("api/v1/auth/register", user);

export const getUserFromCookiesApi = () =>
    axios.get("/api/v1/auth/getUserFromCookies");

