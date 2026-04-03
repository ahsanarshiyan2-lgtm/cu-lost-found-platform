import { Router } from "express";

import { asyncHandler } from "../lib/async-handler";
import { ApiError } from "../lib/api-error";
import { getIo } from "../lib/socket";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { ConversationModel } from "../models/Conversation";
import { ItemReportModel } from "../models/ItemReport";
import { conversationCreateSchema, messageSchema } from "../schemas/chat";
import { createNotification } from "../services/notification.service";

export const chatRouter = Router();

const scrubSensitiveInfo = (value: string) =>
  value
    .replace(/\b\d{10}\b/g, "[masked-phone]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[masked-email]");

chatRouter.get(
  "/conversations",
  requireAuth,
  asyncHandler(async (request, response) => {
    const conversations = await ConversationModel.find({
      participants: request.user?.id
    })
      .populate("participants", "name role")
      .populate("report", "itemName type status")
      .sort({ updatedAt: -1 })
      .lean();

    response.json({ success: true, data: conversations });
  })
);

chatRouter.post(
  "/conversations",
  requireAuth,
  validateBody(conversationCreateSchema),
  asyncHandler(async (request, response) => {
    const report = await ItemReportModel.findById(request.body.reportId);
    if (!report) {
      throw new ApiError(404, "Related item report not found.");
    }

    const participants = Array.from(new Set([request.user?.id, request.body.participantId]));
    let conversation = await ConversationModel.findOne({
      report: report._id,
      participants: { $all: participants }
    });

    if (!conversation) {
      conversation = await ConversationModel.create({
        report: report._id,
        participants
      });
    }

    response.status(201).json({ success: true, data: conversation });
  })
);

chatRouter.get(
  "/conversations/:id/messages",
  requireAuth,
  asyncHandler(async (request, response) => {
    const conversation = await ConversationModel.findById(request.params.id).lean();
    if (!conversation) {
      throw new ApiError(404, "Conversation not found.");
    }

    response.json({ success: true, data: conversation.messages });
  })
);

chatRouter.post(
  "/conversations/:id/messages",
  requireAuth,
  validateBody(messageSchema),
  asyncHandler(async (request, response) => {
    const conversation = await ConversationModel.findById(request.params.id);
    if (!conversation) {
      throw new ApiError(404, "Conversation not found.");
    }

    const body = scrubSensitiveInfo(request.body.body);
    const message = {
      sender: request.user?.id,
      senderName: request.user?.name,
      body,
      masked: body !== request.body.body
    };

    conversation.messages.push(message as any);
    await conversation.save();

    const io = getIo();
    io?.to(`conversation:${conversation._id.toString()}`).emit("message:new", {
      conversationId: conversation._id.toString(),
      ...message,
      createdAt: new Date().toISOString()
    });

    const recipients = conversation.participants
      .map((participant) => participant.toString())
      .filter((participantId) => participantId !== request.user?.id);

    await Promise.all(
      recipients.map((recipientId) =>
        createNotification({
          userId: recipientId,
          type: "chat_message",
          title: "New secure message",
          body: "You have a new message regarding an item handover.",
          reportId: conversation.report.toString()
        })
      )
    );

    response.status(201).json({ success: true, data: message });
  })
);

chatRouter.post(
  "/conversations/:id/escalate",
  requireAuth,
  asyncHandler(async (request, response) => {
    const conversation = await ConversationModel.findById(request.params.id);
    if (!conversation) {
      throw new ApiError(404, "Conversation not found.");
    }

    conversation.escalatedToAdmin = true;
    await conversation.save();

    response.json({ success: true, message: "Conversation escalated to admin support." });
  })
);
