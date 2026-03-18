import mongoose from "mongoose";

let enrollmentSchema = new mongoose.Schema({
  student: {
    type: mongoose.Types.ObjectId,
    ref: "user",
    required: true,
  },
  course: {
    type: mongoose.Types.ObjectId,
    ref: "course",
    required: true,
  },
  enrolledAt: {
    type: Date,
    required: true,
    default: Date.now(),
  },
  completeSessions: {
    type: [mongoose.Types.ObjectId],
    ref: "session",
    default: [],
  },
});

export const enrollmentModel = mongoose.model("enrollment", enrollmentSchema);
