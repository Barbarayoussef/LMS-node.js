import mongoose from "mongoose";

let userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
      enum: ["teacher", "student", "admin"],
      default: "student",
    },
    cardNumber: {
      type: String,
      optional: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    profileImage: {
      type: String,
      optional: true,
    },
  },
  {
    timestamps: true,
  },
);

export const userModel = mongoose.model("user", userSchema);
