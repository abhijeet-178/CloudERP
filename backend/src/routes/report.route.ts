import express from "express";

import {
  getBalanceSheet,
  getProfitAndLoss,
  getTrialBalance,
}
from "../controllers/report.controller";
import { authenticate } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";

const ReportRouter =
  express.Router();

ReportRouter.get(
  "/trial-balance/:tenantId",
  getTrialBalance
);

ReportRouter.get(
  "/profit-loss/:tenantId",
  getProfitAndLoss
);

ReportRouter.get(
  "/balance-sheet/:tenantId",
   authenticate,

  authorizeRoles(
    "SUPER_ADMIN",
    "TENANT_ADMIN",
    "MANAGER"
  ),
  getBalanceSheet
);

export default ReportRouter;