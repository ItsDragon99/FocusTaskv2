const mongoose = require('mongoose');
const request = require('supertest');

// Same server and replica set as development, separate database that is wiped on every run
const testUri = () => {
    const url = new URL(process.env.MONGO_URI);
    url.pathname = '/focustask_test';
    return url.toString();
};

process.env.MONGO_URI = testUri();
const app = require('../app');
const FocusSession = require('../app/models/FocusSession');

const start = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    await mongoose.connection.dropDatabase();
    await FocusSession.createCollection();
    await mongoose.connection.syncIndexes();
};

const stop = () => mongoose.disconnect();

let counter = 0;
const PASSWORD = 'Secret12345';

// Registers and logs in a fresh user. The auth cookie is Secure, which supertest
// would not send over plain http, so it is passed along as a header instead.
const signup = async (name = 'Test User') => {
    const email = `user${Date.now()}${counter++}@test.dev`;
    await request(app).post('/api/v1/auth/register').send({ name, email, password: PASSWORD }).expect(201);
    const login = await request(app).post('/api/v1/auth').send({ email, password: PASSWORD }).expect(200);
    const cookie = login.headers['set-cookie'].map(value => value.split(';')[0]).join('; ');
    const me = await request(app).get('/api/v1/auth/getUserFromCookies').set('Cookie', cookie).expect(200);
    const as = (method) => (url) => request(app)[method](url).set('Cookie', cookie);
    return {
        id: me.body.data.user.id, name, email, cookie,
        get: as('get'), post: as('post'), put: as('put'), patch: as('patch'), delete: as('delete'),
    };
};

const createProject = async (user, name = 'Launch plan') =>
    (await user.post('/api/v1/project').send({ name, description: 'Everything for the launch' }).expect(201)).body.data;

const createTask = async (user, project, fields = {}) =>
    (await user.post('/api/v1/task').send({
        title: 'Write the release notes', description: 'Short and clear', project: project._id,
        due_date: new Date(Date.now() + 86400000).toISOString(), priority: 'medium', status: 'pending', ...fields,
    }).expect(201)).body.data;

module.exports = { app, request, start, stop, signup, createProject, createTask, PASSWORD };
