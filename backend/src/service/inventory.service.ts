import prisma from "../config/prisma";

export const createInventoryTransactionService =
async (data: any) => {

  return prisma.$transaction(async (tx) => {

    ////////////////////////////////////////////////////
    // FIND ITEM
    ////////////////////////////////////////////////////

    const item =
      await tx.inventoryItem.findUnique({

        where: {
          id: data.inventoryItemId,
        },
      });

    if (!item) {

      throw new Error(
        "Inventory item not found"
      );
    }

    ////////////////////////////////////////////////////
    // STOCK OUT VALIDATION
    ////////////////////////////////////////////////////

    if (
      data.type === "OUT" &&
      item.quantity < data.quantity
    ) {

      throw new Error(
        "Insufficient stock"
      );
    }

    ////////////////////////////////////////////////////
    // UPDATE STOCK
    ////////////////////////////////////////////////////

    let updatedQuantity =
      item.quantity;

    if (data.type === "IN") {

      updatedQuantity +=
        data.quantity;
    }

    else if (
      data.type === "OUT"
    ) {

      updatedQuantity -=
        data.quantity;
    }

    else if (
      data.type === "ADJUSTMENT"
    ) {

      updatedQuantity =
        data.quantity;
    }

    ////////////////////////////////////////////////////
    // UPDATE INVENTORY ITEM
    ////////////////////////////////////////////////////

    const updatedItem =
      await tx.inventoryItem.update({

        where: {
          id: data.inventoryItemId,
        },

        data: {
          quantity:
            updatedQuantity,
        },
      });

    ////////////////////////////////////////////////////
    // CREATE TRANSACTION
    ////////////////////////////////////////////////////

    const transaction =
      await tx.inventoryTransaction.create({

        data: {

          tenantId:
            data.tenantId,

          inventoryItemId:
            data.inventoryItemId,

          type:
            data.type,

          quantity:
            data.quantity,

          referenceNo:
            data.referenceNo,

          remarks:
            data.remarks,

          createdBy:
            data.createdBy,
        },
      });

    ////////////////////////////////////////////////////
    // LOW STOCK ALERT
    ////////////////////////////////////////////////////

    if (
      updatedItem.quantity <=
      updatedItem.reorderLevel
    ) {

      await tx.notification.create({

        data: {

          userId:
            data.createdBy,

          title:
            "Low Stock Alert",

          message:
            `${updatedItem.name} is low in stock`,

          type:
            "IN_APP",

          entityType:
            "INVENTORY",

          entityId:
            updatedItem.id,
        },
      });
    }

    ////////////////////////////////////////////////////
// AUDIT LOG
////////////////////////////////////////////////////

await tx.auditLog.create({

  data: {

    tenantId:
      data.tenantId,

    userId:
      data.createdBy,

    action:
      "CREATE",

    entity:
      "INVENTORY_TRANSACTION",

    entityId:
      transaction.id,

    newData:
      transaction,
  },
});

    return transaction;
  });
};