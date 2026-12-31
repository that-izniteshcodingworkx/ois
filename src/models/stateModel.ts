import mongoose from "mongoose";

const stateSchema=new mongoose.Schema({
    stateName:{type:String, required:true},
    stateCode:{type:String, required:true},
    countryCode:{type:String,required:false,default:"IN"},

}, { versionKey: false ,timestamps: true })

export default mongoose.model("stateModel",stateSchema,"states");