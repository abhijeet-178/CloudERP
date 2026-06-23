import prisma from "../config/prisma"
import { createJournalEntryRepo } from "../repositories/journal.repository"
import { createJournalSchema } from "../validator/journal.validator"

export const createJournalService = async (
  body: any
) => {

  //////////////////////////////////////////////////////
  // VALIDATE INPUT
  //////////////////////////////////////////////////////

  const validated =
    createJournalSchema.parse(body)

  //////////////////////////////////////////////////////
  // CHECK FISCAL PERIOD
  //////////////////////////////////////////////////////

  const entryDate = new Date(validated.entryDate)

  const month = entryDate.getMonth() + 1

  const year = entryDate.getFullYear()

  const fiscalPeriod =
    await prisma.fiscalPeriod.findFirst({

      where: {
        tenantId: validated.tenantId,
        month,
        year
      }
    })

  if (fiscalPeriod?.isClosed) {

    throw new Error(
      "Fiscal period is closed"
    )
  }

  //////////////////////////////////////////////////////
  // VALIDATE DEBIT/CREDIT
  //////////////////////////////////////////////////////

  let totalDebit = 0
  let totalCredit = 0

  for (const line of validated.lines) {

    totalDebit += Number(line.debit || 0)

    totalCredit += Number(line.credit || 0)
  }

  //////////////////////////////////////////////////////
  // ACCOUNTING RULE
  //////////////////////////////////////////////////////

  if (totalDebit !== totalCredit) {

    throw new Error(
      "Debit and Credit must be equal"
    )
  }

  //////////////////////////////////////////////////////
  // CREATE ENTRY
  //////////////////////////////////////////////////////

  return createJournalEntryRepo(validated)
}