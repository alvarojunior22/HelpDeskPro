// models/User.ts
import mongoose, { Schema, models } from "mongoose";
import { IUser } from "../types/user";

const UserSchema = new Schema<IUser>({
    name: {
        type: String,
        required: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
    },

    role: {
        type: String,
        enum: ["client", "admin"],
        required: true
    }
}, {
    timestamps: true
});

// Evita recompilar el modelo en Next.js
export default models.User || mongoose.model<IUser>("User", UserSchema);
