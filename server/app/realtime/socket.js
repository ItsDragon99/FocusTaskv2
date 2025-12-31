const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const { AUTH_SECRET } = require('../config/config');
const { findProjectForUser } = require('../helpers/projectAccessHelper');

let io;

const readCookie = (header = '', name) => {
    const pair = header.split(';').map(part => part.trim()).find(part => part.startsWith(`${name}=`));
    return pair && decodeURIComponent(pair.slice(name.length + 1));
};

// ponytail: presence lives in memory, a Redis adapter is needed to run more than one server
const presence = new Map();

const onlineUsers = (projectId) => [...(presence.get(projectId)?.keys() ?? [])];

const changePresence = (projectId, userId, delta) => {
    const users = presence.get(projectId) ?? new Map();
    const count = (users.get(userId) ?? 0) + delta;
    count > 0 ? users.set(userId, count) : users.delete(userId);
    users.size ? presence.set(projectId, users) : presence.delete(projectId);
    io.to(`project:${projectId}`).emit('presence', { projectId, users: onlineUsers(projectId) });
};

const leaveProject = (socket) => {
    const projectId = socket.data.projectId;
    if (!projectId) return;
    socket.leave(`project:${projectId}`);
    socket.data.projectId = null;
    changePresence(projectId, socket.data.userId, -1);
};

const initSocket = (httpServer) => {
    io = new Server(httpServer);

    io.use((socket, next) => {
        try {
            const user = jwt.verify(readCookie(socket.handshake.headers.cookie, 'auth_token'), AUTH_SECRET);
            socket.data.userId = String(user.id);
            next();
        } catch {
            next(new Error('UNAUTHORIZED'));
        }
    });

    io.on('connection', (socket) => {
        socket.join(`user:${socket.data.userId}`);

        socket.on('project:join', async (projectId) => {
            try {
                await findProjectForUser(projectId, socket.data.userId);
            } catch {
                return;
            }
            leaveProject(socket);
            socket.data.projectId = String(projectId);
            socket.join(`project:${projectId}`);
            changePresence(String(projectId), socket.data.userId, 1);
        });

        socket.on('project:leave', () => leaveProject(socket));
        socket.on('disconnect', () => leaveProject(socket));
    });

    return io;
};

const getIO = () => io;

module.exports = { initSocket, getIO };
