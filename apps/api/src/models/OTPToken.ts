import crypto from "crypto";

import mongoose, { Schema } from "mongoose";

export const hashOtp = (code: string) => crypto.createHash("sha256").update(code).digest("hex");

const OTPTokenSchema = new Schema(
  {
    phone: { type: String, required: true, index: true },
    codeHash: { type: String, required: true },
    expiresAt: { type: Date, required: true },
    attempts: { type: Number, default: 0 },
    verified: { type: Boolean, default: false }
  },
  { timestamps: true }
);

OTPTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const OTPTokenModel = mongoose.models.OTPToken ?? mongoose.model("OTPToken", OTPTokenSchema);
