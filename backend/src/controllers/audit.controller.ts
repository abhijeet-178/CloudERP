import { Request, Response }
from "express";

import prisma from "../config/prisma";

export const getAuditLogs =
async (
  req: Request,
  res: Response
) => {

  try {

    const logs =
      await prisma.auditLog.findMany({

        orderBy: {
          createdAt: "desc",
        },

        take: 100,
      });

    res.json({

      success: true,

      data: logs,
    });

  } catch (error: any) {

    res.status(500).json({

      success: false,

      message:
        error.message,
    });
  }
};