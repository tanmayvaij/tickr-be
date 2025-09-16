import { model, Schema } from "mongoose";

export const Todo = model(
  "todo",
  new Schema({
    task: {
      required: true,
      type: String,
      trim: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
  })
);
