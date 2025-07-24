import axios from "axios";
import { API_URL } from "../conf/config"

const AUTH_ENDPOINT = "/api/v1/auth"

export const loginApi = (user) =>
    axios.post(`${AUTH_ENDPOINT}/`, user);

export const loginWithGoogleApi = () =>
    window.location.href = 'http://192.168.1.67:3000/api/v1/auth';

export const logoutApi = () =>
    axios.post(`${AUTH_ENDPOINT}/signout`);

export const registerApi = (user) =>
    axios.post(`${AUTH_ENDPOINT}/register`, user);

export const getUserFromCookiesApi = () =>
    axios.get(`${AUTH_ENDPOINT}/getUserFromCookies`);

