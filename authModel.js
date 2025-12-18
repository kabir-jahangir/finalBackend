const mongoose = require('mongoose')

const authSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    avatar:{
        type:String,
        default:null
    },
    otp:{
        type:Number,
        default:null
    },
    otpExpireTime:{
        type:Date,
        default:null
    },
    isVerified:{
        type:Boolean,
        required:false
    },
    userRole:{
        type:String,
        required:'user',
        enum:['user', 'admin' , 'staff']
    }
})

module.exports = mongoose.model('auth',authSchema )