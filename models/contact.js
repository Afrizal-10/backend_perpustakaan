import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    pesan: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["baru", "dibaca"],
      default: "baru",
    },
  },
  {
    timestamps: true,
  }
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;
