import { Request, Response }
from "express";

import {
  getDashboardService,
}
from "../service/dashboard.service";
import prisma from "../config/prisma";

export const getDashboard =
async (
  req: Request,
  res: Response
) => {

  try {

    // Ensure tenantId is a string (req.params can be string | string[])
    let tenantId = req.params.tenantId as string | string[] | undefined;
    if (Array.isArray(tenantId)) tenantId = tenantId[0];
    if (!tenantId) {
      return res.status(400).json({ success: false, message: "tenantId is required" });
    }

    const data = await getDashboardService(tenantId);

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


export const getDashboardAnalyticsService =
async (
  tenantId: string
) => {

  ////////////////////////////////////////////////////
  // COUNTS
  ////////////////////////////////////////////////////

  const totalEmployees =
    await prisma.employee.count({

      where: {
        tenantId,
      },
    });

  const totalCustomers =
    await prisma.customer.count({

      where: {
        tenantId,
      },
    });

  const totalVendors =
    await prisma.vendor.count({

      where: {
        tenantId,
      },
    });

  const totalInvoices =
    await prisma.invoice.count({

      where: {
        tenantId,
      },
    });

  const totalPurchaseOrders =
    await prisma.purchaseOrder.count({

      where: {
        tenantId,
      },
    });

  const totalInventoryItems =
    await prisma.inventoryItem.count({

      where: {
        tenantId,
      },
    });

  ////////////////////////////////////////////////////
  // LOW STOCK
  ////////////////////////////////////////////////////

  const lowStockItems =
    await prisma.inventoryItem.findMany({

      where: {

        tenantId,

        quantity: {
          lte: 10,
        },
      },

      select: {

        id: true,

        name: true,

        quantity: true,
      },
    });

  ////////////////////////////////////////////////////
  // REVENUE
  ////////////////////////////////////////////////////

  const revenueAccounts =
    await prisma.account.findMany({

      where: {

        tenantId,

        accountType:
          "REVENUE",
      },

      include: {

        journalLines: true,
      },
    });

  ////////////////////////////////////////////////////
  // EXPENSES
  ////////////////////////////////////////////////////

  const expenseAccounts =
    await prisma.account.findMany({

      where: {

        tenantId,

        accountType:
          "EXPENSE",
      },

      include: {

        journalLines: true,
      },
    });

  ////////////////////////////////////////////////////
  // TOTAL REVENUE
  ////////////////////////////////////////////////////

  let totalRevenue = 0;

  revenueAccounts.forEach(
    (account) => {

      account.journalLines.forEach(
        (line) => {

          totalRevenue +=
            Number(line.credit) -
            Number(line.debit);
        }
      );
    }
  );

  ////////////////////////////////////////////////////
  // TOTAL EXPENSE
  ////////////////////////////////////////////////////

  let totalExpense = 0;

  expenseAccounts.forEach(
    (account) => {

      account.journalLines.forEach(
        (line) => {

          totalExpense +=
            Number(line.debit) -
            Number(line.credit);
        }
      );
    }
  );

  ////////////////////////////////////////////////////
  // NET PROFIT
  ////////////////////////////////////////////////////

  const netProfit =
    totalRevenue -
    totalExpense;

  ////////////////////////////////////////////////////
  // RESPONSE
  ////////////////////////////////////////////////////

  return {

    summary: {

      totalEmployees,

      totalCustomers,

      totalVendors,

      totalInvoices,

      totalPurchaseOrders,

      totalInventoryItems,

      totalRevenue,

      totalExpense,

      netProfit,
    },

    lowStockItems,
  };
};