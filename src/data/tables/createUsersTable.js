import pool from "../../config/db.js";

const createUsersTable = async() => {
    const queryText =`CREATE TABLE IF NOT EXISTS users(
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL,
    role varchar(100) Not null check (role in ('admin','customer','staff')),
    sq1 varchar(100) NOT NULL,
    sq2 varchar(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
    );`

    try{
        pool.query(queryText);
        console.log("USER table created if not exists");
    }
    catch(error){
        console.log("ERROR creating users table",error);
    }
};

export default createUsersTable