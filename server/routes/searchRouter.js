import express from "express";
import pool from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { title, category } = req.query;

  try {
    const result = await pool.query(
      `SELECT * 
       FROM Comics 
       WHERE ($1::text IS NULL OR title ILIKE $1)
       AND ($2::text IS NULL OR category ILIKE $2)`,
      [`%${title || ""}%`, `%${category || ""}%`]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
