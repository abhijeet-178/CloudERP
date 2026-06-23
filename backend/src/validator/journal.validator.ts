import { z } from "zod"

export const createJournalSchema = z.object({

  tenantId: z.string(),

  referenceNo: z.string(),

  description: z.string(),

  entryDate: z.string(),

  currency: z.string(),

  lines: z.array(

    z.object({

      accountId: z.string(),

      debit: z.number().optional(),

      credit: z.number().optional(),

      description: z.string().optional()
    })
  )
})