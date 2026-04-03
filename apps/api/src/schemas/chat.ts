import { z } from "zod";

export const conversationCreateSchema = z.object({
  reportId: z.string().min(8),
  participantId: z.string().min(8)
});

export const messageSchema = z.object({
  body: z.string().min(1).max(1000)
});
