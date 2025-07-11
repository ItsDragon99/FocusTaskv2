import { useUserStore } from "@/stores/userStore";
import { useProjectStore } from "@/stores/projectStore";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

export const checkAuth = async (to, from, next) => {
    const userStore = useUserStore();
    const projectStore = useProjectStore();
    let userMiddleware = userStore.getUser
    if (!userStore.getUser?.email) {
        await userStore.getUserFromCookies();
        await projectStore.fetchProjects();
        userMiddleware = userStore.getUser
    }
    const pathsAuth = ['login', 'signup']
    if (!userMiddleware && to.name === "workspace-home") {
        return next({ name: "login" });
    } else if (userMiddleware && pathsAuth.includes(to.name)) {
        return next({ name: "workspace-home", params: { userId: userMiddleware.id } });
    }
    next();
};
