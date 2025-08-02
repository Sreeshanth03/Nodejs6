const mongoose = require("mongoose");
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      upperCase: true,
    },
    body: { type: String, required: true },
  },
  { timestamps: true }
);
const TodoModel = mongoose.model("todos", todoSchema);
module.exports = { TodoModel };
