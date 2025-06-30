const User = require('../models/User');
const { saveImage } = require('../helpers/imageHelper');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');

exports.getAllUsers = async (req, res, next) => {
    return tryCatchHttpUtil(
        async () => User.find(),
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
            User.findById(id)
        },
        res, next, meta = {
            method: 'GET',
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
                imagePath = await saveImage(req, photo, id);
                req.body.photo = imagePath;
            } else {
                req.body.photo = photo;
            }
            const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
            return updatedUser;
        },
        res, next, meta = {
            method: 'PUT',
            entity: 'user'
        }
    );
};
exports.deleteUser = async (req, res) => {
    const id = req.params.id;
    try {
        const removeUser = await User.findByIdAndDelete(id);
        if (!removeUser) throw new Error('Eroor, User not deleted');
        res.status(200).send({ message: "User removed successfully", user: removeUser });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

exports.searchUser = async (req, res) => {
    const query = req.query;
    try {
        const searchUser = await User.find(query);
        if (!searchUser.length) throw new Error('No available user with this query');
        res.status(200).json({ user: searchUser });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
