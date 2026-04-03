import multer from "multer";

// Memory storage - files are stored in buffer before upload to cloud
const storage = multer.memoryStorage();

// File filter - only allow images
const fileFilter = (_req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedMimes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type: ${file.mimetype}. Only JPEG, PNG, WebP, and GIF are allowed.`));
  }
};

export const uploadMiddleware = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB max file size
  }
});

// Export individual handlers for different upload scenarios
export const uploadSingle = uploadMiddleware.single("file");
export const uploadMultiple = uploadMiddleware.array("files", 10); // Max 10 files
