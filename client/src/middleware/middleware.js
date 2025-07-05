import { useUserStore } from "@/stores/userStore";
import { projectStore } from "@/stores/projectStore";

export default async function checkAuth(to, from, next) {
    // const store = userStore();
    // const project = projectStore();
    // try {
    //     console.log("Comprobando usuario logueado...");
    //     if (!store.getUser) {
    //         await store.getUserFromCookies();
    //         await project.getProjectByUser(store.getUser.id);
    //         console.log("Usuario logueado:", store.getUser);
    //         console.log("Proyectos del usuario:", project.getProjects);

    //     }
    //     else console.log("Usuario ya logueado:", store.getUser);
    // } catch (error) {
    //     console.error("Error en checkAuth:", error);
    // }
    // const user = store.getUser;
    // const pathsAuth = ['login', 'signup']

    // if (!user && to.name === "workspace-home") {
    //     console.log("No hay usuario logueado, redirigiendo al login...");
    //     return next({ name: "login" });
    // } else if (user && pathsAuth.includes(to.name)) {
    //     console.log("Usuario ya logueado, redirigiendo a su workspace...");
    //     return next({ name: "workspace-home", params: { userId: user.id } });
    // }
    // if (user && to.name === "login") {
    //     console.log("Usuario ya logueado, redirigiendo a su workspace...");
    //     return next({ name: "workspace-home", params: { userId: user.id } });
    // }

    // return next();
}
