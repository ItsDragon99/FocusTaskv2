import { useAuth } from "@/composables/useAuth";
import { userData } from "@/composables/user";

export default async function checkAuth(to, from, next) {
    const { getUserFromCookies } = useAuth();
    const { user } = userData();
    try {
        await getUserFromCookies();
    } catch (error) {
        console.error('Error fetching user:', error);
        next({ path: '/login' });
    }

    if (user.value && (to.path === '/login' || to.path === '/signup')) {
        next({ name: 'workspace-home', params: { userId: user.value.id } });
    } else if (!user.value && to.meta.requiresAuth) {
        next({ path: '/login' });
    } else if (to.name === 'workspace' && to.params.userId !== user.value?.id) {
        next({ name: 'workspace', params: { userId: user.value.id } });
    } else {
        next();
    }
    
}
