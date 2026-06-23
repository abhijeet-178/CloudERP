import express from "express";

import {
  getAuditLogs,
}
from "../controllers/audit.controller";

const auditRouter =
  express.Router();

auditRouter.get(
  "/",
  getAuditLogs
);

export default auditRouter;