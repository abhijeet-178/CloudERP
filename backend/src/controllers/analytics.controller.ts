import { Request, Response }
from "express";

import {
  getMonthlyFinanceAnalytics,
}
from "../service/analytics.service";

export const getFinanceCharts =
async (
  req: Request,
  res: Response
) => {

  try {

    const tenantId =
      req.user!.tenantId;

    const data =
      await getMonthlyFinanceAnalytics(
        tenantId
      );

    res.json({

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