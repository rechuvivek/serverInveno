import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pool from './config/db.js';
import createUsersTable from './data/tables/createUsersTable.js';
import createSalesTable from './data/tables/createSalesTable.js';
import loginRouter from './routes/loginroutes.js';
import registerRouter from './routes/registerroutes.js';
import errorHandling from './middleware/errorHandler.js';
import salesRouter from './routes/salesRouter.js';
import reportRouter from './routes/reportRouter.js';

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());

app.use("/api",loginRouter);
app.use("/api",registerRouter);
app.use("/api",salesRouter);
app.use("/api",reportRouter);

app.use(errorHandling);

app.listen(port,()=>{
    console.log(`...Inveno server is running on http://localhost:${port} ...`);
});

app.get("/", async (req, res) => {
    const result = await pool.query("select current_database()");
    res.send(`Server is connected to: ${result.rows[0].current_database}`);
});

createUsersTable();
createSalesTable();
