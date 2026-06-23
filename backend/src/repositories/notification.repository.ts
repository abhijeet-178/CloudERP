export const createNotificationRepo =
async (
  tx: any,
  data: any
) => {

  return await tx.notification.create({
    data,
  });
};