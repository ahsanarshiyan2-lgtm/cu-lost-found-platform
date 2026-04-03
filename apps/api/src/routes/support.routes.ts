import { Router } from "express";

import { asyncHandler } from "../lib/async-handler";
import { requireAuth } from "../middleware/auth";
import { answerHelpQuestion } from "../services/support.service";

export const supportRouter = Router();

supportRouter.post(
  "/assistant",
  requireAuth,
  asyncHandler(async (request, response) => {
    const answer = await answerHelpQuestion(String(request.body.question ?? ""));
    response.json({ success: true, data: { answer } });
  })
);
