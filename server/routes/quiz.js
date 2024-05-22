// Route to get quiz questions for a specific book
import pool from "../config/db.js";

import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
  console.log("quiz listen");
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

router.post("/verify_answer", async (req, res) => {
  const { quiz_id, selected_answer } = req.body;
  if (!quiz_id || selected_answer == null) {
    // `selected_answer` könnte 0 sein, also prüfe auf null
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
