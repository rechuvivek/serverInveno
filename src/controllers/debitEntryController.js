import {
  debitEntryService,
  deleteDebitEntryService,
  getAllDebitEntriesService,
  getDebitEntryByIdService,
  updateDebitEntryService,
} from "../models/debitEntryModel.js";
import handleResponse from "../middleware/responseHandler.js";

export const debitEntry = async (req, res, next) => {
  const { item_name, quantity, price, user_id } = req.body;

  try {
    const newDebitEntry = await debitEntryService(
      item_name,
      quantity,
      price,
      user_id
    );
    handleResponse(res, 201, "Debit Entry was successful", newDebitEntry);
  } catch (err) {
    next(err);
  }
};

export const getAllDebitEntries = async (req, res, next) => {
  try {
    const debitEntries = await getAllDebitEntriesService();
    handleResponse(
      res,
      200,
      "Debit Entries fetched successfully",
      debitEntries
    );
  } catch (err) {
    next(err);
  }
};

export const getDebitEntryById = async (req, res, next) => {
  const id = req.params.id;
  try {
    const debitEntry = await getDebitEntryByIdService(id);
    handleResponse(res, 200, "Debit Entry fetched successfully", debitEntry);
  } catch (err) {
    next(err);
  }
};

export const updateDebitEntry = async (req, res, next) => {
  const id = req.params.id;
  const entries = req.body;
  try {
    const updatedDebitEntry = await updateDebitEntryService(id, entries);
    handleResponse(
      res,
      201,
      "Debit Entry updated succesfully",
      updatedDebitEntry
    );
  } catch (err) {
    next(err);
  }
};

export const deleteDebitEntry = async (req, res, next) => {
  const id = req.params.id;
  try {
    const result = await deleteDebitEntryService(id);
    if (!result) return handleResponse(res, 404, "Debit Entry not found");
    handleResponse(res, 200, "Debit entry Deleted...", result);
  } catch (err) {
    next(err);
  }
};
