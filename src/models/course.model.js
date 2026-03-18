import mongoose from "mongoose";

let courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  teacher: {
    type: mongoose.Types.ObjectId,
    ref: "User",
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  thumbnail: {
    type: String,
  },
  category: {
    type: String,
    required: true,
  },
  isFree: {
    type: Boolean,
    default: false,
  },
});

export const courseModel = mongoose.model("course", courseSchema);
