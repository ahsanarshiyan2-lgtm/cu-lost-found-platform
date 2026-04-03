import { z } from "zod";

export const claimSchema = z.object({
  reportId: z.string().min(8),
  proofImages: z.array(z.string().url()).default([]),
  proofDescription: z.string().min(12),
  securityAnswers: z.array(z.string().min(2)).min(1)
});

export const claimReviewSchema = z.object({
  status: z.enum(["under_review", "approved", "rejected"]),
  adminNotes: z.string().optional()
});
