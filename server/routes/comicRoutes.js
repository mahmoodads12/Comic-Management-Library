import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";
import pool from "../config/db.js"; // Importieren Sie die Datenbankverbindung

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Route zum Abrufen der Comic-Bilder und des Titels
router.get("/comic-images/:comicId", async (req, res) => {
  const { comicId } = req.params;
  const imagesDirectory = path.resolve(
    __dirname,
    `../public/content/${comicId}/pdf/img`
  );

  try {
    // Abrufen des Titels aus der Datenbank
    const result = await pool.query(
      "SELECT title FROM public.comics WHERE id = $1",
      [comicId]
    );
    const title = result.rows[0]?.title;

    if (!title) {
      return res.status(404).json({ error: "Comic not found" });
    }

    // Überprüfen, ob das Verzeichnis existiert
    if (!fs.existsSync(imagesDirectory)) {
      return res.status(404).json({ error: "Images not found" });
    }

    // Lesen der Dateien im Verzeichnis
    fs.readdir(imagesDirectory, (err, files) => {
      if (err) {
        return res.status(500).json({ error: "Failed to read image files" });
      }

      // Bilder in Base64 kodieren und zurückgeben
      const imagePromises = files.map((file) => {
        const filePath = path.join(imagesDirectory, file);
        return new Promise((resolve, reject) => {
          fs.readFile(filePath, (err, data) => {
            if (err) {
              return reject(err);
            }
            const base64Image = `data:image/png;base64,${data.toString(
              "base64"
            )}`;
            resolve(base64Image);
          });
        });
      });

      Promise.all(imagePromises)
        .then((images) => res.json({ title, images }))
        .catch((err) =>
          res.status(500).json({ error: "Failed to encode images" })
        );
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
