const mongoose = require('mongoose');
const { connectDBForSeed } = require('../config/db');
const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');
const Comment = require('../models/Comment');
const Invitation = require('../models/Invitation');
const Notification = require('../models/Notification');
const Activity = require('../models/Activity');
const FocusSession = require('../models/FocusSession');
const { USER_MOCKS } = require('./mocks/userMocks.json');
const { PROJECTS_MOCKS } = require('./mocks/projectMocks.json');
const { TASKS_MOCKS } = require('./mocks/taskMocks.json');
const { COMMENTS_MOCKS } = require('./mocks/commentMocks.json');

const DEMO_USER = {
    name: 'Demo User',
    email: 'demo@focustask.dev',
    password: 'Demo12345',
    nickname: 'demouser',
};

// Hand written tasks for the demo account so the board looks like real work, one set per demo project
const DEMO_TASKS = [[
    ['Define the launch checklist', 'pending', 'high', 2, 'Everything that has to be true before we announce: billing, docs, status page.'],
    ['Write the onboarding emails', 'pending', 'medium', 5, 'Three emails over the first week, short and with one link each.'],
    ['Review the pricing page copy', 'pending', 'low', 9, 'Check that Free and Pro read the same as in the app.'],
    ['Fix the signup validation bug', 'pending', 'high', -1, 'Names with accents are rejected on the second step.'],
    ['Prepare the sprint demo', 'in-progress', 'high', 1, 'Ten minutes, live board, no slides.'],
    ['Design the empty states', 'in-progress', 'medium', 4, 'Inbox, calendar and a project without tasks.'],
    ['Migrate images to the CDN', 'in-progress', 'low', 7, 'Move avatars and project covers, keep the old URLs working.'],
    ['Set up error monitoring', 'completed', 'medium', -3, 'Alerts go to the team channel.'],
    ['Interview three beta users', 'completed', 'high', -5, 'Ask how they plan the week before opening the app.'],
    ['Draft the Q4 roadmap', 'completed', 'low', -8, 'One page, three themes, no dates past January.'],
], [
    ['Renew the office lease', 'pending', 'high', 3, 'Compare the offer with the two spaces we visited.'],
    ['Book the team offsite', 'pending', 'medium', 6, 'Two days, under two hours from the city.'],
    ['Update the expense policy', 'pending', 'low', 10, 'Add the new limits for travel and meals.'],
    ['Send the quarterly invoices', 'pending', 'high', -2, 'Three clients are still missing their PO numbers.'],
    ['Plan the hiring calendar', 'in-progress', 'high', 1, 'Interview slots for the two open roles.'],
    ['Collect laptop requests', 'in-progress', 'medium', 4, 'Form closes on Friday.'],
    ['Archive last year contracts', 'in-progress', 'low', 8, 'Scan the paper ones before moving them.'],
    ['Close the November books', 'completed', 'medium', -4, 'Reconciled with the bank statements.'],
    ['Run the payroll test', 'completed', 'high', -6, 'Checked against the new tax tables.'],
    ['Order the new chairs', 'completed', 'low', -9, 'Delivery in three weeks.'],
]];

const DEMO_COMMENTS = [
    'I can take this one after lunch.',
    'Blocked until the API changes are merged.',
    'Pushed a first draft, feedback welcome.',
    'Moved the deadline after talking with the team.',
];

// Small seeded generator so every reseed produces the same history
const mulberry32 = (seed) => () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const daysFromNow = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    date.setHours(17, 0, 0, 0);
    return date;
};

