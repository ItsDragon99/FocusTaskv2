const { Schema } = require('mongoose');

const BaseModelSchema = new Schema({
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
}, { _id: false });

BaseModelSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = BaseModelSchema;
