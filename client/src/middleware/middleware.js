import { useAuth } from "@/composables/useAuth";
export default async function checkAuth(to, from, next) {
    const { user, getUserFromCookies } = useAuth();
    try {
        await getUserFromCookies();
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
