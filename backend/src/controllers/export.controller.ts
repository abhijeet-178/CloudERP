import { Request, Response }
from "express";

import {
  getBalanceSheetService,
}
from "../service/report.service";

import {

  generateBalanceSheetPDF,

  generateBalanceSheetExcel,

}
from "../service/export.service";

////////////////////////////////////////////////////
// PDF EXPORT
////////////////////////////////////////////////////

export const exportBalanceSheetPDF =
async (
  req: Request,
  res: Response
) => {

  try {

    const tenantId =
      req.user!.tenantId;

    const data =
      await getBalanceSheetService(
        tenantId
      );

    await generateBalanceSheetPDF(
      data,
      res
    );

  } catch (error: any) {

    res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};

////////////////////////////////////////////////////
// EXCEL EXPORT
////////////////////////////////////////////////////

export const exportBalanceSheetExcel =
async (
  req: Request,
  res: Response
) => {

  try {

    const tenantId =
      req.user!.tenantId;

    const data =
      await getBalanceSheetService(
        tenantId
      );

    await generateBalanceSheetExcel(
      data,
      res
    );

  } catch (error: any) {

    res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};