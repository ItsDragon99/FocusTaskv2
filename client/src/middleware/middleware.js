import { useAuth } from "@/composables/useAuth";
export default async function checkAuth(to, from, next) {
    try{
        var user = await useAuth().getUserFromCookies();
    } catch (error) {
        next({ name: 'login' });
    }

    const pages = ['login', 'signup'];
    if (user) {
        if (to.name !== 'workspace') {
            next({ name: 'workspace' });
        } else {
            next();
        }
    } else {
        if (pages.includes(to.name)) {
            next();
        } else {
            next({ name: 'login' });
        }
    }
}