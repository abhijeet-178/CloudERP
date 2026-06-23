import prisma from "../config/prisma";

export const getJournalLinesRepo = async (
  tenantId: string
) => {

  return await prisma.journalLine.findMany({

    where: {
      journalEntry: {
        tenantId,
      },
    },

    include: {
      account: true,
      journalEntry: true,
    },

    orderBy: {
      createdAt: "asc",
    },
  });
};