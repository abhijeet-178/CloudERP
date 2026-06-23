import { Request, Response } from "express"
import { createJournalService } from "../../service/journal.service"


export const createJournalEntry = async (
  req: Request,
  res: Response
) => {

  try {

    const entry =
      await createJournalService(req.body)

    return res.status(201).json({

      success: true,

      data: entry
    })

  } catch (error: any) {

    return res.status(400).json({

      success: false,

      message: error.message
    })
  }
}
