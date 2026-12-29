import mongoose from "mongoose";

const citySchema=new mongoose.Schema({
    cityName:{type:String, required:true},
    stateId:{type:mongoose.Schema.Types.ObjectId, ref:"stateModel", required:true},
}, { timestamps: true })

export default mongoose.model("cityModel",citySchema);