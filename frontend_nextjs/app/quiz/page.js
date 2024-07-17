"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation"; // Importiere den Hook
import "bootstrap/dist/css/bootstrap.min.css";
import Confetti from "react-confetti";

// Die Animationen direkt aus dem öffentlichen Verzeichnis laden
const correctAnimationUrl = "/animations/correct.gif";
const wrongAnimationUrl = "/animations/wrong.gif";

// Farbcodes als Variablen
const primaryColor = "#A3B9E4"; // Helles Blau
const primaryColor2 = "#A4D4AE"; // Helles Grün
const secondaryColor = "#F0F0F0"; // Helles Grau
const correctAnswerColor = "#B60071"; // Frühlingsgrün
const wrongAnswerColor = "#E74C3C"; // Helles Rot

const QuizPage = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizResults, setQuizResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false); // Konfetti Zustand

  const searchParams = useSearchParams(); // Verwende den Hook, um die Suchparameter zu bekommen
  const comic_id = searchParams.get("comic_id"); // comic_id aus den Suchparametern extrahieren

  // Daten von der Datenbank abrufen
  useEffect(() => {
    const fetchQuestions = async () => {
      if (!comic_id) return; // Warten, bis comic_id verfügbar ist

      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/quiz?comic_id=${comic_id}`
        );
        if (res.data.length === 0) {
          setQuestions(null); // Setze auf null, wenn keine Fragen vorhanden sind
        } else {
          setQuestions(res.data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching questions:", error);
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [comic_id]);

  // Zum aktuellen Antwort klicken
  const handleAnswerClick = (index) => {
    setSelectedAnswerIndex(index);
    setIsAnswerCorrect(null);
    setIsChecked(false);
  };

  // Die Antwort überprüfen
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
          setShowConfetti(false); // Konfetti nach 4,5 Sekunden ausblenden
        }, 4500);
      }
    } catch (error) {
      console.error("Error verifying answer:", error);
    }
  };

  // Zur nächsten Frage wechseln
  const nextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1);
    setSelectedAnswerIndex(null);
    setIsChecked(false);
    setIsAnswerCorrect(null);
  };

  useEffect(() => {
    // Setze das Hintergrundbild auf das body-Element
    document.body.style.backgroundImage = "url('Quiz.png')";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";

    // Aufräumen, wenn die Komponente unmountet wird
    return () => {
      document.body.style.backgroundImage = "";
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  if (questions === null || questions.length === 0)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div
          className=" fs-2"
          style={{
            borderRadius: "10px",
            backgroundColor: correctAnswerColor,
            color: "white",
          }}
        >
          Keine Comics gefunden.
        </div>
      </div>
    );

  const question = questions[currentQuestion];
  const answers = [
    question?.answer1,
    question?.answer2,
    question?.answer3,
    question?.answer4,
  ].filter(Boolean);

  return (
    <div
      className="container mt-5"
      style={{
        backgroundColor: "rgba(240, 240, 240, 0.8)", // Helles Grau mit Transparenz
        borderRadius: "15px",
        padding: "20px",
        color: "#FFFFFF", // Weiß für Textfarbe
      }}
    >
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-10 text-center">
          {currentQuestion < questions.length ? (
            <>
              <h1
                className="mb-4"
                style={{ fontSize: "2rem", color: "#EB5B00" }} // Weiß für Überschrift
              >
                {question.question}
              </h1>
              <ul className="list-group" style={{ backgroundColor: "#A3B9E4" }}>
                {answers.map((answer, index) => (
                  <li
                    key={index}
                    className="list-group-item"
                    style={{
                      borderRadius: "10px",
                      margin: "5px 0",
                      padding: 0, // Kein Padding für das Listenelement
                    }}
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
                        backgroundColor:
                          selectedAnswerIndex === index
                            ? correctAnswerColor
                            : "#A3B9E4", // Helles Grün für ausgewählte Antwort
                        borderColor:
                          selectedAnswerIndex === index
                            ? correctAnswerColor
                            : "#A3B9E4",
                        color:
                          selectedAnswerIndex === index
                            ? "#FFF"
                            : secondaryColor, // Weiß für Text in ausgewählter Antwort, Helles Grau sonst
                        width: "100%", // Volle Breite des Listenelements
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
                  backgroundColor: primaryColor, // Helles Blau für den Überprüfen-Button
                  borderColor: primaryColor,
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
                          style={{
                            fontSize: "1.5rem",
                            borderRadius: "10px",
                            backgroundColor: primaryColor, // Helles Blau für den Nächste Frage-Button
                            borderColor: primaryColor,
                            color: "#FFF",
                          }}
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
                        style={{
                          fontSize: "1.5rem",
                          borderRadius: "10px",
                          backgroundColor: wrongAnswerColor, // Helles Rot für den Nochmal versuchen-Button
                          borderColor: wrongAnswerColor,
                          color: "#FFF",
                        }}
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
