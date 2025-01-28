import { userStore } from "@/stores/userStore";

export default async function checkAuth(to, from, next) {
    const store = userStore();
    try {
        console.log("Comprobando usuario logueado...");
        if (!store.getUser) {
            await store.getUserFromCookies();
            console.log("Usuario logueado:", store.getUser);
        }
        else console.log("Usuario ya logueado:", store.getUser);
    } catch (error) {
        console.error("Error en checkAuth:", error);
    }
    const user = store.getUser;
    if (!user && to.name !== "login") {
        console.log("No hay usuario logueado, redirigiendo al login...");
        return next({ name: "login" });
    }
    if (user && to.name === "login") {
        console.log("Usuario ya logueado, redirigiendo a su workspace...");
        return next({ name: "workspace-home", params: { userId: user.id } });
    }

    return next();
}
