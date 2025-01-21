import { useAuth } from "@/composables/useAuth";

export default async function checkAuth(to, from, next) {
    const { getUserFromCookies } = useAuth();
    const currentUser = await getUserFromCookies();
    if (!currentUser) {
        if (to.name !== 'login' && to.name !== 'signup') {
            return next({ name: 'login' });
        } else {
            return next();
        }
    } else {
        if (to.name === 'login' || to.name === 'signup') {
            return next({ name: 'workspace-home', params: { userId: currentUser.id } });
        }
    }

    return next();
}
