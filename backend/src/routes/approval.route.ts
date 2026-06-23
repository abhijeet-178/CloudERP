import express from "express";

import {
  approvePO,
}
from "../controllers/approval.controller";

const approvalRouter = express.Router();

approvalRouter.patch(
  "/purchase-order/:poId/approve",
  approvePO
);

export default approvalRouter;