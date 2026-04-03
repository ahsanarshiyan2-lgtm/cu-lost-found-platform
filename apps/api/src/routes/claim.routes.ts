import { Router } from "express";

import { asyncHandler } from "../lib/async-handler";
import { ApiError } from "../lib/api-error";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/roles";
import { validateBody } from "../middleware/validate";
import { ClaimModel } from "../models/Claim";
import { ItemReportModel } from "../models/ItemReport";
import { claimReviewSchema, claimSchema } from "../schemas/claim";
import { createNotification } from "../services/notification.service";

export const claimRouter = Router();

claimRouter.post(
  "/",
  requireAuth,
  validateBody(claimSchema),
  asyncHandler(async (request, response) => {
    const report = await ItemReportModel.findById(request.body.reportId);
    if (!report) {
      throw new ApiError(404, "Item report not found.");
    }

    const claim = await ClaimModel.create({
      report: report._id,
      claimant: request.user?.id,
      claimantName: request.user?.name,
      proofImages: request.body.proofImages,
      proofDescription: request.body.proofDescription,
      securityAnswers: request.body.securityAnswers,
      status: "under_review"
    });

    report.status = "claimed";
    await report.save();

    const admins = await ClaimModel.db.collection("users").find({ role: "admin" }).toArray();
    await Promise.all(
      admins.map((admin) =>
        createNotification({
          userId: admin._id.toString(),
          type: "claim_update",
          title: "New claim requires review",
          body: `${request.user?.name} submitted proof for ${report.itemName}.`,
          reportId: report._id.toString()
        })
      )
    );

    response.status(201).json({ success: true, data: claim });
  })
);

claimRouter.get(
  "/my",
  requireAuth,
  asyncHandler(async (request, response) => {
    const claims = await ClaimModel.find({
      claimant: request.user?.id
    })
      .populate("report")
      .sort({ createdAt: -1 })
      .lean();

    response.json({ success: true, data: claims });
  })
);

claimRouter.patch(
  "/:id/review",
  requireAuth,
  requireRole("admin"),
  validateBody(claimReviewSchema),
  asyncHandler(async (request, response) => {
    const claim = await ClaimModel.findById(request.params.id);
    if (!claim) {
      throw new ApiError(404, "Claim request not found.");
    }

    claim.status = request.body.status;
    claim.adminNotes = request.body.adminNotes;
    await claim.save();

    const report = await ItemReportModel.findById(claim.report);
    if (report && request.body.status === "approved") {
      report.status = "returned";
      report.claimWindowOpen = false;
      await report.save();
    }

    await createNotification({
      userId: claim.claimant.toString(),
      type: "claim_update",
      title: `Claim ${request.body.status.replace("_", " ")}`,
      body: request.body.adminNotes ?? "Your claim status has been updated by the admin team.",
      reportId: claim.report.toString()
    });

    response.json({ success: true, data: claim });
  })
);
