import express from "express";
import pool from "../config/db.js";

const router = express.Router();

// Route zum Abrufen aller Comics
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM public.comics");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route zum Abrufen eines einzelnen Comics nach ID
router.get("/:comicId", async (req, res) => {
  const { comicId } = req.params;
  try {
    const result = await pool.query(
      "SELECT id, title, author, category, description, img_url, pdf_url, published_date FROM public.comics WHERE id = $1",
      [comicId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Comic not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
