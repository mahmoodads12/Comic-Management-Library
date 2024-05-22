import express from "express";
import pool from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import authenticateToken from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, password, role, gender, date_of_birth } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const userExists = await pool.query(
      "SELECT * FROM Users WHERE username = $1",
      [username]
    );
    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: "Username already exists" });
    }
    const result = await pool.query(
      "INSERT INTO Users (username, password, role, gender, date_of_birth) VALUES ($1, $2, $3, $4, $5) RETURNING id",
      [username, hashedPassword, role, gender, date_of_birth]
    );
    res.status(201).json({ userId: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login-Route
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    // Überprüfung, ob der Benutzer existiert
    const user = await pool.query("SELECT * FROM users WHERE username = $1", [
      username,
    ]);
    if (user.rows.length === 0) {
      return res
        .status(401)
        .json({ message: "Benutzername oder Passwort ist falsch" });
    }

    // Passwortüberprüfung
    const validPassword = await bcrypt.compare(password, user.rows[0].password);
    if (!validPassword) {
      return res
        .status(401)
        .json({ message: "Benutzername oder Passwort ist falsch" });
    }

    // Token generieren
    const token = jwt.sign({ id: user.rows[0].id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    // Token zurückgeben
    res.json({ token });
  } catch (error) {
    console.error("Login Fehler:", error);
    res.status(500).json({ message: "Serverfehler beim Einloggen" });
  }
});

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