const seed = async () => {
    await mongoose.connection.dropDatabase();
    await Promise.all([User, Project, Task, Comment].map(model => model.syncIndexes()));

    // create() instead of insertMany() so the password hashing hook runs
    const users = await User.create([
        DEMO_USER,
        ...USER_MOCKS.map(user => ({
            _id: user._id.$oid,
            name: user.name,
            email: user.email,
            password: user.password,
            biography: user.biography,
            photo: user.photo,
        })),
    ]);
    console.log(`users: ${users.length}`);

    // The mocks reference user ids from an older dataset, map each one to a seeded user
    const userByOldId = new Map();
    const resolveUser = (oldId) => {
        if (!userByOldId.has(oldId)) userByOldId.set(oldId, users[userByOldId.size % users.length]._id);
        return userByOldId.get(oldId);
    };

    const projects = await Project.insertMany(PROJECTS_MOCKS.map((project, i) => {
        const owner = resolveUser(project.owner);
        const members = [1, 2, 3]
            .map(k => users[(i * 7 + k) % users.length]._id)
            .filter(id => !id.equals(owner));
        if (i % 8 === 0 && !owner.equals(users[0]._id)) members.push(users[0]._id);
        return {
            _id: project._id.$oid,
            name: project.name,
            description: project.description,
            owner,
            members,
        };
    }));
    console.log(`projects: ${projects.length}`);

    const projectById = new Map(projects.map(project => [project.id, project]));
    const tasks = await Task.insertMany(TASKS_MOCKS.map((task, i) => {
        const project = projectById.get(task.project);
        const team = [project.owner, ...project.members];
        return {
            _id: task._id.$oid,
            title: task.title,
            description: task.description,
            due_date: task.due_date,
            status: task.status,
            priority: ['low', 'medium', 'high'][i % 3],
            user: team[i % team.length],
            project: project._id,
        };
    }));
    console.log(`tasks: ${tasks.length}`);

    const demoProjects = projects.filter(project => project.owner.equals(users[0]._id));
    const demoTasks = await Task.insertMany(demoProjects.flatMap((project, p) => {
        const team = [project.owner, ...project.members];
        return DEMO_TASKS[p % DEMO_TASKS.length].map(([title, status, priority, days, description], i) => ({
            title,
            description,
            status,
            priority,
            due_date: daysFromNow(days),
            user: team[i % team.length],
            project: project._id,
        }));
    }));
    await Comment.insertMany(demoTasks.slice(0, 6).flatMap((task, i) => [
        { content: DEMO_COMMENTS[i % DEMO_COMMENTS.length], user: task.user, task: task._id },
        { content: DEMO_COMMENTS[(i + 1) % DEMO_COMMENTS.length], user: users[0]._id, task: task._id },
    ]));
    console.log(`demo tasks: ${demoTasks.length}`);

    const demoId = users[0]._id;
    const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000);
    const mine = demoTasks.filter(task => task.user.equals(demoId) && task.status !== 'completed');
    const invitingProject = projects.find(project =>
        !project.owner.equals(demoId) && !project.members.some(member => member.equals(demoId)));
    await Invitation.create({ project: invitingProject._id, inviter: invitingProject.owner, invitee: demoId });
    await Notification.insertMany([
        { type: 'invitation', actor: invitingProject.owner, project: invitingProject._id, title: invitingProject.name, createdAt: hoursAgo(1) },
        ...mine.slice(0, 4).map((task, i) => ({
            type: i % 2 ? 'comment' : 'assigned',
            actor: demoProjects.find(project => project._id.equals(task.project)).members[0],
            project: task.project, task: task._id, title: task.title,
            read: i > 1, createdAt: hoursAgo(3 + i * 5)
        })),
    ].map(notification => ({ user: demoId, ...notification })));
    // A believable history: members join, tasks get created, moved and commented over two weeks
    await Activity.insertMany(demoProjects.flatMap(project => {
        const tasks = demoTasks.filter(task => task.project.equals(project._id));
        const at = (days, hours = 0) => hoursAgo(days * 24 + hours);
        return [
            ...project.members.map((actor, i) => ({ project: project._id, actor, action: 'member.joined', createdAt: at(15, i) })),
            ...tasks.flatMap((task, i) => [
                { project: project._id, actor: demoId, action: 'task.created', task: task._id, title: task.title, createdAt: at(14 - i) },
                ...(task.status === 'pending' ? [] : [{
                    project: project._id, actor: task.user, action: 'task.moved', task: task._id, title: task.title,
                    from: 'pending', to: task.status, createdAt: at(Math.max(1, 10 - i), 3)
                }]),
                ...(i < 6 ? [{ project: project._id, actor: task.user, action: 'comment.created', task: task._id, title: task.title, createdAt: at(Math.max(1, 8 - i), 5) }] : []),
            ]),
        ];
    }));

    // Older completions so the weekly chart has two months of history
    const random = mulberry32(42);
    await Activity.insertMany(demoProjects.flatMap(project => {
        const tasks = demoTasks.filter(task => task.project.equals(project._id));
        const team = [project.owner, ...project.members];
        return Array.from({ length: 8 }, (_, week) => week + 1).flatMap(week =>
            Array.from({ length: Math.floor(random() * 5) }, (_, i) => {
                const task = tasks[(week + i) % tasks.length];
                return {
                    project: project._id, actor: team[(week + i) % team.length], action: 'task.moved', task: task._id,
                    title: task.title, from: 'in-progress', to: 'completed', createdAt: hoursAgo(week * 7 * 24 + 20 + i * 26),
                };
            }));
    }));

    // dropDatabase removed the time series collection; inserting alone would recreate it as a normal one
    await FocusSession.createCollection();
    const focusDay = (daysAgo, hour) => {
        const date = new Date();
        date.setDate(date.getDate() - daysAgo);
        date.setHours(hour, Math.floor(random() * 60), 0, 0);
        return date;
    };
    const sessions = [];
    for (let daysAgo = 1; daysAgo < 240; daysAgo++) {
        const weekday = focusDay(daysAgo, 9).getDay();
        // Busier lately, quieter on weekends, with some days off
        const chance = (weekday === 0 || weekday === 6 ? 0.15 : 0.7) * (daysAgo < 60 ? 1 : 0.6);
        if (random() > chance) continue;
        const count = 1 + Math.floor(random() * 4);
        for (let n = 0; n < count; n++) {
            const task = demoTasks[Math.floor(random() * demoTasks.length)];
            sessions.push({ startedAt: focusDay(daysAgo, 9 + n * 2), minutes: random() < 0.7 ? 25 : 50, meta: { user: demoId, project: task.project, task: task._id } });
        }
    }
    for (const project of demoProjects) {
        const tasks = demoTasks.filter(task => task.project.equals(project._id));
        project.members.forEach((member, i) => {
            for (let daysAgo = 1; daysAgo < 30; daysAgo += 2 + i) {
                const task = tasks[(daysAgo + i) % tasks.length];
                sessions.push({ startedAt: focusDay(daysAgo, 15), minutes: 25, meta: { user: member, project: project._id, task: task._id } });
            }
        });
    }
    await FocusSession.insertMany(sessions);
    console.log(`focus sessions: ${sessions.length}`);

    // Fires a couple of minutes after seeding so the reminder flow can be seen live
    await Task.updateOne({ _id: mine[0]._id }, { remindAt: new Date(Date.now() + 2 * 60 * 1000) });

    const taskById = new Map(tasks.map(task => [task.id, task]));
    const comments = await Comment.insertMany(COMMENTS_MOCKS.map(comment => {
        const task = taskById.get(comment.task);
        return { content: comment.content, user: task.user, task: task._id };
    }));
    console.log(`comments: ${comments.length}`);
    console.log(`demo login: ${DEMO_USER.email} / ${DEMO_USER.password}`);
};

connectDBForSeed(seed);
