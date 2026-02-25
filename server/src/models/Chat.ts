import mongoose, { Schema } from "mongoose";

const chatSchema = new Schema(
    {
        meetingId: {
            type: Schema.Types.ObjectId,
            ref: "Meeting",
        },
        sender: { 
            type: Schema.Types.ObjectId, 
            ref: "User" 
        },
        message: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Chat", chatSchema);