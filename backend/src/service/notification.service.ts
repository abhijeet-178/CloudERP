
import prisma from "../config/prisma";
import {
  createNotificationRepo,
}
from "../repositories/notification.repository";

export const createNotificationService =
async (data: any) => {

  return prisma.$transaction(async (tx) => {

    return await createNotificationRepo(
      tx,
      data
    );
  });
};