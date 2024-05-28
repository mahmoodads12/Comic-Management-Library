"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Confetti from "react-confetti";

// Die Animationen direkt aus dem öffentlichen Verzeichnis laden
const correctAnimationUrl = "/animations/correct.gif";
const wrongAnimationUrl = "/animations/wrong.gif";

const QuizPage = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizResults, setQuizResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false); // Konfetti Zustand
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/quiz?comic_id=4`
        );
        setQuestions(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching questions:", error);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleAnswerClick = (index) => {
    setSelectedAnswerIndex(index);
    setIsAnswerCorrect(null);
    setIsChecked(false);
  };

  const checkAnswer = async () => {
    if (selectedAnswerIndex === null) return;

    const question = questions[currentQuestion];
    const selectedAnswer = question[`answer${selectedAnswerIndex + 1}`];

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/quiz/verify_answer`,
        {
          quiz_id: question.id,
          selected_answer: selectedAnswer,
        }
      );
      const { correct } = res.data;
      setIsAnswerCorrect(correct);
      setQuizResults([...quizResults, correct]);
      setIsChecked(true);
      if (correct) {
        setShowConfetti(true); // Konfetti anzeigen
        setTimeout(() => {
          setShowConfetti(false); // Konfetti nach 2 Sekunden ausblenden
        }, 4500);
      }
    } catch (error) {
      console.error("Error verifying answer:", error);
    }
  };

  const nextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1);
    setSelectedAnswerIndex(null);
    setIsChecked(false);
    setIsAnswerCorrect(null);
  };

  if (loading) return <div>Loading...</div>;

  const question = questions[currentQuestion];
  const answers = [
    question.answer1,
    question.answer2,
    question.answer3,
    question.answer4,
  ].filter(Boolean);

  return (
    <div
      className="container mt-5"
      style={{
        backgroundColor: "#f0f8ff",
        borderRadius: "15px",
        padding: "20px",
      }}
    >
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-10 text-center">
          {currentQuestion < questions.length ? (
            <>
              <h1
                className="mb-4"
                style={{ fontSize: "2rem", color: "#4CAF50" }}
              >
                {question.question}
              </h1>
              <ul className="list-group">
                {answers.map((answer, index) => (
                  <li
                    key={index}
                    className="list-group-item"
                    style={{ borderRadius: "10px", margin: "5px 0" }}
                  >
                    <button
                      onClick={() => handleAnswerClick(index)}
                      className={`btn btn-block ${
                        selectedAnswerIndex === index
                          ? "btn-outline-primary"
                          : "btn-light"
                      }`}
                      style={{
                        fontSize: "1.5rem",
                        padding: "10px",
                        borderRadius: "10px",
                      }}
                    >
                      {answer}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                onClick={checkAnswer}
                className="btn btn-primary mt-3"
                style={{
                  fontSize: "1.5rem",
                  borderRadius: "10px",
                  backgroundColor: "#4CAF50",
                  borderColor: "#4CAF50",
                }}
              >
                Überprüfen
              </button>
              {isChecked && (
                <div className="mt-3">
                  {isAnswerCorrect ? (
                    <div>
                      {showConfetti && <Confetti />}

                      <img
                        src={correctAnimationUrl}
                        alt="Correct Answer"
                        style={{ height: "200px", width: "200px" }}
                      />
                      <p style={{ fontSize: "1.5rem", color: "#4CAF50" }}>
                        Richtig!
                      </p>
                      {currentQuestion < questions.length - 1 ? (
                        <button
                          onClick={nextQuestion}
                          className="btn btn-primary mt-3"
                          style={{ fontSize: "1.5rem", borderRadius: "10px" }}
                        >
                          Nächste Frage
                        </button>
                      ) : (
                        <p
                          className="mt-3"
                          style={{ fontSize: "1.5rem", color: "#4CAF50" }}
                        >
                          Super, du hast es heute geschafft!
                        </p>
                      )}
                    </div>
                  ) : (
                    <div>
                      <img
                        src={wrongAnimationUrl}
                        alt="Wrong Answer"
                        style={{ height: "200px", width: "200px" }}
                      />
                      <p style={{ fontSize: "1.5rem", color: "#FF0000" }}>
                        Falsch, versuche es nochmal!
                      </p>
                      <button
                        onClick={() => setIsChecked(false)}
                        className="btn btn-primary mt-3"
                        style={{ fontSize: "1.5rem", borderRadius: "10px" }}
                      >
                        Nochmal versuchen
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="mt-3">
              <h2 style={{ fontSize: "2rem", color: "#FF5722" }}>
                Quiz beendet
              </h2>
              <p style={{ fontSize: "1.5rem" }}>
                Ihre Ergebnisse:{" "}
                {quizResults.filter((result) => result === true).length} /{" "}
                {questions.length}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
