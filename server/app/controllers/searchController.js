const Project = require('../models/Project');
const Task = require('../models/Task');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');
const { escapeRegex } = require('../utils/regexUtils');

const byScore = { score: { $meta: 'textScore' } };

// Text index first; while the user is still typing a word, a word-start regex catches the prefix
const find = async (model, scope, q, fields, limit) => {
    const ranked = await model.find({ ...scope, $text: { $search: q } }, byScore).sort(byScore).limit(limit).lean();
    if (ranked.length) return ranked;
    const prefix = new RegExp(`(^|\\s)${escapeRegex(q)}`, 'i');
    return model.find({ ...scope, $or: fields.map(field => ({ [field]: prefix })) }).limit(limit).lean();
};

exports.search = (req, res, next) => tryCatchHttpUtil(
    async () => {
        const q = String(req.query.q ?? '').trim().slice(0, 100);
        if (q.length < 2) return { tasks: [], projects: [] };
        const projectIds = await Project.find({ $or: [{ owner: req.user.id }, { members: req.user.id }] }).distinct('_id');
        const [tasks, projects] = await Promise.all([
            find(Task, { project: { $in: projectIds } }, q, ['title', 'description'], 8),
            find(Project, { _id: { $in: projectIds } }, q, ['name', 'description'], 5),
        ]);
        const names = new Map((await Project.find({ _id: { $in: tasks.map(t => t.project) } }, 'name').lean())
            .map(p => [String(p._id), p.name]));
        return {
            tasks: tasks.map(({ _id, title, status, priority, due_date, project }) =>
                ({ _id, title, status, priority, due_date, project: { _id: project, name: names.get(String(project)) } })),
            projects: projects.map(({ _id, name, description }) => ({ _id, name, description })),
        };
    },
    res, next, { method: 'GET', entity: 'Search' }
);
