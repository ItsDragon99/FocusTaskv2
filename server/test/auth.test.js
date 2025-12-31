const { test, before, after } = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const { app, request, start, stop, signup, PASSWORD } = require('./helpers');

before(start);
after(stop);

test('logs in and reads the session from the cookie', async () => {
    const user = await signup('Ana');
    const me = await user.get('/api/v1/auth/getUserFromCookies').expect(200);
    assert.equal(me.body.data.user.email, user.email);
});

test('answers the same for an unknown email and a wrong password', async () => {
    const user = await signup();
    const unknown = await request(app).post('/api/v1/auth').send({ email: 'nobody@test.dev', password: PASSWORD }).expect(401);
    const wrong = await request(app).post('/api/v1/auth').send({ email: user.email, password: 'Wrong12345' }).expect(401);
    assert.deepEqual(unknown.body, wrong.body);
});

test('the stored hash does not work as a password', async () => {
    const user = await signup();
    const { password } = await mongoose.connection.collection('users').findOne({ email: user.email });
    assert.match(password, /^scrypt\$/);
    await request(app).post('/api/v1/auth').send({ email: user.email, password }).expect(401);
});

test('rejects query operators in the credentials', async () => {
    await request(app).post('/api/v1/auth').send({ email: { $gt: '' }, password: PASSWORD }).expect(400);
});

test('signup cannot grant a paid plan or billing data', async () => {
    const email = `plan${Date.now()}@test.dev`;
    await request(app).post('/api/v1/auth/register').send({
        name: 'Sneaky', email, password: PASSWORD, plan: 'pro', stripeCustomerId: 'cus_fake',
        subscription: { status: 'active' },
    }).expect(201);
    const saved = await mongoose.connection.collection('users').findOne({ email });
    assert.equal(saved.plan, 'free');
    assert.equal(saved.stripeCustomerId, undefined);
    assert.equal(saved.subscription?.status, undefined);
});

test('the register response never includes the password', async () => {
    const response = await request(app).post('/api/v1/auth/register')
        .send({ name: 'Leak', email: `leak${Date.now()}@test.dev`, password: PASSWORD }).expect(201);
    assert.equal(JSON.stringify(response.body).includes('scrypt$'), false);
});

test('protected routes need a session', async () => {
    await request(app).get('/api/v1/project/user/my-projects').expect(401);
});

test('errors come in Spanish when asked for', async () => {
    const response = await request(app).post('/api/v1/auth').set('Accept-Language', 'es-MX,es;q=0.9')
        .send({ email: 'nobody@test.dev', password: PASSWORD }).expect(401);
    assert.equal(response.body.error.message, 'El correo o la contraseña no son correctos');
    assert.equal(response.headers['content-language'], 'es');
});
