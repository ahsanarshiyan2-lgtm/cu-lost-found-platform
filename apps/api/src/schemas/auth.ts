import { z } from "zod";

export const registerSchema = z.object({
  role: z.enum(["student", "faculty", "admin"]).default("student"),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  password: z.string().min(8),
  department: z.string().min(2),
  preferredLanguage: z.enum(["en", "hi"]).default("en")
});

export const loginSchema = z.object({
  identity: z.string().min(3),
  password: z.string().min(8)
});

export const otpRequestSchema = z.object({
  phone: z.string().min(10)
});

export const otpVerifySchema = z.object({
  phone: z.string().min(10),
  code: z.string().length(6)
});
