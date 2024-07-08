import express from "express";
import pool from "../config/db.js"; // Stelle sicher, dass dieser Import korrekt ist und deine Datenbankverbindung konfiguriert

const router = express.Router();

// Route zum Abrufen von Quizfragen für ein bestimmtes Comic
router.get("/", async (req, res) => {
  console.log("Quiz listen");
  const comicId = req.query.comic_id;
  if (!comicId) {
    return res.status(400).send("Comic ID is required");
  }

  try {
    const { rows } = await pool.query(
      "SELECT id, question, answer1, answer2, answer3, answer4, correct_answer, correct_nr FROM quiz WHERE comic_id = $1",
      [comicId]
    );
    if (rows.length === 0) {
      return res.status(404).send("No quizzes found for this comic");
    }
    console.log(rows);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// Route zum Hinzufügen eines neuen Quiz
router.post("/", async (req, res) => {
  const {
    comic_id,
    question,
    answer1,
    answer2,
    answer3,
    answer4,
    correct_answer,
    correct_nr,
  } = req.body;

  if (
    !comic_id ||
    !question ||
    !answer1 ||
    !answer2 ||
    !answer3 ||
    !answer4 ||
    !correct_answer ||
    correct_nr == null
  ) {
    return res.status(400).send("All fields are required");
  }

  try {
    const result = await pool.query(
      "INSERT INTO quiz (comic_id, question, answer1, answer2, answer3, answer4, correct_answer, correct_nr) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id",
      [
        comic_id,
        question,
        answer1,
        answer2,
        answer3,
        answer4,
        correct_answer,
        correct_nr,
      ]
    );
    res.status(201).json({ id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// Route zum Überprüfen einer Antwort
router.post("/verify_answer", async (req, res) => {
  const { quiz_id, selected_answer } = req.body;
  if (!quiz_id || selected_answer == null) {
    return res.status(400).send("Quiz ID and selected answer are required");
  }

  try {
    const { rows } = await pool.query(
      "SELECT correct_answer FROM quiz WHERE id = $1",
      [quiz_id]
    );
    if (rows.length === 0) {
      return res.status(404).send("Quiz not found");
    }
    const correct = rows[0].correct_answer === selected_answer;
    res.json({ correct });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

export default router;
