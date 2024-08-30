const { Schema, model, Types } = require('mongoose');

const UserSchema = new Schema({
    name:{
        type:String,
        required: true
    },
    email:{
        type:String,
        required: true,
        unique:true
    },
    password:{
        type:String,
        equired:true
    },
    user_id:{
        type: Types.ObjectId,
        required: true
    }
});
const User = model('User', UserSchema);

module.exports = User;