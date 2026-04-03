import bcrypt from "bcryptjs";
import { Router } from "express";

import { env } from "../config/env";
import { asyncHandler } from "../lib/async-handler";
import { ApiError } from "../lib/api-error";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../lib/jwt";
import { requireAuth } from "../middleware/auth";
import { authLimiter, otpLimiter, otpVerifyLimiter } from "../middleware/rate-limit";
import { validateBody } from "../middleware/validate";
import { UserModel } from "../models/User";
import { loginSchema, otpRequestSchema, otpVerifySchema, registerSchema } from "../schemas/auth";
import { requestOtp, verifyOtp } from "../services/otp.service";

export const authRouter = Router();

const buildAuthPayload = (user: any) => {
  const payload = {
    sub: user._id.toString(),
    role: user.role
  };

  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
    user: {
      id: user._id.toString(),
      role: user.role,
      name: user.name,
      email: user.email,
      phone: user.phone,
      department: user.department,
      trustScore: user.trustScore,
      trustLevel: user.trustLevel,
      verificationStatus: user.verificationStatus,
      avatarUrl: user.avatarUrl,
      preferredLanguage: user.preferredLanguage
    }
  };
};

authRouter.post(
  "/register",
  authLimiter,
  validateBody(registerSchema),
  asyncHandler(async (request, response) => {
    const { email, password, ...rest } = request.body;
    const emailDomain = email.split("@")[1]?.toLowerCase();

    if (!env.universityEmailDomains.includes(emailDomain)) {
      throw new ApiError(400, "Only Chandigarh University email addresses are allowed.");
    }

    const existingUser = await UserModel.findOne({
      $or: [{ email: email.toLowerCase() }, { phone: rest.phone }]
    });

    if (existingUser) {
      throw new ApiError(409, "An account already exists with this email or phone number.");
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      ...rest,
      email: email.toLowerCase(),
      passwordHash
    });

    const auth = buildAuthPayload(user);
    user.refreshTokens.push(auth.refreshToken);
    await user.save();

    response.status(201).json({ success: true, data: auth });
  })
);

authRouter.post(
  "/login",
  authLimiter,
  validateBody(loginSchema),
  asyncHandler(async (request, response) => {
    const { identity, password } = request.body;
    const user = await UserModel.findOne({
      $or: [{ email: identity.toLowerCase() }, { phone: identity }]
    });

    if (!user) {
      throw new ApiError(401, "Invalid credentials.");
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      throw new ApiError(401, "Invalid credentials.");
    }

    const auth = buildAuthPayload(user);
    user.refreshTokens.push(auth.refreshToken);
    await user.save();

    response.json({ success: true, data: auth });
  })
);

authRouter.post(
  "/otp/request",
  otpLimiter,
  validateBody(otpRequestSchema),
  asyncHandler(async (request, response) => {
    const result = await requestOtp(request.body.phone);
    response.json({
      success: true,
      message: "OTP sent successfully.",
      data: result
    });
  })
);

authRouter.post(
  "/otp/verify",
  otpVerifyLimiter,
  validateBody(otpVerifySchema),
  asyncHandler(async (request, response) => {
    const { phone, code } = request.body;
    const isValid = await verifyOtp(phone, code);

    if (!isValid) {
      throw new ApiError(400, "The OTP is invalid or has expired.");
    }

    await UserModel.updateOne(
      { phone },
      {
        isPhoneVerified: true,
        verificationStatus: "phone_verified"
      }
    );

    response.json({
      success: true,
      message: "Phone number verified successfully.",
      data: {
        verified: true
      }
    });
  })
);

authRouter.post(
  "/refresh",
  asyncHandler(async (request, response) => {
    const token = request.body.refreshToken as string | undefined;
    if (!token) {
      throw new ApiError(400, "Refresh token is required.");
    }

    const payload = verifyRefreshToken(token);
    const user = await UserModel.findById(payload.sub);

    if (!user || !user.refreshTokens.includes(token)) {
      throw new ApiError(401, "Refresh token is invalid.");
    }

    const auth = buildAuthPayload(user);
    user.refreshTokens = user.refreshTokens.filter((currentToken: string) => currentToken !== token);
    user.refreshTokens.push(auth.refreshToken);
    await user.save();

    response.json({ success: true, data: auth });
  })
);

authRouter.post(
  "/logout",
  requireAuth,
  asyncHandler(async (request, response) => {
    const refreshToken = request.body.refreshToken as string | undefined;
    const userId = request.user?.id;

    if (!userId || !refreshToken) {
      throw new ApiError(400, "User ID and refresh token are required for logout.");
    }

    const user = await UserModel.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found.");
    }

    // Remove the refresh token from the user's token list
    user.refreshTokens = user.refreshTokens.filter((token: string) => token !== refreshToken);
    await user.save();

    response.json({ success: true, message: "Logged out successfully." });
  })
);

authRouter.post(
  "/logout-all",
  requireAuth,
  asyncHandler(async (request, response) => {
    const userId = request.user?.id;

    if (!userId) {
      throw new ApiError(400, "User ID is required.");
    }

    const user = await UserModel.findById(userId);
    if (!user) {
      throw new ApiError(404, "User not found.");
    }

    // Clear all refresh tokens (logout from all devices)
    user.refreshTokens = [];
    await user.save();

    response.json({ success: true, message: "Logged out from all devices successfully." });
  })
);

authRouter.get(
  "/me",
  requireAuth,
  asyncHandler(async (request, response) => {
    const user = await UserModel.findById(request.user?.id).lean();
    response.json({ success: true, data: user });
  })
);
