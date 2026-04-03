import mongoose, { Schema } from "mongoose";

const ClaimSchema = new Schema(
  {
    report: { type: Schema.Types.ObjectId, ref: "ItemReport", required: true },
    claimant: { type: Schema.Types.ObjectId, ref: "User", required: true },
    claimantName: { type: String, required: true },
    proofImages: [{ type: String }],
    proofDescription: { type: String, required: true },
    securityAnswers: [{ type: String }],
    status: {
      type: String,
      enum: ["submitted", "under_review", "approved", "rejected"],
      default: "submitted"
    },
    adminNotes: String
  },
  { timestamps: true }
);

export const ClaimModel = mongoose.models.Claim ?? mongoose.model("Claim", ClaimSchema);
