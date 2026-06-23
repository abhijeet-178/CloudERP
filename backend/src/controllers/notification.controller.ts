import { Request, Response } from "express";

import prisma from "../config/prisma";

export const getNotifications = async (
  req: Request,
  res: Response
) => {

  try {

    const userId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    const notifications =
      await prisma.notification.findMany({

        where: {
          userId,
        },

        orderBy: {
          createdAt: "desc",
        },
      });

    res.json({

      success: true,

      data: notifications,
    });

  } catch (error: any) {

    res.status(500).json({

      success: false,

      message: error.message,
    });
  }
};