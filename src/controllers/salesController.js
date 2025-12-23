// saleLog
// getAllSales
// getAllSalesByID
// updateSaleLogById
// deleteSaleLogById

import handleResponse from "../middleware/responseHandler.js";

import {
  deleteSaleLogByIdService,
  getSalesByIDService,
  getAllSalesService,
  saleLogService,
  updateSaleLogByIdService,
  // saleLogUpdateService,
} from "../models/salesModel.js";

export const saleLog = async (req, res, next) => {
  const entries = Array.isArray(req.body) ? req.body : [req.body];

  try {
    const newSaleLog = await saleLogService(entries);

    handleResponse(res, 201, "Sale Logged successfully", newSaleLog);
  } catch (err) {
    next(err);
  }
};

export const getAllSales = async (req, res, next) => {
  try {
    const sales = await getAllSalesService();

    handleResponse(res, 200, "Sales fetched successfully", sales);
  } catch (err) {
    next(err);
  }
};

export const getSalesById = async (req, res, next) => {
  try {
    const sale = await getSalesByIDService(req.params.id);

    if (!sale) return handleResponse(res, 404, "Sale log not found");

    handleResponse(res, 200, "Sale fetched successfully", sale);
  } catch (err) {
    next(err);
  }
};

export const updateSaleLogById = async (req, res, next) => {
  try {
    const { name, quantity, price } = req.body;

    const sale = await updateSaleLogByIdService(
      req.params.id,
      name,
      quantity,
      price
    );

    if (!sale) return handleResponse(res, 404, "Sale log not found");

    handleResponse(res, 200, "Sale log successfully updated...", sale);
  } catch (err) {
    next(err);
  }
};

export const deleteSaleLogById = async (req, res, next) => {
  try {
    const sale = await deleteSaleLogByIdService(req.params.id);

    if (!sale) return handleResponse(res, 404, "Sale log not found");

    handleResponse(res, 200, "Sale log deleted successfully...", sale);
  } catch (err) {
    next(err);
  }
};

// export const saleLogUpdate = async (req, res, next) => {
//   console.log(req.body);

//   const { price } = req.body;

//   try {
//     const sale = await saleLogUpdateService(req.params.id, price);

//     if (!sale) return handleResponse(res, 404, "Sale log not found");

//     handleResponse(res, 200, "Sale updated..", sale);
//   } catch (err) {
//     next(err);
//   }
// };
