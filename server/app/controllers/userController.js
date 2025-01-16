const User = require('../models/User');



exports.getAllUsers = async (req, res) => {
    try {
        const userList = await User.find();
        if (!userList.length) throw new Error('No available users');
        res.status(200).json(userList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getUserByUUID = async (req, res) => {
    const id = req.params.id;
    try {
        const userFound = await User.findById(id);
        if(!userFound) throw new Error('No available user with this UUID');
        res.status(200).json({"User found:":userFound});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

exports.updateUser = async (req, res) => {
    const id = req.params.id;
    try {
        const updatedUser = await User.findByIdAndUpdate(id, req.body, {new : true});
        if(!updatedUser) throw new Error('No available user with this UUID');
        res.status(200).json({"User updated:":updatedUser});
    } catch (error) {
        res,status(500).json({message: error.message});
    }
};

exports.deleteUser = async (req, res) => {
    const id = req.params.id;
    try {
        const removeUser = await User.findByIdAndDelete(id);
        if(!removeUser) throw new Error('Eroor, User not deleted');
        res.status(200).send({ message: "User removed successfully", user: removeUser });
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}