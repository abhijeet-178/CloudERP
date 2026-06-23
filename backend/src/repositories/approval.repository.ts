export const approvePORepo =
async (
  tx: any,
  poId: string,
  userId: string
) => {

  return await tx.purchaseOrder.update({

    where: {
      id: poId,
    },

    data: {

      approvalStatus: "APPROVED",

      approvedBy: userId,

      approvedAt: new Date(),

      status: "APPROVED",
    },
  });
};