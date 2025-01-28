const User = require('../models/User');
const fs = require('fs');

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
        if (!userFound) throw new Error('No available user with this UUID');
        res.status(200).json({ "User found:": userFound });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const saveImage = async (base64String) => {
    let base64Data = base64String.replace(/^data:image\/\w+;base64,/, '');
    let buffer = Buffer.from(base64Data, 'base64');
    let path = './public/imgs/' + Date.now() + '.jpg';

    return new Promise((resolve, reject) => {
        fs.writeFile(path, buffer, (err) => {
            if (err) {
                console.error(err);
                reject('Error al guardar la imagen.');
            } else {
                resolve(path);
            }
        });
    });
};

exports.updateUser = async (req, res) => {
    const id = req.params.id;
    try {
        const photo = req.body.photo ? req.body.photo : null;
        var path = null;
        if (photo) {
            const temporalPath = await saveImage(photo);
            path = `${req.protocol}://${req.get('host')}/public${temporalPath.replace('./public', '')}`;

        }
        req.body.photo = path;
        const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedUser) throw new Error('No available user with this UUID');
        res.status(200).json({ "user": updatedUser });
    } catch (error) {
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