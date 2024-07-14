"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  CircularProgress,
  TextField,
} from "@mui/material";

const AdminQuizTools = ({ comicId }) => {
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [form, setForm] = useState({
    question: "",
    answer1: "",
    answer2: "",
    answer3: "",
    answer4: "",
    correct_answer: "",
    correct_nr: "", // Changed to empty string
  });
  const [spinner, setSpinner] = useState(false);

  useEffect(() => {
    const fetchQuizQuestions = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/quiz?comic_id=${comicId}`
        );
        setQuizQuestions(response.data);
      } catch (error) {
        console.error(
          "Error fetching quiz questions:",
          error.response ? error.response.data : error.message
        );
      }
    };
    fetchQuizQuestions();
  }, [comicId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSpinner(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/quiz`,
        { ...form, comic_id: comicId }
      );
      setQuizQuestions([...quizQuestions, response.data]);
      setForm({
        question: "",
        answer1: "",
        answer2: "",
        answer3: "",
        answer4: "",
        correct_answer: "",
        correct_nr: "", // Changed to empty string
      });
      setSpinner(false);
    } catch (error) {
      console.error(
        "Error adding quiz question:",
        error.response ? error.response.data : error.message
      );
      setSpinner(false);
    }
  };

  return (
    <Container maxWidth="md" style={{ marginTop: "2rem" }}>
      <Box display="flex" flexDirection="column" alignItems="center">
        <Typography variant="h4" gutterBottom>
          Add a New Quiz Question
        </Typography>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Question"
                name="question"
                value={form.question}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Answer 1"
                name="answer1"
                value={form.answer1}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Answer 2"
                name="answer2"
                value={form.answer2}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Answer 3"
                name="answer3"
                value={form.answer3}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Answer 4"
                name="answer4"
                value={form.answer4}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Correct Answer"
                name="correct_answer"
                value={form.correct_answer}
                onChange={handleChange}
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Correct Answer Number"
                name="correct_nr"
                value={form.correct_nr}
                onChange={handleChange}
                type="number"
                fullWidth
                required
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={spinner}
              >
                {spinner ? <CircularProgress size={24} /> : "Add Question"}
              </Button>
            </Grid>
          </Grid>
        </form>
        <Box mt={4} width="100%">
          <Typography variant="h5" gutterBottom>
            Existing Quiz Questions
          </Typography>
          {quizQuestions.map((question) => (
            <Box key={question.id} mb={2} p={2} border="1px solid #ccc">
              <Typography variant="body1">
                <strong>Question:</strong> {question.question}
              </Typography>
              <Typography variant="body2">
                <strong>Answers:</strong> {question.answer1}, {question.answer2}
                , {question.answer3}, {question.answer4}
              </Typography>
              <Typography variant="body2">
                <strong>Correct Answer:</strong> {question.correct_answer}
              </Typography>
              <Typography variant="body2">
                <strong>Correct Answer Number:</strong> {question.correct_nr}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
};

export default AdminQuizTools;
