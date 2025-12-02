import { useUserStore } from "@/stores/userStore";
import { useProjectStore } from "@/stores/projectStore";

const loadSession = async () => {
    const userStore = useUserStore();
    if (!userStore.getUser.email) {
        await userStore.getUserFromCookies();
        if (userStore.getUser.email) await useProjectStore().fetchProjects();
    }
    return userStore.getUser;
};

export const checkAuth = async (to, from, next) => {
    const user = await loadSession();
    if (!user.email) return next({ name: "login" });
    next();
};

// Login and signup send a signed in user straight to the workspace
export const checkGuest = async (to, from, next) => {
    const user = await loadSession();
    if (user.email) return next({ name: "workspace-home", params: { userId: user.id } });
    next();
};
