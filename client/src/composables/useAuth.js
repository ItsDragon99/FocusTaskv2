import { ref } from 'vue';
import { useRouter } from 'vue-router';


import axios from "axios";

import Cookies from 'js-cookie';

function saveToken(token) {
    Cookies.set('auth_token', token, { expires: 7, secure: true, sameSite: 'strict' });
    console.log('Token saved', token);
}

 function getToken() {
    const COOKIES = Cookies.get('auth_token');
    console.log('Token retrieved', COOKIES);
    return Cookies.get('auth_token');
}

export function useAuth() {
  const user = ref(null);

  const login = async (user) => {
    console.log('Logging in', user);
    try {
    const response = await axios.post("api/user/auth", user);
    saveToken(response.data.token);
    getToken();
    return response.status;
    } catch (error) {   
      console.error('Login failed', error);
    }
  };
  
  const logout = () => {
};

  const register = async (user) => {
    try {
        const response =await axios.post("api/user", user);
        return response.status;
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return { user, login, logout, register };
}

