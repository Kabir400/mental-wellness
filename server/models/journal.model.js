const mongoose = require("mongoose");

const journalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    ambience: {
      type: String,
      enum: ["forest", "mountain", "crowd", "rain", "fireplace", "ocean"],
    },
    text: {
      type: String,
    },
    mentalState: {
      type: {
        emotion: { type: String },
        keywords: { type: [String], default: [] },
        summary: { type: String },
      },
      default: {},
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("journal", journalSchema);
