"use client";
import React, { useState, useEffect } from "react";
import { Button, Container, Row, Col, Form, Modal } from "react-bootstrap";
import { Card, Typography, IconButton } from "@mui/material";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import StopCircleOutlineIcon from "@mui/icons-material/StopCircleOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

// Pomodoro-Komponente
const Pomodoro = () => {
  // Standardaufgaben
  const defaultTasks = [
    {
      text: "Watch Course Figma",
      description: "Complete math homework assignment.",
      completed: false,
      bgColor: "#FFFFFF",
    },
    {
      text: "Read book",
      description: "Read 20 pages of 'Atomic Habits'.",
      completed: false,
      bgColor: "#FFFFFF",
    },
  ];

  // State-Variablen
  const [bgColor, setBgColor] = useState("#FFBBDA"); // Standardfarbe für Hintergrund
  const [time, setTime] = useState(1500); // Standard auf 25 Minuten gesetzt
  const [isActive, setIsActive] = useState(false); // Timer-Status (aktiv/inaktiv)
  const [tasks, setTasks] = useState(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    return storedTasks || defaultTasks; // Aufgabenliste (gespeichert oder Standard)
  });
  const [newTask, setNewTask] = useState(""); // Neue Aufgabe
  const [newTaskDescription, setNewTaskDescription] = useState(""); // Beschreibung der neuen Aufgabe
  const [showModal, setShowModal] = useState(false); // Status des Modals zur Aufgabenerstellung
  const [taskBgColor, setTaskBgColor] = useState("#FFFFFF"); // Hintergrundfarbe der neuen Aufgabe

  // Lädt gespeicherte Aufgaben aus localStorage beim ersten Rendern
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks) {
      console.log("Tasks sind : ", storedTasks);
      setTasks(storedTasks);
    }
  }, []);

  // Speichert Aufgaben in localStorage, wenn sich die Aufgabenliste ändert
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Timer-Intervall zur Aktualisierung der Zeit, wenn der Timer aktiv ist
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setTime((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
      }, 1000);
    } else if (!isActive && time !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  // Setzt die Hintergrundfarbe und Timerzeit
  const handleBgColorChange = (color, seconds) => {
    setBgColor(color);
    setTime(seconds);
    setIsActive(true);
  };

  // Formatiert die Zeit in Minuten und Sekunden
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Startet oder stoppt den Timer
  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  // Fügt eine neue Aufgabe zur Aufgabenliste hinzu
  const handleAddTask = () => {
    if (newTask.trim() !== "") {
      setTasks([
        ...tasks,
        {
          text: newTask,
          description: newTaskDescription,
          completed: false,
          bgColor: taskBgColor,
        },
      ]);
      setNewTask("");
      setNewTaskDescription(""); // Beschreibung nach dem Hinzufügen zurücksetzen
    }
    setShowModal(false);
  };

  // Markiert eine Aufgabe als erledigt oder unerledigt
  const handleCompleteTask = (index) => {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Öffnet und schließt das Modal zur Aufgabenerstellung
  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  // Farben für Aufgaben-Hintergründe
  const colors = [
    { color: "#5CE3B1" },
    { color: "#7BDBFF" },
    { color: "#FF9083" },
    { color: "#CFA8FF" },
  ];

  return (
    <Container
      fluid
      style={{
        backgroundColor: bgColor,
        minHeight: "100vh",
        paddingTop: "20px",
      }}
    >
      {/* Timer-Steuerung */}
      <Row className="justify-content-center mt-3">
        <Col xs="auto">
          <Button
            variant="outline-danger"
            size="lg"
            className="m-2"
            onClick={() => handleBgColorChange("#FFBBDA", 1500)}
          >
            pomodoro
          </Button>
          <Button
            variant="outline-success"
            size="lg"
            className="m-2"
            onClick={() => handleBgColorChange("#D2FFDE", 300)}
          >
            Short Break
          </Button>
          <Button
            variant="outline-primary"
            size="lg"
            className="m-2"
            onClick={() => handleBgColorChange("#ECF3FF", 900)}
          >
            Long Break
          </Button>
        </Col>
      </Row>
      {/* Timer-Anzeige */}
      <Row className="justify-content-center my-5">
        <Col xs="auto" className="text-center">
          <Typography
            variant="h1"
            component="div"
            style={{ color: "#FF6666", fontSize: "4rem" }}
          >
            {formatTime(time)}
          </Typography>
          {isActive ? (
            <StopCircleOutlineIcon
              style={{ fontSize: 50, color: "#FF6666", cursor: "pointer" }}
              onClick={toggleTimer}
            />
          ) : (
            <PlayCircleOutlineIcon
              style={{ fontSize: 50, color: "#FF6666", cursor: "pointer" }}
              onClick={toggleTimer}
            />
          )}
        </Col>
      </Row>
      {/* Aufgabenliste */}
      <Row className="justify-content-center">
        <Col
          xs={12}
          md={8}
          className="d-flex flex-column "
          style={{ width: "40%" }}
        >
          {tasks.map((task, index) => (
            <Card
              className="my-3 p-3 rounded"
              key={index}
              style={{
                backgroundColor: task.completed ? "#d3ffd3" : task.bgColor,
              }}
            >
              <Row className="align-items-center justify-content-between">
                <Col xs="auto" className="text-start">
                  <Typography
                    variant="h6"
                    style={{
                      textDecoration: task.completed ? "line-through" : "none",
                    }}
                  >
                    <div>{task.text}</div>
                    <div style={{ opacity: 0.4 }}>{task.description}</div>
                  </Typography>
                </Col>
                <Col xs="auto">
                  <IconButton
                    color="primary"
                    onClick={() => handleCompleteTask(index)}
                  >
                    <CheckCircleOutlineIcon />
                  </IconButton>
                </Col>
              </Row>
            </Card>
          ))}
          <Button
            variant="success"
            size="lg"
            onClick={handleShowModal}
            className="align-self-center"
          >
            + neue Aufgabe
          </Button>
        </Col>
      </Row>

      {/* Modal zur Aufgabenerstellung */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title style={{ marginLeft: "38%;" }}>
            <div className="d-flex justify-content-center">
              <img src="/images/Rainbow.png" />
            </div>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Titel</Form.Label>
            <Form.Control
              type="text"
              placeholder="Watch Course Figma"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Beschreibung</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Complete math homework assignment."
              onChange={(e) => setNewTaskDescription(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer className="d-flex justify-content-between align-items-center">
          <div className="d-flex">
            {colors.map((colorOption, index) => (
              <div
                key={index}
                onClick={() => setTaskBgColor(colorOption.color)}
                style={{
                  backgroundColor: colorOption.color,
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  marginRight: "10px",
                  border:
                    taskBgColor === colorOption.color
                      ? "3px solid #FADBDA"
                      : "none",
                }}
              ></div>
            ))}
          </div>
          <div>
            <Button variant="primary" onClick={handleAddTask}>
              hinzufügen
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Pomodoro;
