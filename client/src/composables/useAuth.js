import axios from "axios";
import { reactive, ref } from "vue";

var user = reactive(null);

export function userData() {
  const updateUser = (newUser) => {
    Object.assign(user, newUser);
    console.log("Nuevo usuario actualizado = ", user);
  };
  return { user, updateUser };
}

export function useAuth() {

  const getUserFromCookies = async () => {
    try {
      const response = await axios.get("/api/auth/getUserFromCookies");
      user = response.data.user;
      return user;
    } catch (error) {
      console.error('Error en getUserFromCookies', error);
      throw error;
    }
  };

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

  const logout = async () => {
    const { user } = userData();
    try {
      const reponse = await axios.post("/api/auth/signout");
      if (reponse.status === 200) {
        user.value = null;
      }
      return reponse.status;
    } catch (error) {
      console.error('Logout failed', error);
    }
  };
  const register = async (user) => {
    try {
      const response = await axios.post("api/auth/register", user);
      return response.status;
    } catch (error) {
      console.error('Registration failed', error);
    }
  };

  return { login, loginWithGoogle, getUserFromCookies, logout, register };
}

