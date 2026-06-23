import express from "express";

import {

  exportBalanceSheetPDF,

  exportBalanceSheetExcel,

}
from "../controllers/export.controller";

import {
  authenticate,
}
from "../middleware/auth.middleware";

import {
  authorizeRoles,
}
from "../middleware/role.middleware";

const ExportRouter =
  express.Router();

ExportRouter.get(

  "/balance-sheet/pdf",

  authenticate,

  authorizeRoles(

    "SUPER_ADMIN",

    "TENANT_ADMIN",

    "MANAGER"

  ),

  exportBalanceSheetPDF
);

ExportRouter.get(

  "/balance-sheet/excel",

  authenticate,

  authorizeRoles(

    "SUPER_ADMIN",

    "TENANT_ADMIN",

    "MANAGER"

  ),

  exportBalanceSheetExcel
);

export default ExportRouter;