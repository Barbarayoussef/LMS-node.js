import mongoose from "mongoose";

let transactionSchema = new mongoose.Schema({
  student: {
    type: mongoose.Types.ObjectId,
    ref: "user",
    required: true,
  },
  teacher: {
    type: mongoose.Types.ObjectId,
    ref: "user",
    required: true,
  },
  course: {
    type: mongoose.Types.ObjectId,
    ref: "course",
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  createdAt: {
    type: Date,
    required: true,
    default: Date.now(),
  },
  cardNumber: {
    type: String,
    required: true,
  },
  status: {
    enum: ["pending", "success", "failed"],
    type: String,
    required: true,
  },
});

export const transactionModel = mongoose.model(
  "transaction",
  transactionSchema,
);
