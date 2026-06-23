import prisma from "../config/prisma";

import {
  approvePORepo,
} from "../repositories/approval.repository";

export const approvePOService = async (
  poId: string,
  userId: string
) => {

  return prisma.$transaction(async (tx) => {

    ////////////////////////////////////////////////////
    // FIND PO
    ////////////////////////////////////////////////////

    const po =
      await tx.purchaseOrder.findUnique({

        where: {
          id: poId,
        },
      });

    ////////////////////////////////////////////////////
    // NOT FOUND
    ////////////////////////////////////////////////////

    if (!po) {

      throw new Error(
        "Purchase Order not found"
      );
    }

    ////////////////////////////////////////////////////
    // ALREADY APPROVED
    ////////////////////////////////////////////////////

    if (
      po.status === "APPROVED"
    ) {

      throw new Error(
        "Purchase Order already approved"
      );
    }
    ////////////////////////////////////////////////////
// AUDIT LOG
////////////////////////////////////////////////////

await tx.auditLog.create({

  data: {

    tenantId:
      po.tenantId,

    userId:
      userId,

    action:
      "APPROVE",

    entity:
      "PURCHASE_ORDER",

    entityId:
      po.id,

    oldData:
      po,

    newData: {

      approvalStatus:
        "APPROVED",
    },
  },
});

    ////////////////////////////////////////////////////
    // APPROVE PO
    ////////////////////////////////////////////////////

    return await approvePORepo(
      tx,
      poId,
      userId
    );
  });
};