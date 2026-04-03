import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    role: { type: String, enum: ["student", "faculty", "admin"], required: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    department: { type: String, required: true },
    trustScore: { type: Number, default: 60 },
    trustLevel: { type: String, enum: ["bronze", "silver", "gold"], default: "bronze" },
    verificationStatus: {
      type: String,
      enum: ["unverified", "phone_verified", "kyc_verified"],
      default: "unverified"
    },
    preferredLanguage: { type: String, enum: ["en", "hi"], default: "en" },
    avatarUrl: String,
    isPhoneVerified: { type: Boolean, default: false },
    refreshTokens: [{ type: String }]
  },
  { timestamps: true }
);

UserSchema.index({ email: 1 });
UserSchema.index({ phone: 1 });

export const UserModel = mongoose.models.User ?? mongoose.model("User", UserSchema);
