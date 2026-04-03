import { Router } from "express";

import { asyncHandler } from "../lib/async-handler";
import { ItemReportModel } from "../models/ItemReport";
import { MatchModel } from "../models/Match";
import { searchScore } from "../services/search.service";

export const searchRouter = Router();

searchRouter.get(
  "/natural",
  asyncHandler(async (request, response) => {
    const query = String(request.query.q ?? "");
    const type = request.query.type ? String(request.query.type) : undefined;

    const reports = await ItemReportModel.find(type ? { type } : {}).lean();
    const results = reports
      .map((report) => ({
        report,
        ...searchScore(query, report)
      }))
      .filter((result) => result.relevance > 0)
      .sort((left, right) => right.relevance - left.relevance);

    response.json({ success: true, data: results.slice(0, 25) });
  })
);

searchRouter.get(
  "/matches/:reportId",
  asyncHandler(async (request, response) => {
    const matches = await MatchModel.find({
      $or: [{ lostReport: request.params.reportId }, { foundReport: request.params.reportId }]
    })
      .populate("lostReport")
      .populate("foundReport")
      .lean();

    response.json({ success: true, data: matches });
  })
);
