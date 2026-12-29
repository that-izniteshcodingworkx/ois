import mongoose from "mongoose";

const stateSchema=new mongoose.Schema({
    name:{type:String, required:true},
    stateCode:{type:String, required:true},
    countryCode:{type:String,required:false,default:"IN"},

}, { timestamps: true })

export default mongoose.model("stateModel",stateSchema);