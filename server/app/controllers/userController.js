const User = require('../models/User');
const { saveImageHelper, deleteImageHelper } = require('../helpers/imageHelper');
const { tryCatchHttpUtil, tryCatchRawUtil } = require('../utils/tryCatchUtils');
const { ErrorResponse } = require('../responses/ErrorResponse');
const { escapeRegex } = require('../utils/regexUtils');

const assertSelf = (req) => {
    if (req.params.id !== req.user.id)
        throw new ErrorResponse('You can only modify your own account', 403, 'FORBIDDEN');
};




exports.getUserByUUID = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const { id } = req.params;
            return User.findById(id)
        },
        res, next, meta = {
            method: 'GET/UUID',
            entity: 'User'
        }
    )
}

exports.updateUser = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            assertSelf(req);
            const id = req.params.id;
            ['password', 'plan', 'stripeCustomerId', 'subscription'].forEach(field => delete req.body[field]);
            const photo = req.body.photo ?? null;
            let imagePath = null;
            if (photo && photo.includes('data:image')) {
                imagePath = await saveImageHelper(req, photo, id);
                req.body.photo = imagePath;
            } else {
                req.body.photo = photo;
            }
            return await User.findByIdAndUpdate(id, req.body, {
                new: true,
                runValidators: true
            });
        },
        res, next, meta = {
            method: 'PUT',
            entity: 'User'
        }
    );
};

exports.deleteUser = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            assertSelf(req);
            const id = req.params.id;
            const [error, _] = await tryCatchRawUtil(
                async () => {
                    const filePath = `./public/imgs/user-${id}.jpg`;
                    await deleteImageHelper(filePath);
                }
            );
            if (error) throw error;
            const deletedUser = await User.findByIdAndDelete(id);
            return deletedUser;
        },
        res, next, {
        method: 'DELETE',
        entity: 'User'
    }
    );
};

exports.searchUser = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const query = req.query.q;
            if (!query)
                throw new ErrorResponse("Query parameter is required", 400, "BAD_REQUEST")
            const escaped = escapeRegex(query);
            const regex = new RegExp(escaped, 'i');
            return User.find({
                $or: [
                    { name: regex },
                    { nickname: regex },
                    { email: regex }
                ]
            }).limit(10);
        },
        res, next, meta = {
            method: 'GET/QUERY',
            entity: 'User'
        }
    )
}