import express from "express";

import {
  getDashboard,
  getDashboardAnalyticsService,
}
from "../controllers/dashboard.controller";

const DashboardRouter = express.Router();

DashboardRouter.get(
  "/:tenantId",
  getDashboard
);

DashboardRouter.get(
  "/:tenantId",
  getDashboardAnalyticsService
);

export default DashboardRouter;