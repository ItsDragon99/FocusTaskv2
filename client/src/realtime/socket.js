import { io } from "socket.io-client";

// Same origin: Vite proxies /socket.io to the backend, so the session cookie is sent
export const socket = io({ autoConnect: false });
