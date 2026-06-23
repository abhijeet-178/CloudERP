import { Request, Response }
from "express";

import {
  getTrialBalanceService,
  getGeneralLedgerService,
}
from "../../service/report.service";

export const getTrialBalance =
async (
  req: Request,
  res: Response
) => {

  try {

    const { tenantId } = req.params as { tenantId: string };

    const data =
      await getTrialBalanceService(
        tenantId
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

export const getGeneralLedger =
async (
  req: Request,
  res: Response
) => {

  try {

    const { tenantId, accountId } =
      req.params as { tenantId: string; accountId: string };

    const data =
      await getGeneralLedgerService(
        tenantId,
        accountId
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