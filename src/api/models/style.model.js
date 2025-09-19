import mongoose from "mongoose";

const styleSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: true,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    likes: {
      type: Number,
      default: 0,
    },
    remixes: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    prompt: {
      // The prompt used to generate the style
      type: String,
    },
  },
  { timestamps: true }
);

export const Style = mongoose.model("Style", styleSchema);
