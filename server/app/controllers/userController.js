const User = require('../models/User');
const { saveImageHelper } = require('../helpers/imageHelper');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');
const { ErrorResponse } = require('../responses/ErrorResponse')
exports.getAllUsers = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            return User.find();
        },
        res, next, meta = {
            method: 'GET',
            entity: 'user',
        }
    );
};

exports.getUserByUUID = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const id = req.params.id;
            return User.findById(id)
        },
        res, next, meta = {
            method: 'GET/UUID',
            entity: 'user'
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
            entity: 'user'
        }
    );
};
exports.deleteUser = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => {
            const id = req.params.id;
            return deletedUser = await User.findByIdAndDelete(id);
        },
        res, next, meta = {
            method: 'DELETE',
            entity: 'user'
        }
    )
}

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
            entity: 'user'
        }
    )
}
// exports.searchUser = async (req, res) => {
//     const query = req.query;
//     try {
//         const searchUser = await User.find(query);
//         if (!searchUser.length) throw new Error('No available user with this query');
//         res.status(200).json({ user: searchUser });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// }
