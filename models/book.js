import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: String,
    author: String,
    description: String,
    stock: Number,
    coverUrl: String,

    averageRating: {
      type: Number,
      default: 0,
    },
    totalRating: {
      type: Number,
      default: 0,
    },
  },
  {timestamps: true}
);

export default mongoose.model("book", bookSchema);
