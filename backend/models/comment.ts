// models/Comment.ts
import mongoose, { Schema, models } from "mongoose";
import { IComment } from "../types/comment";

const CommentSchema = new Schema<IComment>({
    ticketId: {
        type: Schema.Types.ObjectId,
        ref: "Ticket",
        required: true
    },

    author: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    message: {
        type: String,
        required: true
    }
}, {
    timestamps: {
        createdAt: true,
        updatedAt: false
    }
});

export default models.Comment || mongoose.model<IComment>("Comment", CommentSchema);
