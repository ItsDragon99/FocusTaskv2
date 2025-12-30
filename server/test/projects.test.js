const { test, before, after } = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const { start, stop, signup, createProject, createTask } = require('./helpers');

before(start);
after(stop);

const count = (collection, filter) => mongoose.connection.collection(collection).countDocuments(filter);

test('outsiders cannot read a project or anything inside it', async () => {
    const owner = await signup('Owner');
    const outsider = await signup('Outsider');
    const project = await createProject(owner);
    const task = await createTask(owner, project);
    await outsider.get(`/api/v1/project/${project._id}`).expect(403);
    await outsider.get(`/api/v1/task/project/${project._id}`).expect(403);
    await outsider.get(`/api/v1/project/${project._id}/activity`).expect(403);
    await outsider.get(`/api/v1/project/${project._id}/analytics`).expect(403);
    await outsider.put(`/api/v1/task/${task._id}`).send({ title: 'Hijacked' }).expect(403);
});

test('an accepted invitation makes the invitee a member', async () => {
    const owner = await signup('Owner');
    const guest = await signup('Guest');
    const project = await createProject(owner);
    const invitation = (await owner.post('/api/v1/invitation').send({ project: project._id, invitee: guest.id }).expect(201)).body.data;
    await guest.get(`/api/v1/project/${project._id}`).expect(403);
    await owner.post('/api/v1/invitation').send({ project: project._id, invitee: guest.id }).expect(409);
    await guest.post(`/api/v1/invitation/${invitation._id}/accept`).expect(200);
    await guest.get(`/api/v1/project/${project._id}`).expect(200);
    await guest.post(`/api/v1/invitation/${invitation._id}/accept`).expect(404);
    assert.equal(await count('activities', { project: new mongoose.Types.ObjectId(project._id), action: 'member.joined' }), 1);
});

test('only the invitee can accept', async () => {
    const owner = await signup('Owner');
    const guest = await signup('Guest');
    const intruder = await signup('Intruder');
    const project = await createProject(owner);
    const invitation = (await owner.post('/api/v1/invitation').send({ project: project._id, invitee: guest.id }).expect(201)).body.data;
    await intruder.post(`/api/v1/invitation/${invitation._id}/accept`).expect(404);
    await intruder.get(`/api/v1/project/${project._id}`).expect(403);
});

test('the free plan stops at three projects', async () => {
    const user = await signup();
    for (let i = 0; i < 3; i++) await createProject(user, `Project number ${i}`);
    const response = await user.post('/api/v1/project').send({ name: 'One too many', description: 'Should not be created' }).expect(402);
    assert.equal(response.body.error.type, 'PLAN_LIMIT');
});

test('the owner cannot leave their own project', async () => {
    const owner = await signup();
    const project = await createProject(owner);
    await owner.delete(`/api/v1/project/${project._id}/members/${owner.id}`).expect(400);
});

test('deleting a project removes its tasks, comments, activity and focus sessions', async () => {
    const owner = await signup();
    const project = await createProject(owner);
    const task = await createTask(owner, project);
    await owner.post('/api/v1/comment').send({ task: task._id, content: 'Looks good to me' }).expect(201);
    await owner.post('/api/v1/focus').send({ task: task._id, minutes: 25 }).expect(201);
    await owner.delete(`/api/v1/project/${project._id}`).expect(204);
    const id = new mongoose.Types.ObjectId(project._id);
    assert.equal(await count('tasks', { project: id }), 0);
    assert.equal(await count('comments', { task: new mongoose.Types.ObjectId(task._id) }), 0);
    assert.equal(await count('activities', { project: id }), 0);
    assert.equal(await count('focussessions', { 'meta.project': id }), 0);
});

test('deleting an account removes everything inside the projects it owned', async () => {
    const owner = await signup('Leaving');
    const member = await signup('Staying');
    const project = await createProject(owner);
    const invitation = (await owner.post('/api/v1/invitation').send({ project: project._id, invitee: member.id }).expect(201)).body.data;
    await member.post(`/api/v1/invitation/${invitation._id}/accept`).expect(200);
    const task = await createTask(member, project, { user: member.id });
    await member.post('/api/v1/comment').send({ task: task._id, content: 'Mine, not the owner one' }).expect(201);
    await member.post('/api/v1/focus').send({ task: task._id, minutes: 25 }).expect(201);
    await member.post(`/api/v1/task/${task._id}/attachments`).attach('file', Buffer.from('notes'), 'notes.txt').expect(201);

    await owner.delete(`/api/v1/user/${owner.id}`).expect(204);
    const id = new mongoose.Types.ObjectId(project._id);
    assert.equal(await count('projects', { _id: id }), 0);
    assert.equal(await count('tasks', { project: id }), 0);
    assert.equal(await count('comments', { task: new mongoose.Types.ObjectId(task._id) }), 0);
    assert.equal(await count('activities', { project: id }), 0);
    assert.equal(await count('focussessions', { 'meta.project': id }), 0);
    assert.equal(await count('attachments.files', { 'metadata.task': new mongoose.Types.ObjectId(task._id) }), 0);
});
