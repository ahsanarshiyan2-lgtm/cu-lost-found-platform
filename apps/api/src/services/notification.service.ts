import { getIo } from "../lib/socket";
import { NotificationModel } from "../models/Notification";

export const createNotification = async (payload: {
  userId: string;
  type: "match_found" | "claim_update" | "chat_message" | "admin_update" | "system";
  title: string;
  body: string;
  reportId?: string;
}) => {
  const notification = await NotificationModel.create({
    user: payload.userId,
    type: payload.type,
    title: payload.title,
    body: payload.body,
    report: payload.reportId
  });

  const io = getIo();
  io?.to(`user:${payload.userId}`).emit("notification:new", notification.toJSON());
  return notification;
};
