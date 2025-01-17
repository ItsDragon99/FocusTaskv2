import { useAuth } from "@/composables/useAuth";
import { ref } from "vue";

export const user = ref(null);
export default async function checkAuth(to, from, next) {
    try {
        if(!user.value) {
            user.value = await useAuth().getUserFromCookies();
        }
    } catch (error) {
        console.error('Error fetching user:', error);
        next({ path: '/login' });
    }

    if (user.value && (to.path === '/login' || to.path === '/signup')) {
        next({ name: 'workspace', params: { userId: user.value.id } });
    } else if (!user && to.meta.requiresAuth) {
        next({ path: '/login' });
    } else {
        next();
    }
}
