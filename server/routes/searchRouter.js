import express from "express";
import pool from "../config/db.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { title, author, category } = req.query;

  try {
    const result = await pool.query(
      `SELECT id, title, author, category, description, img_url, pdf_url, published_date
       FROM Comics 
       WHERE ($1::text IS NULL OR title ILIKE $1)
       AND ($2::text IS NULL OR author ILIKE $2)
       AND ($3::text IS NULL OR category ILIKE $3)`,
      [`%${title || ""}%`, `%${author || ""}%`, `%${category || ""}%`]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
