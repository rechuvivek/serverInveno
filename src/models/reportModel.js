import pool from "../config/db.js";

export const getWeeklySalesReportService = async () => {
  console.log("Fetching weekly report...");

  const result = await pool.query(`SELECT * FROM weekly_sales_report`);

  console.log("Fetched weekly report rows:", result.rowCount);
  return result.rows;
};

//Metrics per flower

export const getSalesPerFlowerService = async () => {
  const result = await pool.query(
    `SELECT name, SUM(total) as total_sales FROM sales GROUP BY name ORDER BY total_sales DESC`
  );

  console.log("Total sales per flower fetched successfully");

  return result.rows;
};

export const getQuantitySoldPerFlowerService = async () => {
  const result = await pool.query(
    `SELECT name, sum(quantity) as total_quantity FROM sales GROUP BY name ORDER BY total_quantity`
  );

  console.log("Total Quantity sold per flower is fetched successfully....");

  return result.rows;
};

export const getMinMaxPricePerFlowerService = async () => {
  const result = await pool.query(
    `SELECT name,max(price) as max_price, min(price) as min_price from sales group by name`
  );

  console.log("Best and Worst price per flower is fetched successfully....");

  return result.rows;
};

export const getSalesPerDayService = async () => {
  const result = await pool.query(
    `Select date(created_at) as day,count(*) as total_sales,sum(total) as sale_value from sales group by created_at order by created_at`
  );

  console.log("Sales per day is fetched successfully...");

  return result.rows;
};

//Best selling flower

export const getBestSellingFlowerService = async () => {
  const result = await pool.query(
    `Select name,sum(total) as total_revenue from sales group by name order by total_revenue desc limit 1`
  );

  console.log("Best Selling flower by revenue is fetched successfully...");

  return result.rows;
};

export const getYearlySalesService = async () => {
  const result = await pool.query(`SELECT 

    name,

    EXTRACT(YEAR FROM created_at) AS year,

    SUM(quantity) AS total_quantity,

    SUM(total) AS total_sale,

    SUM(total) / NULLIF(SUM(quantity), 0) AS avg_price

    FROM sales

    GROUP BY name, EXTRACT(YEAR FROM created_at)

    ORDER BY name, year;`);

  console.log("Yearly sales fetched successfully...");

  return result.rows;
};

export const getmonthlySalesService = async () => {
  const result = await pool.query(`SELECT 

    name,

    EXTRACT(YEAR FROM created_at) AS year,

    EXTRACT(MONTH FROM created_at) AS month,

    SUM(quantity) AS total_quantity,

    SUM(total) AS total_sale,

    SUM(total) / NULLIF(SUM(quantity), 0) AS avg_price

    FROM sales

    GROUP BY name, EXTRACT(YEAR FROM created_at),EXTRACT(MONTH FROM created_at)

    ORDER BY name, year,month;`);

  console.log("Monthly sales fetched successfully...");

  return result.rows;
};

export const getAllCustomersBillsService = async()=>{
  const result = await pool.query(`select * from customer_credit_view`);
  console.log("all customers bills fetched...");

  return result.rows;
};

export const getCustomerBillByIdService = async(user_id)=>{
  const result = await pool.query(`select * from customer_credit_view where user_id = $1`,[user_id])
  console.log("customer bill fetched...");

  return result.rows[0];
};
