import pool from "../../config/db.js";

const createSalesTable = async () => {
  const queryText = `CREATE TABLE IF NOT EXISTS sales(
    id SERIAL PRIMARY KEY,
    created_at TIMESTAMP DEFAULT NOW(),
    name VARCHAR(100) NOT NULL,
    quantity DECIMAL(10,2) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) GENERATED ALWAYS AS (quantity*price) STORED
);`;

  try {
    pool.query(queryText);

    console.log("Sales Table created if not exists");
  } catch (error) {
    console.log("Error creating table:", error);
  }
};

export default createSalesTable;
