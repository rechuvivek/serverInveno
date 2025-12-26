import pool from "../config/db.js";

export const getAllSalesService = async () => {
    const result = await pool.query(`SELECT * FROM sales`);

    return result.rows;
};

export const getSalesByIDService = async (id) => {
    const result = await pool.query(`SELECT * FROM sales WHERE id = $1`, [id]);

    return result.rows[0];
};

export const saleLogService = async (entries) => {
    const values = [];

    const placeholders = [];

    entries.forEach((entry, index) => {
        const i = index * 4;

        placeholders.push(`($${i + 1}, $${i + 2}, $${i + 3}, $${i + 4})`);

        values.push(entry.name, entry.quantity, entry.price,entry.user_id);
    });

    const query = `INSERT INTO sales (name, quantity, price, user_id) VALUES ${placeholders.join(
        ", "
    )} RETURNING *`;

    const result = await pool.query(query, values);

    return result.rows;
};

export const updateSaleLogByIdService = async (id, name, quantity, price) => {
    const result = await pool.query(
        `UPDATE sales SET name = $2,quantity=$3,price = $4 WHERE id = $1 RETURNING *`,
        [id, name, quantity, price]
    );

    return result.rows[0];
};

export const deleteSaleLogByIdService = async (id) => {
    const result = await pool.query(`DELETE FROM sales WHERE id = $1`, [id]);

    return result.rows;
};

// export const saleLogUpdateService = async (id, price) => {
//     const result = await pool.query(
//         `update sales set price =$2 where id = $1 returning *`,
//         [id, price]
//     );

//     return result.rows[0];
// };
