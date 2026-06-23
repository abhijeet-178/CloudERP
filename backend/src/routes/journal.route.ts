import { Router } from "express"
import { createJournalEntry } from "../controllers/finance/journal.controller"

console.log("Journal Router Loaded");
const JournalRouter = Router()
JournalRouter.get("/", (req, res) => {
   console.log("Journal GET Hit");
  res.send("Journal Route Working")
})
JournalRouter.post("/", createJournalEntry)



export default JournalRouter;