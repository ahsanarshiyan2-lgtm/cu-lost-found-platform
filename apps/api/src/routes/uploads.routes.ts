import { Router } from "express";

import { asyncHandler } from "../lib/async-handler";
import { ApiError } from "../lib/api-error";
import { requireAuth } from "../middleware/auth";
import { uploadMultiple } from "../middleware/upload";
import { uploadFile, getClientUploadConfig, getSignature } from "../services/storage.service";

export const uploadsRouter = Router();

/**
 * Get Cloudinary upload configuration for client-side uploads
 * GET /api/uploads/config
 * Used by frontend to initialize client-side upload widget
 */
uploadsRouter.get(
  "/config",
  asyncHandler(async (_request, response) => {
    const config = getClientUploadConfig();
    response.json({ success: true, data: config });
  })
);

/**
 * Get Cloudinary signature for authenticated uploads
 * GET /api/uploads/signature
 * Requires authentication
 */
uploadsRouter.get(
  "/signature",
  requireAuth,
  asyncHandler(async (_request, response) => {
    const signature = getSignature();
    response.json({ success: true, data: signature });
  })
);

/**
 * Upload single file (server-side)
 * POST /api/uploads/single
 * Requires authentication and multipart file
 */
uploadsRouter.post(
  "/single",
  requireAuth,
  uploadMultiple,
  asyncHandler(async (request, response) => {
    const files = request.files as Express.Multer.File[] | undefined;

    if (!files || files.length === 0) {
      throw new ApiError(400, "No files provided. Please upload at least one image.");
    }

    if (files.length > 1) {
      throw new ApiError(400, "This endpoint accepts only one file. Use /multiple for multiple files.");
    }

    const file = files[0];
    const userId = request.user!.id;

    const result = await uploadFile(file.buffer, file.originalname, userId);

    response.json({
      success: true,
      data: {
        url: result.url,
        publicId: result.publicId,
        size: result.size,
        dimensions: {
          width: result.width,
          height: result.height
        }
      }
    });
  })
);

/**
 * Upload multiple files at once
 * POST /api/uploads/multiple
 * Requires authentication and multipart files (max 10)
 */
uploadsRouter.post(
  "/multiple",
  requireAuth,
  uploadMultiple,
  asyncHandler(async (request, response) => {
    const files = request.files as Express.Multer.File[] | undefined;

    if (!files || files.length === 0) {
      throw new ApiError(400, "No files provided. Please upload at least one image.");
    }

    if (files.length > 10) {
      throw new ApiError(400, "Maximum 10 files allowed per upload.");
    }

    const userId = request.user!.id;
    const uploadPromises = files.map((file) => uploadFile(file.buffer, file.originalname, userId));

    const results = await Promise.allSettled(uploadPromises);

    const successful = results
      .map((r, i) => (r.status === "fulfilled" ? r.value : null))
      .filter((v) => v !== null);

    const failed = results.filter((r) => r.status === "rejected").length;

    response.json({
      success: successful.length > 0,
      data: {
        uploaded: successful,
        failedCount: failed,
        totalAttempted: files.length
      },
      message: failed > 0 ? `Successfully uploaded ${successful.length} of ${files.length} files` : "All files uploaded successfully"
    });
  })
);
