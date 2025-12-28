import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "book",
      required: true,
    },
    star: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    comment: {
      type: String,
    },
  },
  {timestamps: true}
);

// 1 user hanya boleh 1 rating per buku
ratingSchema.index({user: 1, book: 1}, {unique: true});

export default mongoose.model("rating", ratingSchema);
