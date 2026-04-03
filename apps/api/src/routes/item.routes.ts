import { Router } from "express";

import { asyncHandler } from "../lib/async-handler";
import { ApiError } from "../lib/api-error";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/roles";
import { validateBody } from "../middleware/validate";
import { ItemReportModel } from "../models/ItemReport";
import { MatchModel } from "../models/Match";
import { aiSuggestSchema, moderationSchema, reportSchema, updateStatusSchema } from "../schemas/item";
import { getTextEmbedding, suggestItemMetadata } from "../services/ai.service";
import { saveMatchIfStrong } from "../services/matching.service";
import { createNotification } from "../services/notification.service";
import { getClientUploadConfig } from "../services/storage.service";

export const itemRouter = Router();

itemRouter.get(
  "/",
  asyncHandler(async (request, response) => {
    const { type, category, status, q } = request.query;
    const filters: Record<string, unknown> = {};

    if (type) filters.type = type;
    if (category) filters.category = category;
    if (status) filters.status = status;
    if (q) {
      filters.$text = { $search: String(q) };
    }

    const reports = await ItemReportModel.find(filters).sort({ createdAt: -1 }).lean();
    response.json({ success: true, data: reports });
  })
);

itemRouter.get(
  "/:id",
  asyncHandler(async (request, response) => {
    const report = await ItemReportModel.findById(request.params.id).lean();
    if (!report) {
      throw new ApiError(404, "Item report not found.");
    }

    const matches = await MatchModel.find({
      $or: [{ lostReport: report._id }, { foundReport: report._id }]
    }).lean();

    response.json({ success: true, data: { report, matches } });
  })
);

itemRouter.post(
  "/ai/suggest",
  requireAuth,
  validateBody(aiSuggestSchema),
  asyncHandler(async (request, response) => {
    const suggestions = await suggestItemMetadata(request.body);
    response.json({ success: true, data: suggestions });
  })
);

itemRouter.get(
  "/uploads/config",
  requireAuth,
  asyncHandler(async (_request, response) => {
    response.json({ success: true, data: getClientUploadConfig() });
  })
);

itemRouter.post(
  "/",
  requireAuth,
  validateBody(reportSchema),
  asyncHandler(async (request, response) => {
    const metadata = await suggestItemMetadata({
      itemName: request.body.itemName,
      description: request.body.description,
      imageUrls: request.body.imageUrls
    });

    const embedding = await getTextEmbedding(
      `${request.body.itemName}. ${request.body.description}. ${metadata.tags.join(" ")}`
    );

    const report = await ItemReportModel.create({
      ...request.body,
      description: metadata.refinedDescription,
      images: request.body.imageUrls.map((url: string) => ({
        url,
        aiLabels: metadata.imageLabels
      })),
      aiTags: metadata.tags,
      aiSummary: metadata.summary,
      embedding,
      owner: request.user?.id,
      ownerName: request.user?.name,
      approvedByAdmin: request.user?.role === "admin",
      status: request.user?.role === "admin" ? "approved" : "pending",
      geoPoint: {
        type: "Point",
        coordinates: [request.body.location.longitude, request.body.location.latitude]
      }
    });

    const otherType = report.type === "lost" ? "found" : "lost";
    const candidates = await ItemReportModel.find({
      type: otherType,
      status: { $in: ["approved", "matched"] }
    });

    for (const candidate of candidates) {
      const [lostReport, foundReport] =
        report.type === "lost" ? [report, candidate] : [candidate, report];
      const match = await saveMatchIfStrong(lostReport, foundReport);
      if (match) {
        report.status = "matched";
        candidate.status = "matched";
        await report.save();
        await candidate.save();
      }
    }

    if (request.user?.role !== "admin") {
      const admins = await ItemReportModel.db.collection("users").find({ role: "admin" }).toArray();
      await Promise.all(
        admins.map((admin) =>
          createNotification({
            userId: admin._id.toString(),
            type: "admin_update",
            title: "New report pending review",
            body: `${request.user?.name} submitted a ${report.type} item report.`,
            reportId: report._id.toString()
          })
        )
      );
    }

    response.status(201).json({ success: true, data: report });
  })
);

itemRouter.patch(
  "/:id/status",
  requireAuth,
  validateBody(updateStatusSchema),
  asyncHandler(async (request, response) => {
    const report = await ItemReportModel.findById(request.params.id);
    if (!report) {
      throw new ApiError(404, "Item report not found.");
    }

    const canEdit = report.owner.toString() === request.user?.id || request.user?.role === "admin";
    if (!canEdit) {
      throw new ApiError(403, "You cannot update this report.");
    }

    report.status = request.body.status;
    await report.save();

    response.json({ success: true, data: report });
  })
);

itemRouter.patch(
  "/:id/moderate",
  requireAuth,
  requireRole("admin"),
  validateBody(moderationSchema),
  asyncHandler(async (request, response) => {
    const report = await ItemReportModel.findById(request.params.id);
    if (!report) {
      throw new ApiError(404, "Item report not found.");
    }

    report.approvedByAdmin = request.body.approvedByAdmin;
    report.status = request.body.approvedByAdmin ? "approved" : "rejected";
    report.rejectionReason = request.body.rejectionReason;
    await report.save();

    await createNotification({
      userId: report.owner.toString(),
      type: "admin_update",
      title: request.body.approvedByAdmin ? "Report approved" : "Report rejected",
      body: request.body.approvedByAdmin
        ? "Your item report is now live for matching."
        : request.body.rejectionReason ?? "Your report needs updates before it can go live.",
      reportId: report._id.toString()
    });

    response.json({ success: true, data: report });
  })
);
