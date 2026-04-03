declare module "express-rate-limit" {
  import { RequestHandler } from "express";

  interface RateLimitOptions {
    windowMs?: number | ((req: any, res: any) => number);
    max?: number | ((req: any, res: any) => number);
    message?: string | ((req: any, res: any) => string);
    statusCode?: number;
    skip?: (req: any, res: any) => boolean;
    keyGenerator?: (req: any, res: any) => string;
    handler?: (req: any, res: any, next: any, options: any) => void;
    onLimitReached?: (req: any, res: any, options: any) => void;
    store?: any;
    standardHeaders?: boolean;
    legacyHeaders?: boolean;
    requestWasSuccessful?: (req: any, res: any) => boolean;
    skipFailedRequests?: boolean;
    skipSuccessfulRequests?: boolean;
    contextKey?: string;
  }

  function rateLimit(options?: RateLimitOptions): RequestHandler;
  export = rateLimit;
}
