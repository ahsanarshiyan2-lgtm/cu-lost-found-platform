import { z } from "zod";

export const reportSchema = z.object({
  type: z.enum(["lost", "found"]),
  itemName: z.string().min(2),
  category: z.string().min(2),
  description: z.string().min(8),
  brand: z.string().optional(),
  color: z.string().optional(),
  date: z.string().datetime(),
  rewardAmount: z.number().nonnegative().optional(),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
    address: z.string().min(2)
  }),
  imageUrls: z.array(z.string().url()).default([])
});

export const aiSuggestSchema = z.object({
  itemName: z.string().min(2).optional(),
  description: z.string().min(2).optional(),
  imageUrls: z.array(z.string().url()).default([])
});

export const updateStatusSchema = z.object({
  status: z.enum(["pending", "approved", "matched", "claimed", "returned", "rejected"])
});

export const moderationSchema = z.object({
  approvedByAdmin: z.boolean(),
  rejectionReason: z.string().optional()
});
