import express from "express";

import {
  bestSellingFlower,
  getAllCustomersBills,
  getCustomerBill,
  minMaxPricePerFlower,
  monthlySales,
  quantitySoldPerFlower,
  salesPerDay,
  salesPerFlower,
  weeklyReport,
  yearlySales,
} from "../controllers/reportController.js";

const reportRouter = express.Router();

// reportRouter.get("/weeklyReport", weeklyReport);

reportRouter.get("/salesPerFlower", salesPerFlower);

reportRouter.get("/quantitySoldPerFlower", quantitySoldPerFlower);

reportRouter.get("/minMaxPricePerFlower", minMaxPricePerFlower);

reportRouter.get("/salesPerDay", salesPerDay);

reportRouter.get("/bestSellingFlower", bestSellingFlower);

reportRouter.get("/monthlySales", monthlySales);

reportRouter.get("/yearlySales", yearlySales);

reportRouter.get("/customerBills",getAllCustomersBills);

reportRouter.get("/customerBills/:user_id",getCustomerBill);

export default reportRouter;
