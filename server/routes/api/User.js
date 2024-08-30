const {Router} = require('express');
const User = require('../../models/User')

const router = Router();

router.get('/', async(req,res)=>{
    try {
        const userList = await User.find();
        if(!userList.length) throw new Error('No available users')
        res.status(200).json(userList);
    } catch (error) {
        res.status(500).json({message: error.message});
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