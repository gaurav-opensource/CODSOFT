import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    description: String,

    deadline: {
        type: Date,
        default: null
    },

    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User" 
    },

        members: [{
            type: String
        }],


    // store all tasks ids here
    tasks: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Task"
        }
    ],

    // progress: 0% → all incomplete, 100% → all completed
    progress: {
        type: Number,
        default: 0
    },

    status: { 
        type: String, 
        enum: ["active", "completed", "archived"], 
        default: "active" 
    }
}, { timestamps: true });

export default mongoose.model("Project", projectSchema);
