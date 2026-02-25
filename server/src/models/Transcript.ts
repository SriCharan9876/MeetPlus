import mongoose, { Schema } from "mongoose";

const transcriptSchema = new Schema(
    {
        meetingId: {
            type: Schema.Types.ObjectId,
            ref: "Meeting",
        },
        speaker: {
            type: Schema.Types.ObjectId,
            ref: "User",
        },
        text: {
            type: String,
        },
    },
    { timestamps: true }
);

transcriptSchema.index({ text: "text" });
export default mongoose.model("Transcript", transcriptSchema);