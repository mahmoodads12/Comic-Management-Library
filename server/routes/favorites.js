import express from "express";
import pool from "../config/db.js";
import authenticateToken from "../middlewares/auth.js";

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  const { comic_id } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO Favorites (user_id, comic_id) VALUES ($1, $2) RETURNING id",
      [req.user.id, comic_id]
    );
    res.status(201).json({ favoriteId: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/", authenticateToken, async (req, res) => {
  const { comic_id } = req.body;
  try {
    const result = await pool.query(
      "DELETE FROM Favorites WHERE user_id = $1 AND comic_id = $2",
      [req.user.id, comic_id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Favorite not found" });
    }
    res.status(200).json({ message: "Favorite removed succsefully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT Comics.* FROM Comics JOIN Favorites ON Comics.id = Favorites.comic_id WHERE Favorites.user_id = $1",
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
