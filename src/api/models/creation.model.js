import mongoose from "mongoose";

const creationSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    styleUsed: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Style",
      required: true,
    },
    status: {
      type: String,
      enum: ["processing", "done", "failed"],
      default: "processing",
    },
    resultImageUrl: {
      type: String,
      default: null,
    },
    sourceStyleUrl: {
      // Denormalized for quick access
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const Creation = mongoose.model("Creation", creationSchema);
