import pool from "../config/db.js";
import bcrypt from "bcrypt";

const loginUserService = async (username, password) => {
    try {

        const result = await pool.query(
            "SELECT * FROM users WHERE username = $1",
            [username]
        );

        const user = result.rows[0];
        if (user && await bcrypt.compare(password, user.password)) {
            // console.log(user)
            return user;
        } else {
            return null;
        }
    } catch (err) {
        if (err.code === '23505') {
            throw new Error("Username already exists");
        }
        throw err;
    }
};

export default loginUserService
