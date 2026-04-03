import rateLimit from "express-rate-limit";

type RateLimitOptions = {
  windowMs: number;
  max: number;
  message: string;
  standardHeaders: boolean;
  legacyHeaders: boolean;
  skip?: (req: any) => boolean;
  keyGenerator?: (req: any) => string;
};

const createLimiter = (options: RateLimitOptions) => rateLimit(options);

// General API rate limit: 100 requests per 15 minutes
export const generalLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.method === "GET" // Be lenient with GET requests
});

// Strict limit for auth endpoints: 5 requests per 15 minutes per IP
export const authLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many authentication attempts, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.ip || "unknown" // Use IP instead of identity
});

// OTP rate limit: 3 requests per hour per phone number
export const otpLimiter = createLimiter({
  windowMs: 60 * 60 * 1000,
  max: 3,
  message: "Too many OTP requests, please try again in an hour.",
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.body?.phone || req.ip || "unknown"
});

// OTP verification: 5 attempts per 15 minutes
export const otpVerifyLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: "Too many OTP verification attempts, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.body?.phone || req.ip || "unknown"
});
