import type { NextFunction, Request, Response } from "express";

import type { Role } from "@cu-lf/shared";

import { ApiError } from "../lib/api-error";

export const requireRole =
  (...allowedRoles: Role[]) =>
  (request: Request, _response: Response, next: NextFunction) => {
    if (!request.user) {
      return next(new ApiError(401, "Authentication is required."));
    }

    if (!allowedRoles.includes(request.user.role)) {
      return next(new ApiError(403, "You do not have permission to perform this action."));
    }

    return next();
  };
