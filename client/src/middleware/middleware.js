import { useUserStore } from "@/stores/userStore";
import { useProjectStore } from "@/stores/projectStore";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

export const checkAuth = async (to, from, next) => {
    const userStore = useUserStore();
    const checkUser = tryCatchUtil(async () => {
        const projectStore = useProjectStore()
        if (!userStore.getUser.email) {
            await projectStore.fetchProjects()
            await userStore.getUserFromCookies();
        }
        return userStore.getUser;
    });
    const user = await checkUser();
    const pathsAuth = ['login', 'signup']
    if (!user && to.name === "workspace-home") {
        return next({ name: "login" });
    } else if (user && pathsAuth.includes(to.name)) {
        return next({ name: "workspace-home", params: { userId: user.id } });
    }
    next();
};
