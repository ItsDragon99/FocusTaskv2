import { ref } from 'vue';
import { useRouter } from 'vue-router';


import axios from "axios";


export function useAuth() {
  const user = ref(null);

  const getUserFromCookies = async () => {
    try {
      const response = await axios.get("api/auth/getUserFromCookies");
      return response.data.user;
    } catch (error) {
      console.error('Failed to get user', error);
    }
  }
  const login = async (user) => {
    console.log('Logging in', user);
    try {
      const response = await axios.post("api/auth/", user);
      return response.status;
    } catch (error) {   
      console.error('Login failed', error);
    }
  };
  const loginWithGoogle = async (req, res) => {
    try {
      console.log('Logging in with Google');     
      // const response = await axios.get("api/auth/");
      window.location.href = 'http://localhost:3000/api/auth';

      return response.status;
    } catch (error) {
      console.error('Login with Google failed', error);
    }
  };
  const logout = () => {
    try {
      const reponse = axios.post("api/auth/signout");
      return reponse.status;
    } catch (error) {
      console.error('Logout failed', error);
    }  
  };

  const register = async (user) => {
    try {
        const response =await axios.post("api/auth/register", user);
        return response.status;
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return { user, login, loginWithGoogle, getUserFromCookies, logout, register };
}

