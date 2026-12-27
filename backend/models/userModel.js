import { Schema, model } from "mongoose";

const userSchema = new Schema({
    username: {
        type: String,
        trim: true,
        required: true,
    },

    email: {
        type: String,
        unique: true,
        lowercase: true,
        trim: true,
        required: true,
    },

    password: {
        type: String,
        required: true,
        select: false //Exclude field by default during query
    },

    // Email verification
    isAccountVerified: {
        type: Boolean,
        default: false,
    },

    emailVerificationToken: {
        type: String,
        default: null,
    },

    emailVerificationTokenExpiry: {
        type: Date,
        default: null,
    },

    // Password reset
    resetPasswordOtp: {
        type: String,
        default: null,
    },

    resetPasswordOtpExpiry: {
        type: Date,
        default: null,
    },
}, {
    timestamps: true,
    versionKey: false
})

const User = model("User", userSchema);

export default User;