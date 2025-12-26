import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

// Table & View creators
import createUsersTable from "./data/tables/createUsersTable.js";
import createSalesTable from "./data/tables/createSalesTable.js";
import createDebitEntryTable from "./data/tables/createDebitEntryTable.js";
import createWeeklyReportView from "./data/views/createWeeklyReportView.js";
import createCustomerCreditView from "./data/views/createCustomerCreditView.js";

// Routes
import loginRouter from "./routes/loginroutes.js";
import registerRouter from "./routes/registerroutes.js";
import salesRouter from "./routes/salesRouter.js";
import reportRouter from "./routes/reportRouter.js";
import entryRouter from "./routes/entryRouter.js";

// Middleware
import errorHandling from "./middleware/errorHandler.js";


dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

/* -------------------- MIDDLEWARE -------------------- */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* -------------------- HEALTH CHECK -------------------- */
app.get("/", async (req, res, next) => {
    try {
        const result = await pool.query("SELECT current_database()");
        res.json({
            status: "OK",
            database: result.rows[0].current_database
        });
    } catch (err) {
        next(err);
    }
});

/* -------------------- ROUTES -------------------- */
app.use("/api/auth", loginRouter);
app.use("/api/auth", registerRouter);
app.use("/api/sales", salesRouter);
app.use("/api/reports", reportRouter);
app.use("/api/entries",entryRouter);

/* -------------------- ERROR HANDLER (LAST) -------------------- */
app.use(errorHandling);

/* -------------------- SERVER STARTUP -------------------- */
const startServer = async () => {
    try {
        console.log("Connecting to database...");
        await pool.query("SELECT 1");
        console.log("Database connected ✔");

        console.log("Initializing tables & views...");
        await createUsersTable();
        await createSalesTable();
        await createDebitEntryTable();
        await createWeeklyReportView();
        await createCustomerCreditView();
        console.log("Database setup completed ✔");

        app.listen(port, "0.0.0.0", () => {
            console.log(`🚀 Inveno server running at http://localhost:${port}`);
        });
    } catch (err) {
        console.error("❌ Server startup failed:", err);
        process.exit(1);
    }
};

startServer();

/* -------------------- GRACEFUL SHUTDOWN -------------------- */
process.on("SIGTERM", async () => {
    console.log("SIGTERM received. Closing server...");
    await pool.end();
    process.exit(0);
});

process.on("SIGINT", async () => {
    console.log("SIGINT received. Closing server...");
    await pool.end();
    process.exit(0);
});
