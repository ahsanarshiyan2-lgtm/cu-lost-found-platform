import type { NextFunction, Request, Response } from "express";

import { ApiError } from "../lib/api-error";
import { verifyAccessToken } from "../lib/jwt";
import { UserModel } from "../models/User";

export const requireAuth = async (request: Request, _response: Response, next: NextFunction) => {
  const header = request.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return next(new ApiError(401, "Authentication token is required."));
  }

  try {
    const token = header.replace("Bearer ", "");
    const payload = verifyAccessToken(token);
    const user = await UserModel.findById(payload.sub).lean();

    if (!user) {
      return next(new ApiError(401, "User account not found."));
    }

    request.user = {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
      name: user.name
    };

    return next();
  } catch (error) {
    return next(new ApiError(401, "Invalid or expired token.", error));
  }
};
