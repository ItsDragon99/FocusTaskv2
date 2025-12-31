const { Schema, model } = require('mongoose');
const { validationModelHelper } = require('../helpers/validationsSchemasHelper');

const INVITATION_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;

const InvitationSchema = new Schema({
    project: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: [true, "The invitation must belong to a project."]
    },
    inviter: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, "The invitation must have an inviter."]
    },
    invitee: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, "The invitation must have an invitee."],
        validate: {
            validator: function (value) {
                return validationModelHelper(require('./User'), value);
            },
            message: "The invited user does not exist."
        }
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'declined'],
        default: 'pending'
    },
    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + INVITATION_LIFETIME_MS),
        // TTL index: MongoDB removes the document once this date passes
        expires: 0
    }
}, { timestamps: true });

InvitationSchema.index(
    { project: 1, invitee: 1 },
    { unique: true, partialFilterExpression: { status: 'pending' } }
);

const Invitation = model('Invitation', InvitationSchema);
module.exports = Invitation;
