const mongoose = require('mongoose');
const Task = require('../models/Task');
const Notification = require('../models/Notification');
const Activity = require('../models/Activity');

// Reopens the stream when it dies or gets invalidated, e.g. a new primary or a dropped database
const watch = async (model, pipeline, options, onChange, beforeStart) => {
    let restarting = false;
    const restart = () => {
        if (restarting) return;
        restarting = true;
        setTimeout(() => watch(model, pipeline, options, onChange, beforeStart), 5000);
    };
    if (beforeStart) await beforeStart();
    model.watch(pipeline, options)
        .on('change', onChange)
        .on('error', (err) => {
            console.error(`${model.modelName} change stream error:`, err.message);
            restart();
        })
        .on('close', restart);
};

// Pre-images let a delete event still say which project the task belonged to
const enableTaskPreImages = () => {
    const db = mongoose.connection.db;
    const preImages = { changeStreamPreAndPostImages: { enabled: true } };
    return db.command({ collMod: 'tasks', ...preImages })
        .catch(() => db.createCollection('tasks', preImages))
        .catch(err => console.error('Could not enable task pre-images:', err.message));
};

const watchChanges = (io) => {
    watch(Task, [], { fullDocument: 'updateLookup', fullDocumentBeforeChange: 'whenAvailable' }, (change) => {
        const task = change.fullDocument ?? change.fullDocumentBeforeChange;
        if (!task) return;
        io.to(`project:${task.project}`).emit('task:changed', { op: change.operationType, task });
    }, enableTaskPreImages);

    watch(Notification, [{ $match: { operationType: 'insert' } }], {}, ({ fullDocument }) => {
        io.to(`user:${fullDocument.user}`).emit('notification', { _id: fullDocument._id });
    });

    watch(Activity, [{ $match: { operationType: 'insert' } }], {}, ({ fullDocument }) => {
        io.to(`project:${fullDocument.project}`).emit('activity', fullDocument);
    });
};

module.exports = { watchChanges };
