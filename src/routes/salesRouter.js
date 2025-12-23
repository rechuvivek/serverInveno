import express from "express";

import {
  deleteSaleLogById,
  getAllSales,
  getSalesById,
  saleLog,
  // saleLogUpdate,
  updateSaleLogById,
} from "../controllers/salesController.js";

const salesRouter = express.Router();

salesRouter.post("/saleLog", saleLog);

salesRouter.get("/saleLog", getAllSales);

salesRouter.get("/saleLog/:id", getSalesById);

salesRouter.put("/saleLog/:id", updateSaleLogById);

salesRouter.delete("/saleLog/:id", deleteSaleLogById);

// salesRouter.put("/saleLogUpdate/:id", saleLogUpdate);

export default salesRouter;
