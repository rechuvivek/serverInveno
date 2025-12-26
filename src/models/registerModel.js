import pool from "../config/db.js"
import bcrypt from "bcrypt"

const registerUserService = async (username, password,role,sq1,sq2) => {
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        "INSERT INTO users (username, password,role,sq1,sq2) VALUES ($1, $2,$3,$4,$5) RETURNING *",
        [username, hashedPassword,role,sq1,sq2]
    );

    return result.rows[0];
};

export default registerUserService