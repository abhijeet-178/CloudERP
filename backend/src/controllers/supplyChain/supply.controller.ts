import { Request, Response } from "express";
import prisma from "../../config/database";

export const createPurchaseOrder = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      vendorId,
      poNumber,
      totalAmount,
      items,
    } = req.body;

    const tenantId = req.user.tenantId;

    const po = await prisma.purchaseOrder.create({
      data: {
        tenantId,
        vendorId,
        poNumber,
        totalAmount,

        items: {
          create: items.map((item: any) => ({
            inventoryItemId: item.inventoryItemId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        },
      },

      include: {
        vendor: true,
        items: true,
      },
    });

    return res.status(201).json({
      success: true,
      data: po,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const createInventoryItem = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      sku,
      name,
      quantity,
      reorderLevel,
    } = req.body;

    const tenantId = req.user.tenantId;

    const item = await prisma.inventoryItem.create({
      data: {
        tenantId,
        sku,
        name,
        quantity,
        reorderLevel,
      },
    });

    return res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const createNotification = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      userId,
      title,
      message,
      type,
    } = req.body;

    const notification =
      await prisma.notification.create({
        data: {
          userId,
          title,
          message,
          type,
        },
      });

    return res.status(201).json({
      success: true,
      data: notification,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};