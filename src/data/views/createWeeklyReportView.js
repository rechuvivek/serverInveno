import pool from "../../config/db.js";

const createWeeklyReportView = async () => {
  const queryText = `CREATE OR REPLACE VIEW weekly_sales_report AS
SELECT
    name,
    year,
    month,
    week_number,
    total_quantity,
    total_sales,
    (total_sales / NULLIF(total_quantity, 0)) AS avg_price
FROM (
    SELECT
        name,
        EXTRACT(YEAR FROM created_at) AS year,
        EXTRACT(MONTH FROM created_at) AS month,
        EXTRACT(WEEK FROM created_at) AS week_number,
        SUM(quantity) AS total_quantity,
                SUM(quantity * price) AS total_sales
            FROM
                sales
            GROUP BY
                name,
                EXTRACT(YEAR FROM created_at),
                EXTRACT(MONTH FROM created_at),
                EXTRACT(WEEK FROM created_at)
    ) sub
        ORDER BY
            year,
            month,
            week_number,
            name;
        `;

  try {
    await pool.query(queryText);

    console.log(
      "Weekly report is succesfully created or repalced if exists..."
    );
  } catch (error) {
    console.log("Error creating or replacing the view...:", error);
  }
};

export default createWeeklyReportView;
