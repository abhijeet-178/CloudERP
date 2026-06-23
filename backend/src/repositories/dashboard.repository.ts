import prisma from "../config/prisma";

//////////////////////////////////////////////////////
// DASHBOARD COUNTS
//////////////////////////////////////////////////////

export const getDashboardCountsRepo =
async (tenantId: string) => {

  const [

    employees,

    invoices,

    vendors,

    customers,

    projects,

    inventory,

    purchaseOrders,

  ] = await Promise.all([

    prisma.employee.count({
      where: { tenantId },
    }),

    prisma.invoice.count({
      where: { tenantId },
    }),

    prisma.vendor.count({
      where: { tenantId },
    }),

    prisma.customer.count({
      where: { tenantId },
    }),

    prisma.project.count({
      where: { tenantId },
    }),

    prisma.inventoryItem.count({
      where: { tenantId },
    }),

    prisma.purchaseOrder.count({
      where: { tenantId },
    }),
  ]);

  ////////////////////////////////////////////////////
  // LOW STOCK
  ////////////////////////////////////////////////////

  const lowStock =
    await prisma.inventoryItem.findMany({

      where: {

        tenantId,

        quantity: {
          lte: 5,
        },
      },

      select: {

        id: true,

        name: true,

        sku: true,

        quantity: true,

        reorderLevel: true,
      },

      take: 5,
    });

  return {

    employees,

    invoices,

    vendors,

    customers,

    projects,

    inventory,

    purchaseOrders,

    lowStock,
  };
};

//////////////////////////////////////////////////////
// FINANCE STATS
//////////////////////////////////////////////////////

export const getFinanceStatsRepo =
async (tenantId: string) => {

  ////////////////////////////////////////////////////
  // REVENUE
  ////////////////////////////////////////////////////

  const revenueResult =
    await prisma.invoice.aggregate({

      where: {

        tenantId,

        status: "PAID",
      },

      _sum: {

        amount: true,
      },

      _count: true,
    });

  ////////////////////////////////////////////////////
  // EXPENSES
  ////////////////////////////////////////////////////

  const expenseResult =
    await prisma.vendorBill.aggregate({

      where: {

        tenantId,

        status: "PAID",
      },

      _sum: {

        amount: true,
      },
    });

  ////////////////////////////////////////////////////
  // PENDING PAYROLL
  ////////////////////////////////////////////////////

  const payrollResult =
    await prisma.payroll.aggregate({

      _sum: {

        netSalary: true,
      },
    });

  return {

    totalRevenue:
      revenueResult._sum.amount || 0,

    totalExpenses:
      expenseResult._sum.amount || 0,

    totalPayroll:
      payrollResult._sum.netSalary || 0,

    totalInvoices:
      revenueResult._count || 0,
  };
};