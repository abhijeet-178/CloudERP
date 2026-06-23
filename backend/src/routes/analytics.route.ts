import express from "express";

import {
  getFinanceCharts,
}
from "../controllers/analytics.controller";

import {
  authenticate,
}
from "../middleware/auth.middleware";

import {
  authorizeRoles,
}
from "../middleware/role.middleware";

const  AnalyticsRouter =
  express.Router();

AnalyticsRouter.get(

  "/finance",

  authenticate,

  authorizeRoles(

    "SUPER_ADMIN",

    "TENANT_ADMIN",

    "MANAGER",

    "VIEWER"
  ),

  getFinanceCharts
);

export default AnalyticsRouter;