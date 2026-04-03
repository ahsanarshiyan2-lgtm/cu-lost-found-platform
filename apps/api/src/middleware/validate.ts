import type { NextFunction, Request, Response } from "express";

import type { ZodSchema } from "zod";

import { ApiError } from "../lib/api-error";

export const validateBody =
  <T>(schema: ZodSchema<T>) =>
  (request: Request, _response: Response, next: NextFunction) => {
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      return next(new ApiError(400, "Validation failed.", parsed.error.flatten()));
    }

    request.body = parsed.data;
    return next();
  };
