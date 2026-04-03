import { v2 as cloudinary } from "cloudinary";

import { env } from "../config/env";
import { ApiError } from "../lib/api-error";

if (env.cloudinaryCloudName && env.cloudinaryApiKey && env.cloudinaryApiSecret) {
  cloudinary.config({
    cloud_name: env.cloudinaryCloudName,
    api_key: env.cloudinaryApiKey,
    api_secret: env.cloudinaryApiSecret
  });
}

export const getClientUploadConfig = () => {
  if (!env.cloudinaryCloudName || !env.cloudinaryApiKey) {
    return {
      enabled: false,
      message: "Cloudinary not configured. Set environment variables."
    };
  }

  return {
    enabled: true,
    cloudName: env.cloudinaryCloudName,
    apiKey: env.cloudinaryApiKey,
    folder: "cu-lost-found",
    uploadPreset: undefined // Can be configured in Cloudinary dashboard
  };
};

/**
 * Upload a file to Cloudinary
 * @param fileBuffer Buffer of the file
 * @param filename Original filename
 * @param userId User ID for organizing uploads
 * @returns Upload result with secure URL
 */
export const uploadFile = async (fileBuffer: Buffer, filename: string, userId: string) => {
  const config = getClientUploadConfig();

  if (!config.enabled) {
    throw new ApiError(503, "Image upload service is not configured. Please contact admin.");
  }

  try {
    // Upload to Cloudinary with a promise-based approach using stream
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `cu-lost-found/${userId}`,
          resource_type: "auto",
          quality: "auto",
          fetch_format: "auto"
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve({
              url: result!.secure_url,
              publicId: result!.public_id,
              width: result!.width,
              height: result!.height,
              size: result!.bytes
            });
          }
        }
      );

      stream.end(fileBuffer);
    });
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    throw new ApiError(500, "Failed to upload image. Please try again.");
  }
};

/**
 * Delete a file from Cloudinary
 * @param publicId Public ID of the file to delete
 */
export const deleteFile = async (publicId: string) => {
  if (!getClientUploadConfig().enabled) {
    return { deleted: false, message: "Service not configured" };
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return { deleted: result.result === "ok" };
  } catch (error) {
    console.error("Cloudinary delete error:", error);
    return { deleted: false, error: String(error) };
  }
};

/**
 * Get Cloudinary signature for client-side uploads
 */
export const getSignature = () => {
  if (!getClientUploadConfig().enabled) {
    throw new ApiError(503, "Image upload service not configured");
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = cloudinary.utils.api_sign_request(
    {
      timestamp: timestamp,
      folder: "cu-lost-found"
    },
    env.cloudinaryApiSecret!
  );

  return {
    timestamp,
    signature,
    apiKey: env.cloudinaryApiKey,
    cloudName: env.cloudinaryCloudName
  };
};

