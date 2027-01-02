import mongoose from "mongoose"

const congregationSchema=new mongoose.Schema({
          name:{type:String,required:true},
          zipCode:{type:String,required:true}
},{versionKey:false,timestamps:true})

export default mongoose.model("congregationModel",congregationSchema,"congregations");