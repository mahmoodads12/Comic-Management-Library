import express from "express";
import pool from "../config/db.js";
import authenticateToken from "../middlewares/auth.js";
import checkAdmin from "../middlewares/admin.js";
import axios from "axios";
import path from "path";
import fs from "fs";
import multer from "multer";
import { fileURLToPath } from "url";
import { dirname } from "path";

const router = express.Router();

// Erhalte den aktuellen Dateinamen und Verzeichnisnamen
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Konfiguriere den Speicher für Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Lege das Zielverzeichnis für die hochgeladenen Dateien fest
    const dest = path.join(__dirname, "../public/uploads");
    fs.mkdirSync(dest, { recursive: true });
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    // Lege den Dateinamen vorläufig fest, um Kollisionen zu vermeiden
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Initialisiere Multer mit der Speicheroption
const upload = multer({ storage });

// Route zum Hinzufügen eines Comics
router.post(
  "/add-comic",
  upload.fields([{ name: "img_file" }, { name: "pdf_file" }]),
  async (req, res) => {
    const { title, author, category, description, published_date } = req.body;
    const imgFile = req.files.img_file[0];
    const pdfFile = req.files.pdf_file[0];

    try {
      // Füge den neuen Comic in die Datenbank ein
      const result = await pool.query(
        "INSERT INTO Comics (title, author, category, description, img_url, pdf_url, published_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id",
        [
          title,
          author,
          category,
          description,
          imgFile.filename,
          pdfFile.filename,
          published_date,
        ]
      );

      const comicId = result.rows[0].id;
      const currentDate = new Date().toISOString().split("T")[0];
      const baseFolder = path.resolve(
        __dirname,
        `../public/content/${comicId}`
      );
      const posterFolder = path.join(baseFolder, "poster");
      const pdfFolder = path.join(baseFolder, "pdf");

      const newImgFileName = `poster_${currentDate}${path.extname(
        imgFile.originalname
      )}`;
      const newPdfFileName = `file_${currentDate}${path.extname(
        pdfFile.originalname
      )}`;

      const newImgFilePath = path.join(posterFolder, newImgFileName);
      const newPdfFilePath = path.join(pdfFolder, newPdfFileName);

      // Create the directories if they don't exist
      fs.mkdirSync(posterFolder, { recursive: true });
      fs.mkdirSync(pdfFolder, { recursive: true });

      // Move the uploaded files to the correct directory
      fs.renameSync(imgFile.path, newImgFilePath);
      fs.renameSync(pdfFile.path, newPdfFilePath);

      console.log(`Poster Path: ${newImgFilePath}`);
      console.log(`PDF Path: ${newPdfFilePath}`);

      // Aktualisieren der Datenbankeinträge mit dem neuen Dateinamen
      await pool.query(
        "UPDATE Comics SET img_url = $1, pdf_url = $2 WHERE id = $3",
        [
          newImgFileName, // Nur den Dateinamen speichern
          newPdfFileName, // Nur den Dateinamen speichern
          comicId,
        ]
      );

      // Sende eine POST-Anfrage an den Python-Server zur Verarbeitung der PDF-Datei
      try {
        const response = await axios.post("http://localhost:5000/upload", {
          pdf_path: newPdfFilePath,
          output_folder: pdfFolder,
        });

        if (response.status === 200) {
          res
            .status(201)
            .json({ comicId, message: "Comic and PDF conversion successful" });
        } else {
          throw new Error("PDF conversion failed");
        }
      } catch (conversionError) {
        console.error("PDF conversion error:", conversionError);
        res.status(500).json({ error: conversionError.message });
      }
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ error: err.message });
    }
  }
);

// Route zum Bearbeiten eines Comics
router.put(
  "/edit-comic/:id",
  upload.fields([{ name: "img_file" }, { name: "pdf_file" }]),
  async (req, res) => {
    const { id } = req.params;
    const { title, author, category, description, published_date } = req.body;
    const imgFile = req.files.img_file ? req.files.img_file[0] : null;
    const pdfFile = req.files.pdf_file ? req.files.pdf_file[0] : null;

    try {
      const updateFields = [
        title,
        author,
        category,
        description,
        published_date,
        id,
      ];
      let query =
        "UPDATE Comics SET title = $1, author = $2, category = $3, description = $4, published_date = $5 WHERE id = $6";

      const currentDate = new Date().toISOString().split("T")[0];
      const baseFolder = path.resolve(__dirname, `../public/content/${id}`);
      const posterFolder = path.join(baseFolder, "poster");
      const pdfFolder = path.join(baseFolder, "pdf");

      if (imgFile) {
        const newImgFileName = `poster_${currentDate}${path.extname(
          imgFile.originalname
        )}`;
        const newImgFilePath = path.join(posterFolder, newImgFileName);

        // Create the directory if it doesn't exist
        fs.mkdirSync(posterFolder, { recursive: true });
        // Move the uploaded file to the correct directory
        fs.renameSync(imgFile.path, newImgFilePath);

        // Update the query and fields
        query = query.replace(
          "published_date = $5 WHERE id = $6",
          "img_url = $7, published_date = $5 WHERE id = $6"
        );
        updateFields.splice(5, 0, newImgFileName); // Nur den Dateinamen speichern
      }
      if (pdfFile) {
        const newPdfFileName = `file_${currentDate}${path.extname(
          pdfFile.originalname
        )}`;
        const newPdfFilePath = path.join(pdfFolder, newPdfFileName);

        // Create the directory if it doesn't exist
        fs.mkdirSync(pdfFolder, { recursive: true });
        // Move the uploaded file to the correct directory
        fs.renameSync(pdfFile.path, newPdfFilePath);

        // Update the query and fields
        query = query.replace(
          "published_date = $5 WHERE id = $6",
          "pdf_url = $7, published_date = $5 WHERE id = $6"
        );
        updateFields.splice(5, 0, newPdfFileName); // Nur den Dateinamen speichern
      }

      await pool.query(query, updateFields);
      res.status(200).json({ message: "Comic updated successfully" });
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ error: err.message });
    }
  }
);

// Route zum Löschen eines Comics
router.delete(
  "/delete-comic/:id",
  authenticateToken,
  checkAdmin,
  async (req, res) => {
    const { id } = req.params;

    try {
      // Lösche den Comic aus der Datenbank
      await pool.query("DELETE FROM Comics WHERE id = $1", [id]);

      // Lösche die zugehörigen Dateien vom Server
      const baseFolder = path.resolve(__dirname, `../public/content/${id}`);
      const posterFolder = path.join(baseFolder, "poster");
      const pdfFolder = path.join(baseFolder, "pdf");

      // Lösche die Verzeichnisse und deren Inhalt rekursiv
      fs.rmSync(baseFolder, { recursive: true, force: true });

      res.status(200).json({ message: "Comic deleted successfully" });
    } catch (err) {
      console.error("Error deleting comic:", err);
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;
