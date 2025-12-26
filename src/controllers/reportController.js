import handleResponse from "../middleware/responseHandler.js";

import {
  getAllCustomersBillsService,
  getBestSellingFlowerService,
  getCustomerBillByIdService,
  getMinMaxPricePerFlowerService,
  getmonthlySalesService,
  getQuantitySoldPerFlowerService,
  getSalesPerDayService,
  getSalesPerFlowerService,
  getWeeklySalesReportService,
  getYearlySalesService,
} from "../models/reportModel.js";

export const weeklyReport = async (req, res, next) => {
  try {
    console.log("getWeeklySalesReportService started");

    const weeklyReport = await getWeeklySalesReportService();

    handleResponse(
      res,
      200,
      "Weekly report fetched Successfully...",
      weeklyReport
    );
  } catch (err) {
    next(err);
  }
};

export const salesPerFlower = async (req, res, next) => {
  try {
    console.log("getSalesPerFlowerService started");

    const result = await getSalesPerFlowerService();

    handleResponse(
      res,
      200,
      "Sales Per Flower fetched Successfully...",
      result
    );
  } catch (err) {
    next(err);
  }
};

export const quantitySoldPerFlower = async (req, res, next) => {
  try {
    console.log("getQuantitySoldPerFlowerService started");

    const result = await getQuantitySoldPerFlowerService();

    handleResponse(
      res,
      200,
      "Quantity sold Per Flower fetched Successfully...",
      result
    );
  } catch (err) {
    next(err);
  }
};

export const minMaxPricePerFlower = async (req, res, next) => {
  try {
    console.log("getMinMaxPricePerFlowerService started");

    const result = await getMinMaxPricePerFlowerService();

    handleResponse(
      res,
      200,
      "MIN MAX price Per Flower fetched Successfully...",
      result
    );
  } catch (err) {
    next(err);
  }
};

export const salesPerDay = async (req, res, next) => {
  try {
    console.log("getSalesPerDayService started..");

    const result = await getSalesPerDayService();

    handleResponse(res, 200, "sales per day is fetched successfuly...", result);
  } catch (err) {
    next(err);
  }
};

export const bestSellingFlower = async (req, res, next) => {
  try {
    console.log("getBestSellingFlowerServiceStarted...");

    const result = await getBestSellingFlowerService();

    handleResponse(
      res,
      200,
      "best selling flower is fetched successfully....",
      result
    );
  } catch (err) {
    next(err);
  }
};

export const yearlySales = async (req, res, next) => {
  try {
    console.log("getYearlySales started...");

    const result = await getYearlySalesService();

    handleResponse(res, 200, "Yearly sales fetched sucessfully...", result);
  } catch (err) {
    next(err);
  }
};

export const monthlySales = async (req, res, next) => {
  try {
    console.log("getMonthlySalesService started...");

    const result = await getmonthlySalesService();

    handleResponse(res, 200, "MOnthly sales fetched sucessfully...", result);
  } catch (err) {
    next(err);
  }
};

export const getAllCustomersBills = async(req,res,next)=>{
  try{
    const result = await getAllCustomersBillsService();
    handleResponse(res,200,"All customers Bills fetched...",result);
  }
  catch(err){
    next(err);
  }
}

export const getCustomerBill = async(req,res,next)=>{
  const user_id = req.params.user_id;
  try{
    const result = await getCustomerBillByIdService(user_id);
    handleResponse(res,200,"Customer bill fetched...",result);
  }
  catch(err){
    next(err);
  }
}
