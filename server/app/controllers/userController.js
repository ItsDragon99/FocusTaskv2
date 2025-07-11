const User = require('../models/User');
const { saveImageHelper, deleteImageHelper } = require('../helpers/imageHelper');
const { tryCatchHttpUtil, tryCatchRawUtil } = require('../utils/tryCatchUtils');
const { ErrorResponse } = require('../responses/ErrorResponse');


const path = require('path');

exports.getAllUsers = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return User.find();
        },
        res, next, meta = {
            method: 'GET',
            entity: 'User',
        }
    );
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
            const id = req.params.id;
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
            const id = req.params.id;
            const basePath = path.resolve(__dirname, '../../public/imgs');
            const filePath = path.join(basePath, `user-${id}.jpg`);
            console.log('[deleteUser] Intentando borrar imagen:', filePath);
            const [error, _] = await tryCatchRawUtil(
                async () => {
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
            const query = req.body.query
            if (!query)
                throw new ErrorResponse("Query parameter is required", 400, "BAD_REQUEST")
            const regex = new RegExp(query, 'i');
            return User.find({
                $or: [
                    { name: regex },
                    { nickname: regex },
                    { email: regex }
                ]
            });
        },
        res, next, meta = {
            method: 'GET/QUERY',
            entity: 'User'
        }
    )
}