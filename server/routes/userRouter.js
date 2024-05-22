import express from "express";
import pool from "../config/db.js";
import authenticateToken from "../middlewares/auth.js";

const router = express.Router();

router.get("/check-admin", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query("SELECT role FROM Users WHERE id = $1", [
      req.user.id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    const isAdmin = result.rows[0].role === "admin";
    res.json({ isAdmin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
