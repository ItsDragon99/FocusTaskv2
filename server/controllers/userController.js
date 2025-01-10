const User = require('../models/User');
const {AUTH_SECRET} = require('../config/config'); 
const jwt = require('jsonwebtoken');


exports.getAllUsers = async (req, res) => {
    try {
        const userList = await User.find();
        if (!userList.length) throw new Error('No available users');
        res.status(200).json(userList);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.login =  async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;
        if (!email || !password) throw new Error('No email or password');
        const user = await User.findOne({ email });
        if (!user) throw new Error('User not found');
        const validationPassword = user.password === password;
        if (!validationPassword) throw new Error('Password not valid');
        const token = jwt.sign({ id: user._id, email: user.email }, AUTH_SECRET, {
            expiresIn: '72h', 
        });
        res.cookie('auth_token', token, {
            httpOnly: true,
            secure: true,  
            sameSite: 'strict',
            maxAge: 60 * 60 * 72000, 
        });
        res.status(200).json({ message: 'Authenticated successfully', token });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.logout = async (req, res) => {
    try {
        res.clearCookie('auth_token');
        res.send('cookie foo cleared');       
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

exports.register = async (req, res) => {
    var newUser = new User(req.body);
    try {
        newUser = await newUser.save();
        if (!newUser) throw new Error('Error, user not saved');
        res.status(200).json({"The user was register: ":newUser});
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