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
    // --- MODIFICATION START ---
    // Instead of a simple number, we store who liked the style
    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    // --- MODIFICATION END ---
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
  {
    timestamps: true,
    // --- NEW: Ensure virtuals are included in JSON output ---
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// --- NEW: Create a virtual 'likes' property ---
// This automatically calculates the number of likes from the length of the likedBy array
styleSchema.virtual("likes").get(function () {
  return this.likedBy.length;
});

export const Style = mongoose.model("Style", styleSchema);
