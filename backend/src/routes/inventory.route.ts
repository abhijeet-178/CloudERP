import express from "express";

import {
  createInventoryTransaction,
}
from "../controllers/inventory.controller";

import {
  authenticate,
}
from "../middleware/auth.middleware";

import {
  authorizeRoles,
}
from "../middleware/role.middleware";

const inventoryRouter =
  express.Router();

inventoryRouter.post(

  "/transaction",

  authenticate,

  authorizeRoles(
    "SUPER_ADMIN",
    "TENANT_ADMIN",
    "MANAGER"
  ),

  createInventoryTransaction
);

export default inventoryRouter;