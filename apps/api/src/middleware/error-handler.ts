import type { NextFunction, Request, Response } from "express";

import { ApiError } from "../lib/api-error";

export const notFoundHandler = (_request: Request, _response: Response, next: NextFunction) => {
  next(new ApiError(404, "The requested resource was not found."));
};

export const errorHandler = (
  error: Error,
  _request: Request,
  response: Response,
  _next: NextFunction
) => {
  const statusCode = error instanceof ApiError ? error.statusCode : 500;
  const details = error instanceof ApiError ? error.details : undefined;

  response.status(statusCode).json({
    success: false,
    message: error.message,
    details,
    stack: process.env.NODE_ENV === "development" ? error.stack : undefined
  });
};
