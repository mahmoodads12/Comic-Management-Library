"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

const QuizPage = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizResults, setQuizResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(null);

  // Funktion zum Laden der Fragen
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

  // Funktion zum Überprüfen der Antwort
  const verifyAnswer = async (answerIndex) => {
    const quizId = questions[currentQuestion].id;
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/quiz/verify_answer`,
        {
          quiz_id: quizId,
          selected_answer: answerIndex + 1, // assuming your backend expects 1-based index
        }
      );
      const { correct } = res.data;
      setIsAnswerCorrect(correct);
      setQuizResults([...quizResults, correct]);
    } catch (error) {
      console.error("Error verifying answer:", error);
    }
  };

  // Funktion zum Handhaben des Klicks auf eine Antwort
  const handleAnswerClick = (index) => {
    setSelectedAnswerIndex(index); // Markiere nur die ausgewählte Antwort
    setIsAnswerCorrect(null); // Zurücksetzen, wenn eine neue Antwort ausgewählt wird
  };

  const checkAnswer = async () => {
    if (selectedAnswerIndex === null) return; // Prüfe, ob eine Antwort ausgewählt wurde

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
      setCurrentQuestion(currentQuestion + 1); // Nächste Frage nach der Überprüfung
    } catch (error) {
      console.error("Error verifying answer:", error);
    }
  };

  if (loading) return <div>Loading...</div>;

  if (currentQuestion >= questions.length) {
    return (
      <div>
        Quiz beendet! Hier sind deine Ergebnisse:
        {quizResults.map((result, index) => (
          <div key={index}>
            Frage {index + 1}: {result ? "Richtig" : "Falsch"}
          </div>
        ))}
      </div>
    );
  }

  const question = questions[currentQuestion];
  const answers = [
    question.answer1,
    question.answer2,
    question.answer3,
    question.answer4,
  ].filter(Boolean);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-6 col-md-8 col-sm-10">
          <h1 className="mb-4 text-center">{question.question}</h1>
          <ul className="list-group">
            {answers.map((answer, index) => (
              <li key={index} className="list-group-item">
                <button
                  onClick={() => handleAnswerClick(index)}
                  className={`btn btn-block ${
                    selectedAnswerIndex === index
                      ? "btn-outline-primary"
                      : "btn-light"
                  }`}
                >
                  {answer}
                </button>
              </li>
            ))}
          </ul>
          <button onClick={checkAnswer} className="btn btn-primary mt-3">
            Check
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
