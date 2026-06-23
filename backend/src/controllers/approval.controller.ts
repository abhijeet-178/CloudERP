import { Request, Response }
from "express";

import {
  approvePOService,
}
from "../service/approval.service";

export const approvePO =
async (
  req: Request,
  res: Response
) => {

  try {

    const poId = Array.isArray(req.params.poId)
      ? req.params.poId[0]
      : req.params.poId;

    const { userId } = req.body;

    const data =
      await approvePOService(
        poId,
        userId
      );

    res.json({
      success: true,
      data,
    });

  } catch (error: any) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};