import express from "express";
import cors from "cors";
import pool from "./config/db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is running" });
});

app.get("/api/health/db", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.status(200).json({ success: true, message: "Database connected" });
  } catch (error) {
    console.error("Database health check failed:", error);
    res.status(503).json({ success: false, message: "Database not reachable" });
  }
});

export default app;