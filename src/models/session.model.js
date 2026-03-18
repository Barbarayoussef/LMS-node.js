import mongoose from "mongoose";

let sessionSchema = new mongoose.Schema({
  course: {
    type: mongoose.Types.ObjectId,
    ref: "course",
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  contentType: {
    type: String,
    required: true,
  },
  filePath: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },
});

export const sessionModel = mongoose.model("session", sessionSchema);
