require('dotenv').config();
const {Router} = require('express');
const User = require('../../models/User')

const router = Router();

const SECRET_KEY = process.env.AUTH_SECRET ;

const jwt = require('jsonwebtoken');

router.get('/', async(req,res)=>{
    try {
        const userList = await User.find();
        if(!userList.length) throw new Error('No available users')
        res.status(200).json(userList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});


router.post('/auth', async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;
        if (!email || !password) throw new Error('No email or password');
        const user = await User.findOne({ email });
        if (!user) throw new Error('User not found');
        const validationPassword = user.password === password;
        if (!validationPassword) throw new Error('Password not valid');

       
        const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, {
            expiresIn: '72h', 
        });
        // res.cookie('auth_token', token, {
        //     httpOnly: true,
        //     secure: true,  
        //     sameSite: 'strict',
        //     maxAge: 60 * 60 * 72000, 
        // });
        res.status(200).json({ message: 'Authenticated successfully', token });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async(req,res) =>{
    const {id} = req.params
    try {
        const userList = await User.findById(id);
        if(!userList) throw new Error('No available user with this id')
        res.status(200).json(userList);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});


router.post('/', async (req, res) => {
    const newUser = new User(req.body);
    try {
        const user = await newUser.save();
        if (!user) throw new Error('Error, user not saved');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedUser) throw new Error('Error, User not updated');
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


router.delete(':id', async(req, res) =>{
    const {id} = req.params;
    try {
        const removeUser = await User.findByIdAndDelete(id);
        if(!removeUser) throw new Error('Eroor, User not deleted');
        res.status(200).send(removeUser);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});


module.exports = router;