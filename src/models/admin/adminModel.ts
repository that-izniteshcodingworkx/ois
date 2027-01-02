import mongoose from "mongoose"

const adminSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    profileImage:{type:String,default:""},
    token:{type:String,default:""},
    resetPasswordToken:{type:String,default:"",},
    resetPasswordTokenExpires:{type:Date,default:null},
},{versionKey:false,timestamps:true})

export default mongoose.model("adminModel",adminSchema,"admin");