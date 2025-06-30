const User = require('../models/User');
const { saveImage } = require('../helpers/imageHelper');
const { extractPassword } = require('../helpers/passwordHelper');
const { tryCatchHttpUtil } = require('../utils/tryCatchUtils');

// exports.getAllUsers = async (req, res) => {
//     try {
//         const userList = await User.find();
//         if (!userList.length) throw new Error('No available users');
//         res.status(200).json(userList);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };
exports.getAllUsers = async (req, res, next) => {
    return tryCatchHttpUtil(() => User.find(), res, next, meta = "Users");
};
exports.getUserByUUID = async (req, res) => {
    const id = req.params.id;
    try {

        const userFound = await User.findById(id);
        if (!userFound) throw new Error('No available user with this UUID');
        res.status(200).json({ "User found:": userFound });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateUser = async (req, res) => {
    const id = req.params.id;
    try {
        const photo = req.body.photo ? req.body.photo : null;
        let path = null;
        if (photo !== null && photo.includes('data:image')) {
            path = await saveImage(req, photo, id);
            req.body.photo = path;
        } else {
            req.body.photo = photo;
        }
        const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedUser) throw new Error('No available user with this UUID');
        res.status(200).json({ user: updatedUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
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
