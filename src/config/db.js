import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

// console.log(typeof(process.env.DB_PASSWORD))

const {Pool} = pkg;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database:process.env.DB_DATABASE,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT
});

pool.on("connect",()=>{
    console.log("Connection to PG pool established...");
});

export default pool;