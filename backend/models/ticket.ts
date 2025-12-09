// models/Ticket.ts
import mongoose, { Schema, models } from "mongoose";
import { ITicket } from "../types/ticket";

const TicketSchema = new Schema<ITicket>({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    assignedTo: {
        type: Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    status: {
        type: String,
        enum: ["open", "in_progress", "resolved", "closed"],
        default: "open"
    },

    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
    }
}, {
    timestamps: true
});

export default models.Ticket || mongoose.model<ITicket>("Ticket", TicketSchema);
