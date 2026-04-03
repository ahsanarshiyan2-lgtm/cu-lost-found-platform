import mongoose, { Schema } from "mongoose";

const NotificationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: {
      type: String,
      enum: ["match_found", "claim_update", "chat_message", "admin_update", "system"],
      required: true
    },
    title: { type: String, required: true },
    body: { type: String, required: true },
    read: { type: Boolean, default: false },
    report: { type: Schema.Types.ObjectId, ref: "ItemReport" }
  },
  { timestamps: true }
);

export const NotificationModel =
  mongoose.models.Notification ?? mongoose.model("Notification", NotificationSchema);
