const mongoose = require('mongoose');
const { connectDBForSeed } = require('../config/db');
const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');
const Comment = require('../models/Comment');
const Invitation = require('../models/Invitation');
const Notification = require('../models/Notification');
const Activity = require('../models/Activity');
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

// Hand written tasks for the demo account so the board looks like real work
const DEMO_TASKS = [
    ['Define the launch checklist', 'pending', 'high', 2],
    ['Write the onboarding emails', 'pending', 'medium', 5],
    ['Review the pricing page copy', 'pending', 'low', 9],
    ['Fix the signup validation bug', 'pending', 'high', -1],
    ['Prepare the sprint demo', 'in-progress', 'high', 1],
    ['Design the empty states', 'in-progress', 'medium', 4],
    ['Migrate images to the CDN', 'in-progress', 'low', 7],
    ['Set up error monitoring', 'completed', 'medium', -3],
    ['Interview three beta users', 'completed', 'high', -5],
    ['Draft the Q4 roadmap', 'completed', 'low', -8],
];

const DEMO_COMMENTS = [
    'I can take this one after lunch.',
    'Blocked until the API changes are merged.',
    'Pushed a first draft, feedback welcome.',
    'Moved the deadline after talking with the team.',
];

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
    const demoTasks = await Task.insertMany(demoProjects.flatMap(project => {
        const team = [project.owner, ...project.members];
        return DEMO_TASKS.map(([title, status, priority, days], i) => ({
            title,
            description: `${title} for ${project.name}.`,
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
