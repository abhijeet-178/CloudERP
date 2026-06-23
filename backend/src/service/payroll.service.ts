
import prisma from "../config/prisma";
import { autoPostJournal }
from "./accounting.service";

export const createPayrollService =
async (data: any) => {

  return prisma.$transaction(async (tx) => {

    const payroll =
      await tx.payroll.create({
        data,
      });

    ////////////////////////////////////////////////////
    // AUTO JOURNAL
    ////////////////////////////////////////////////////

    await autoPostJournal(tx, {

      tenantId: data.tenantId,

      referenceNo:
        `PAYROLL-${Date.now()}`,

      description:
        "Payroll Expense",

      debitAccountId:
        data.salaryExpenseAccountId,

      creditAccountId:
        data.salaryPayableAccountId,

      amount:
        Number(payroll.netSalary),
    });

    return payroll;
  });
};