import mongoose, { Schema } from "mongoose";

const ItemImageSchema = new Schema(
  {
    url: { type: String, required: true },
    width: Number,
    height: Number,
    aiLabels: [{ type: String }]
  },
  { _id: true }
);

const LocationSchema = new Schema(
  {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    address: { type: String, required: true }
  },
  { _id: false }
);

const ItemReportSchema = new Schema(
  {
    type: { type: String, enum: ["lost", "found"], required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "matched", "claimed", "returned", "rejected"],
      default: "pending"
    },
    itemName: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    brand: String,
    color: String,
    date: { type: Date, required: true },
    location: { type: LocationSchema, required: true },
    geoPoint: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
      coordinates: {
        type: [Number],
        default: [76.5739, 30.768]
      }
    },
    images: [ItemImageSchema],
    aiTags: [{ type: String }],
    aiSummary: { type: String, default: "" },
    rewardAmount: Number,
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
    ownerName: { type: String, required: true },
    approvedByAdmin: { type: Boolean, default: false },
    claimWindowOpen: { type: Boolean, default: true },
    rejectionReason: String,
    embedding: [{ type: Number }]
  },
  { timestamps: true }
);

ItemReportSchema.index({ itemName: "text", description: "text", category: "text", aiTags: "text" });
ItemReportSchema.index({ geoPoint: "2dsphere" });

export const ItemReportModel =
  mongoose.models.ItemReport ?? mongoose.model("ItemReport", ItemReportSchema);
