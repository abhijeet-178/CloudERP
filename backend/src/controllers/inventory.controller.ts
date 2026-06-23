import { Request, Response }
from "express";

import {
  createInventoryTransactionService,
}
from "../service/inventory.service";

export const createInventoryTransaction =
async (
  req: Request,
  res: Response
) => {

  try {

    const data =
      await createInventoryTransactionService({

        ...req.body,

        tenantId:
          req.user!.tenantId,

        createdBy:
          req.user!.id,
      });

    res.status(201).json({

      success: true,

      data,
    });

  } catch (error: any) {

    res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};