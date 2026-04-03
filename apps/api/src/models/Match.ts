import mongoose, { Schema } from "mongoose";

const MatchSchema = new Schema(
  {
    lostReport: { type: Schema.Types.ObjectId, ref: "ItemReport", required: true },
    foundReport: { type: Schema.Types.ObjectId, ref: "ItemReport", required: true },
    score: { type: Number, required: true },
    scoreBreakdown: {
      text: { type: Number, required: true },
      image: { type: Number, required: true },
      location: { type: Number, required: true },
      time: { type: Number, required: true }
    },
    explanation: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "notified", "resolved", "dismissed"],
      default: "new"
    }
  },
  { timestamps: true }
);

export const MatchModel = mongoose.models.Match ?? mongoose.model("Match", MatchSchema);
