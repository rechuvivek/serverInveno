import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pool from './config/db.js';

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(cors());

app.get("/", async (req, res) => {
    const result = await pool.query("select current_database()");
    res.send(`Server is connected to: ${result.rows[0].current_database}`);
})

app.listen(port,()=>{
    console.log(`...Inveno server is running on http://localhost:${port} ...`);
});