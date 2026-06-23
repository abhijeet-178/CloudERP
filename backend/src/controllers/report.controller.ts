import { Request, Response }
from "express";

import {
  getBalanceSheetService,
  getProfitAndLossService,
  getTrialBalanceService,
}
from "../service/report.service";

export const getTrialBalance =
async (
  req: Request,
  res: Response
) => {

  try {

    const rawTenantId = req.params.tenantId;
    const tenantId: string = Array.isArray(rawTenantId)
      ? rawTenantId[0]
      : (rawTenantId ?? "");

    if (!tenantId) {
      return res.status(400).json({ success: false, message: "tenantId is required" });
    }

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

      message:
        error.message,
    });
  }
};

export const getProfitAndLoss =
async (
  req: Request,
  res: Response
) => {

  try {

    const rawTenantId = req.params.tenantId;
    const tenantId: string = Array.isArray(rawTenantId)
      ? rawTenantId[0]
      : (rawTenantId ?? "");

    if (!tenantId) {
      return res.status(400).json({ success: false, message: "tenantId is required" });
    }

    const data = await getProfitAndLossService(tenantId);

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

export const getBalanceSheet =
async (
  req: Request,
  res: Response
) => {

  try {

    const rawTenantId = req.params.tenantId;
    const tenantId: string = Array.isArray(rawTenantId)
      ? rawTenantId[0]
      : (rawTenantId ?? "");

    if (!tenantId) {
      return res.status(400).json({ success: false, message: "tenantId is required" });
    }

    const data = await getBalanceSheetService(tenantId);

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