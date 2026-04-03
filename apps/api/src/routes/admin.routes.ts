import { Router } from "express";

import { asyncHandler } from "../lib/async-handler";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/roles";
import { ClaimModel } from "../models/Claim";
import { ItemReportModel } from "../models/ItemReport";
import { UserModel } from "../models/User";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole("admin"));

adminRouter.get(
  "/dashboard",
  asyncHandler(async (_request, response) => {
    const [totalUsers, totalReports, lostReports, foundReports, successfulReturns, pendingClaims, hotspots, categories] =
      await Promise.all([
        UserModel.countDocuments(),
        ItemReportModel.countDocuments(),
        ItemReportModel.countDocuments({ type: "lost" }),
        ItemReportModel.countDocuments({ type: "found" }),
        ItemReportModel.countDocuments({ status: "returned" }),
        ClaimModel.countDocuments({ status: { $in: ["submitted", "under_review"] } }),
        ItemReportModel.aggregate([
          { $group: { _id: "$location.address", count: { $sum: 1 } } },
          { $sort: { count: -1 } },
          { $limit: 5 }
        ]),
        ItemReportModel.aggregate([
          { $group: { _id: "$category", count: { $sum: 1 } } },
          { $sort: { count: -1 } }
        ])
      ]);

    response.json({
      success: true,
      data: {
        totalUsers,
        totalReports,
        lostReports,
        foundReports,
        successfulReturns,
        pendingClaims,
        hotspotLocations: hotspots.map((entry) => ({ location: entry._id, count: entry.count })),
        categoryBreakdown: categories.map((entry) => ({ category: entry._id, count: entry.count }))
      }
    });
  })
);

adminRouter.get(
  "/reports/pending",
  asyncHandler(async (_request, response) => {
    const reports = await ItemReportModel.find({
      status: "pending"
    })
      .sort({ createdAt: -1 })
      .lean();

    response.json({ success: true, data: reports });
  })
);

adminRouter.get(
  "/claims",
  asyncHandler(async (request, response) => {
    const page = Math.max(1, parseInt(request.query.page as string) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(request.query.limit as string) || 20));
    const skip = (page - 1) * limit;

    const [claims, total] = await Promise.all([
      ClaimModel.find()
        .populate("report")
        .populate("claimant", "name email phone")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ClaimModel.countDocuments()
    ]);

    response.json({
      success: true,
      data: claims,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  })
);

adminRouter.get(
  "/activity",
  asyncHandler(async (request, response) => {
    const page = Math.max(1, parseInt(request.query.page as string) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(request.query.limit as string) || 30));
    const skip = (page - 1) * limit;

    const [activity, total] = await Promise.all([
      ItemReportModel.find()
        .select("itemName type status location createdAt")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ItemReportModel.countDocuments()
    ]);

    response.json({
      success: true,
      data: activity,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  })
);
