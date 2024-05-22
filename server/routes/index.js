import express from "express";
const router = express.Router();

// Beispiel für eine Startseite oder andere allgemeine Routen
router.get("/", (req, res) => {
  res.send("Welcome to the Comics API!");
});

export default router;
