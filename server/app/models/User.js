
const { Schema, model, Types } = require('mongoose');
const jwt = require('jsonwebtoken');
const { AUTH_SECRET } = require('../config/config');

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
        required:false
    },
    user_id:{
        type: Types.ObjectId,
    }
});



UserSchema.methods.generateToken = function(){
    const token = jwt.sign({ id: this._id, email: this.email, name:this.name }, AUTH_SECRET, {
        expiresIn: '7d', 
    });
    return token;
}
const User = model('User', UserSchema);

module.exports = User;