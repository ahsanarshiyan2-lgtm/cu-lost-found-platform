import { Router } from "express";

import { asyncHandler } from "../lib/async-handler";
import { ApiError } from "../lib/api-error";
import { requireAuth } from "../middleware/auth";
import { NotificationModel } from "../models/Notification";

export const notificationRouter = Router();

notificationRouter.get(
  "/",
  requireAuth,
  asyncHandler(async (request, response) => {
    const notifications = await NotificationModel.find({
      user: request.user?.id
    })
      .sort({ createdAt: -1 })
      .lean();

    response.json({ success: true, data: notifications });
  })
);

notificationRouter.patch(
  "/:id/read",
  requireAuth,
  asyncHandler(async (request, response) => {
    const notification = await NotificationModel.findById(request.params.id);
    if (!notification) {
      throw new ApiError(404, "Notification not found.");
    }

    notification.read = true;
    await notification.save();
    response.json({ success: true, data: notification });
  })
);
