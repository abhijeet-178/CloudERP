
import prisma from "../config/prisma";
import { autoPostJournal }
from "./accounting.service";

export const createPaymentService =
async (data: any) => {

  return prisma.$transaction(async (tx) => {

    const payment =
      await tx.payment.create({
        data,
      });

    ////////////////////////////////////////////////////
    // AUTO JOURNAL
    ////////////////////////////////////////////////////

    await autoPostJournal(tx, {

      tenantId: data.tenantId,

      referenceNo:
        `PAY-${Date.now()}`,

      description:
        "Customer Payment",

      debitAccountId:
        data.cashAccountId,

      creditAccountId:
        data.receivableAccountId,

      amount:
        Number(payment.amount),
    });

    return payment;
  });
};