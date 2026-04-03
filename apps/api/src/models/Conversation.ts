import mongoose, { Schema } from "mongoose";

const MessageSchema = new Schema(
  {
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    senderName: { type: String, required: true },
    body: { type: String, required: true },
    masked: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const ConversationSchema = new Schema(
  {
    report: { type: Schema.Types.ObjectId, ref: "ItemReport", required: true },
    participants: [{ type: Schema.Types.ObjectId, ref: "User", required: true }],
    escalatedToAdmin: { type: Boolean, default: false },
    messages: [MessageSchema]
  },
  { timestamps: true }
);

export const ConversationModel =
  mongoose.models.Conversation ?? mongoose.model("Conversation", ConversationSchema);
