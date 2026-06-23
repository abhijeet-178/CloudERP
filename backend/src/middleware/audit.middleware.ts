import prisma from "../config/prisma";

export const createAuditLog =
async (
  data: {
    tenantId: string;
    userId?: string;
    action: string;
    entity: string;
    entityId: string;
    oldData?: any;
    newData?: any;
    ipAddress?: string;
  }
) => {

  return await prisma.auditLog.create({

    data: {

      tenantId:
        data.tenantId,

      userId:
        data.userId,

      action:
        data.action,

      entity:
        data.entity,

      entityId:
        data.entityId,

      oldData:
        data.oldData,

      newData:
        data.newData,

      ipAddress:
        data.ipAddress,
    },
  });
};