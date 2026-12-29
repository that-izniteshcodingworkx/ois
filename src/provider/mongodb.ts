import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not defined");
    }

    await mongoose.connect(
        `${process.env.MONGO_URI}/osi`
    );

    console.log("MongoDB connected successfully");
};

export default connectDB;