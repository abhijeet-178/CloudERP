
import prisma from "../config/prisma";
import { autoPostJournal }
from "./accounting.service";

export const createInvoiceService =
async (data: any) => {

  return prisma.$transaction(async (tx) => {

    const invoice =
      await tx.invoice.create({
        data,
      });

    ////////////////////////////////////////////////////
    // AUTO ACCOUNTING ENTRY
    ////////////////////////////////////////////////////

    await autoPostJournal(tx, {

      tenantId: data.tenantId,

      referenceNo:
        `INV-JR-${Date.now()}`,

      description:
        `Invoice ${invoice.invoiceNo}`,

      debitAccountId:
        data.accountsReceivableAccountId,

      creditAccountId:
        data.salesAccountId,

      amount: Number(invoice.amount),
    });

    return invoice;
  });
};