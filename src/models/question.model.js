import mongoose from "mongoose";

let questionSchema = new mongoose.Schema({
  session: {
    type: mongoose.Types.ObjectId,
    ref: "session",
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  options: {
    type: [],
    required: true,
  },
  correctAnswerIndex: {
    type: Number,
    required: true,
  },
});

export const questionModel = mongoose.model("question", questionSchema);
