import pool from "../config/db.js";

export const getAllDebitEntriesService = async () => {
  try {
    const result = await pool.query(`select * from debitentry`);
    return result.rows;
  } catch (err) {
    throw err;
  }
};

export const getDebitEntryByIdService = async (id) => {
  try {
    const result = await pool.query(`select * from debitentry where id = $1`, [
      id,
    ]);
    return result.rows[0];
  } catch (err) {
    throw err;
  }
};

export const debitEntryService = async (
  item_name,
  quantity,
  price,
  user_id
) => {
  try {
    const result = await pool.query(
      `insert into debitentry(item_name,quantity,price,user_id) values ($1,$2,$3,$4) returning *`,
      [item_name, quantity, price, user_id]
    );
    return result.rows;
  } catch (err) {
    throw err;
  }
};

export const updateDebitEntryService = async (id, data) => {
  try {
    const fields = [];
    const values = [];
    let index = 1;

    for (const key in data) {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${index}`);
        values.push(data[key]);
        index++;
      }
    }

    if (fields.length === 0) {
      throw new Error("No fields provided for update");
    }

    values.push(id);

    const query = `
            update debitentry
            set ${fields.join(", ")}
            where id = $${index}
            returning *;
        `;

    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (err) {
    throw err;
  }
};

export const deleteDebitEntryService = async (id) => {
  try {
    const result = await pool.query(
      `delete from debitentry where id = $1 returning *`,
      [id]
    );
    return result.rows[0];
  } catch (err) {
    throw err;
  }
};
