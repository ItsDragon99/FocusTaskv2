const mongoose = require('mongoose');
const Task = require('../models/Task');
const Notification = require('../models/Notification');
const Activity = require('../models/Activity');

// Reopens the stream if it dies, e.g. when the replica set elects a new primary
const watch = (model, pipeline, options, onChange) => {
    model.watch(pipeline, options)
        .on('change', onChange)
        .on('error', (err) => {
            console.error(`${model.modelName} change stream error:`, err.message);
            setTimeout(() => watch(model, pipeline, options, onChange), 5000);
        });
};

const watchChanges = async (io) => {
    // Pre-images let a delete event still say which project the task belonged to
    await mongoose.connection.db.command({ collMod: 'tasks', changeStreamPreAndPostImages: { enabled: true } })
        .catch(err => console.error('Could not enable task pre-images:', err.message));

    watch(Task, [], { fullDocument: 'updateLookup', fullDocumentBeforeChange: 'whenAvailable' }, (change) => {
        const task = change.fullDocument ?? change.fullDocumentBeforeChange;
        if (!task) return;
        io.to(`project:${task.project}`).emit('task:changed', { op: change.operationType, task });
    });

    watch(Notification, [{ $match: { operationType: 'insert' } }], {}, ({ fullDocument }) => {
        io.to(`user:${fullDocument.user}`).emit('notification', { _id: fullDocument._id });
    });

    watch(Activity, [{ $match: { operationType: 'insert' } }], {}, ({ fullDocument }) => {
        io.to(`project:${fullDocument.project}`).emit('activity', fullDocument);
    });
};

module.exports = { watchChanges };
