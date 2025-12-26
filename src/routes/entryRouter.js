import express from "express";
import { debitEntry, deleteDebitEntry, getAllDebitEntries, getDebitEntryById, updateDebitEntry } from "../controllers/debitEntryController.js";

const entryRouter = express.Router();

entryRouter.post("/debit-entry",debitEntry);
entryRouter.get("/debit-entry",getAllDebitEntries);
entryRouter.get("/debit-entry/:id",getDebitEntryById);
entryRouter.put("/debit-entry/:id",updateDebitEntry);
entryRouter.delete("/debit-entry/:id",deleteDebitEntry);

export default entryRouter