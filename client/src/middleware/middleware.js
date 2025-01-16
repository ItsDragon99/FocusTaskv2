import { useAuth } from "@/composables/useAuth";
export default async function checkAuth(to, from, next) {

    try {
        var user = await useAuth().getUserFromCookies();
    } catch (error) {
        next({ name: 'login' });
    }
    console.log(user);    
    next();
}