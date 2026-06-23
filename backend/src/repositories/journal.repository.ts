import prisma from "../config/prisma"

export const createJournalEntryRepo = async (
  data: any
) => {

  return prisma.$transaction(async (tx) => {

    const entry =
      await tx.journalEntry.create({

        data: {

          tenantId: data.tenantId,

          referenceNo: data.referenceNo,

          description: data.description,

          entryDate: new Date(data.entryDate),

          currency: data.currency,

          lines: {
            create: data.lines.map((line: any) => ({

              accountId: line.accountId,

              debit: line.debit || 0,

              credit: line.credit || 0,

              description: line.description
            }))
          }
        },

        include: {
          lines: true
        }
      })

    return entry
  })
}