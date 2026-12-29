import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    firstName:{type:String , required:true} ,
    lastName:{type:String, required:true} ,
    gender:{type:String, enum:["male","female","transgender"],required:true},
    email:{type:String,required:true},
    congregations:{type: mongoose.Schema.Types.ObjectId, ref: "CongrModel" , required:true},
    token:{type:String ,required:false},
    profilePhoto:{type:String,required:false}
    
},{versionKey: false ,timestamps:true}
)