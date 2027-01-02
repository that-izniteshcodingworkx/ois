import mongoose from 'mongoose';
import { GENDER_VALUES } from '../constants/user.js';

const userSchema = new mongoose.Schema({
    firstName:{type:String , required:true} ,
    lastName:{type:String, required:true} ,
    gender:{type:String, enum:GENDER_VALUES,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    stateId:{type: mongoose.Schema.Types.ObjectId, ref: "stateModel" , required:true},
    cityId:{type: mongoose.Schema.Types.ObjectId, ref: "cityModel" , required:true},
    congregation:{type: mongoose.Schema.Types.ObjectId, ref: "congregationModel" , required:true},
    // congregation:{type: String, required:true},
    zipCode:{type:String,required:true},
    token:{type:String ,default:""},
    profilePhoto:{type:String,default:""},
    otp:{type:String,default:""},
    otpExpiry:{type:Date,default:null},
    otpLastSentAt:{type:Date,default:null},
    verifyToken:{type:String,default:""},
    isOtpVerified:{type:Boolean,default:false}
    
},{versionKey: false ,timestamps:true}
)

export default mongoose.model("userModel",userSchema,"users");