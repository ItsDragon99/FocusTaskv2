const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { start, stop, signup, createProject, createTask } = require('./helpers');

before(start);
after(stop);

test('the assignee has to be on the team', async () => {
    const owner = await signup();
    const stranger = await signup();
    const project = await createProject(owner);
    await owner.post('/api/v1/task').send({ title: 'Assign a stranger', project: project._id, user: stranger.id, status: 'pending', priority: 'low' }).expect(400);
});

test('moving a task records where it came from and where it went', async () => {
    const owner = await signup();
    const project = await createProject(owner);
    const task = await createTask(owner, project);
    await owner.put(`/api/v1/task/${task._id}`).send({ status: 'completed' }).expect(204);
    const activity = (await owner.get(`/api/v1/project/${project._id}/activity`).expect(200)).body.data;
    const moved = activity.find(entry => entry.action === 'task.moved');
    assert.equal(moved.from, 'pending');
    assert.equal(moved.to, 'completed');
});

test('a task cannot be moved to another project through an update', async () => {
    const owner = await signup();
    const first = await createProject(owner, 'First project');
    const second = await createProject(owner, 'Second project');
    const task = await createTask(owner, first);
    await owner.put(`/api/v1/task/${task._id}`).send({ project: second._id, title: 'Renamed task' }).expect(204);
    const saved = (await owner.get(`/api/v1/task/${task._id}`).expect(200)).body.data;
    assert.equal(String(saved.project._id ?? saved.project), first._id);
});

test('search ranks by text, matches prefixes and stays inside the user projects', async () => {
    const owner = await signup();
    const outsider = await signup();
    const project = await createProject(owner, 'Onboarding revamp');
    await createTask(owner, project, { title: 'Redesign the onboarding emails' });
    await createTask(owner, project, { title: 'Fix billing rounding' });
    const theirs = await createProject(outsider, 'Private stuff');
    await createTask(outsider, theirs, { title: 'Onboarding secrets' });

    const full = (await owner.get('/api/v1/search?q=onboarding').expect(200)).body.data;
    assert.deepEqual(full.tasks.map(task => task.title), ['Redesign the onboarding emails']);
    assert.deepEqual(full.projects.map(project => project.name), ['Onboarding revamp']);

    const prefix = (await owner.get('/api/v1/search?q=onboa').expect(200)).body.data;
    assert.equal(prefix.tasks.length, 1);

    const special = await owner.get('/api/v1/search?q=' + encodeURIComponent('(.*')).expect(200);
    assert.equal(special.body.data.tasks.length, 0);
});

test('focus sessions add up on the heatmap in the requested time zone', async () => {
    const owner = await signup();
    const project = await createProject(owner);
    const task = await createTask(owner, project);
    await owner.post('/api/v1/focus').send({ task: task._id, minutes: 25 }).expect(201);
    await owner.post('/api/v1/focus').send({ task: task._id, minutes: 50 }).expect(201);
    await owner.post('/api/v1/focus').send({ task: task._id, minutes: 0 }).expect(400);
    const heatmap = (await owner.get('/api/v1/focus/heatmap?tz=America/Mexico_City').expect(200)).body.data;
    assert.equal(heatmap.timezone, 'America/Mexico_City');
    assert.equal(heatmap.days.reduce((sum, day) => sum + day.minutes, 0), 75);
    const fallback = (await owner.get('/api/v1/focus/heatmap?tz=Not/AZone').expect(200)).body.data;
    assert.equal(fallback.timezone, 'UTC');
});

test('focus cannot be logged on a task of someone else', async () => {
    const owner = await signup();
    const outsider = await signup();
    const project = await createProject(owner);
    const task = await createTask(owner, project);
    await outsider.post('/api/v1/focus').send({ task: task._id, minutes: 25 }).expect(403);
});

test('analytics count open, overdue and done work per person', async () => {
    const owner = await signup('Owner');
    const project = await createProject(owner);
    await createTask(owner, project, { title: 'Late one', due_date: new Date(Date.now() - 86400000).toISOString() });
    await createTask(owner, project, { title: 'On time' });
    const done = await createTask(owner, project, { title: 'Done already' });
    await owner.put(`/api/v1/task/${done._id}`).send({ status: 'completed' }).expect(204);
    await owner.post('/api/v1/focus').send({ task: done._id, minutes: 30 }).expect(201);

    const data = (await owner.get(`/api/v1/project/${project._id}/analytics?tz=UTC`).expect(200)).body.data;
    assert.deepEqual(data.byStatus, { pending: 2, completed: 1 });
    assert.deepEqual(data.team.map(({ user, open, overdue, done }) => [user.name, open, overdue, done]), [['Owner', 2, 1, 1]]);
    assert.equal(data.completedPerWeek.reduce((sum, week) => sum + week.count, 0), 1);
    assert.equal(data.focus[0].minutes, 30);
});
