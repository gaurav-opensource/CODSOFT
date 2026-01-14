import mongoose from "mongoose";

// Function to connect to MongoDB
const connectDB = async () => {
    try {
        // Connect to MongoDB using the connection string from environment variables
        await mongoose.connect(process.env.MONGO_URL);
        console.log(`MongoDB successfully connected ${process.env.MONGO_URL}`);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

export default connectDB;
