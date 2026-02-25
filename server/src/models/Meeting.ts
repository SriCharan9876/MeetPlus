import mongoose, { Schema } from "mongoose";

const meetingSchema = new Schema(
    {
        host:{
            type: String,
            required: true,
        },
        title:{
            type: String,
            required: true,
        },
        meetingCode:{
            type: String,
            required: true,
            unique: true,
        },
        scheduledTime: Date,
        participants:[{
            type: Schema.Types.ObjectId,
            ref: "User",
        }],
    },
    { timestamps: true }
);

export default mongoose.model("Meeting", meetingSchema);