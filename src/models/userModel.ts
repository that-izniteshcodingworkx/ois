import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    firstName:{type:String , required:true} ,
    lastName:{type:String, required:true} ,
    gender:{type:String, enum:["male","female","transgender"],required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    stateId:{type: mongoose.Schema.Types.ObjectId, ref: "stateModel" , required:true},
    cityId:{type: mongoose.Schema.Types.ObjectId, ref: "cityModel" , required:true},
    // congregation:{type: mongoose.Schema.Types.ObjectId, ref: "congrModel" , required:true},
    congregation:{type: String, required:true},
    zipCode:{type:Number,required:true},
    token:{type:String ,default:""},
    profilePhoto:{type:String,default:""}
    
},{versionKey: false ,timestamps:true}
)

export default mongoose.model("userModel",userSchema);