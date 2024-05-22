import express from "express";
import pool from "../config/db.js";
import authenticateToken from "../middlewares/auth.js";
import checkAdmin from "../middlewares/admin.js"; // Eine Middleware, die prüft, ob der Benutzer ein Admin ist

const router = express.Router();

// Route zum Hinzufügen eines Comics
router.post("/add-comic", authenticateToken, checkAdmin, async (req, res) => {
  const {
    title,
    author,
    category,
    description,
    img_url,
    pdf_url,
    published_date,
  } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO Comics (title, author, category, description, img_url, pdf_url, published_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id",
      [title, author, category, description, img_url, pdf_url, published_date]
    );
    res.status(201).json({ comicId: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Route zum Bearbeiten eines Comics
router.put(
  "/edit-comic/:id",
  authenticateToken,
  checkAdmin,
  async (req, res) => {
    const { id } = req.params;
    const {
      title,
      author,
      category,
      description,
      img_url,
      pdf_url,
      published_date,
    } = req.body;
    try {
      const result = await pool.query(
        "UPDATE Comics SET title = $1, author = $2, category = $3, description = $4, img_url = $5, pdf_url = $6, published_date = $7 WHERE id = $8",
        [
          title,
          author,
          category,
          description,
          img_url,
          pdf_url,
          published_date,
          id,
        ]
      );
      res.status(200).json({ message: "Comic updated successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

// Route zum Löschen eines Comics
router.delete(
  "/delete-comic/:id",
  authenticateToken,
  checkAdmin,
  async (req, res) => {
    const { id } = req.params;
    try {
      const result = await pool.query(
        "DELETE FROM Comics WHERE id = $1 RETURNING *",
        [id]
      );
      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Comic not found" });
      }
      res.status(200).json({ message: "Comic deleted successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;
