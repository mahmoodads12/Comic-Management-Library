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

// Funktion zum Überprüfen und Erstellen eines neuen Dateinamens, falls die Datei bereits existiert
const getNewFileName = (folder, originalName, comicId) => {
  const ext = path.extname(originalName);
  const baseName = path.basename(originalName, ext);
  const newFileName = path.join(folder, `${baseName}${ext}`);
  const newFileNameWithId = path.join(folder, `${baseName}_${comicId}${ext}`);

  if (fs.existsSync(newFileName)) {
    return newFileNameWithId;
  }
  return newFileName;
};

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
      const uploadsFolder = path.resolve(__dirname, "../public/uploads");
      const outputFolder = path.resolve(__dirname, "../public/images/content");
      const newImgFileNameInUploads = `${comicId}_${currentDate}${path.extname(
        imgFile.originalname
      )}`;
      const newPdfFileNameInUploads = `${comicId}_${currentDate}${path.extname(
        pdfFile.originalname
      )}`;

      const newImgFilePathInUploads = path.join(
        uploadsFolder,
        newImgFileNameInUploads
      );
      const newPdfFilePathInUploads = path.join(
        uploadsFolder,
        newPdfFileNameInUploads
      );
      const newImgFilePathInContent = getNewFileName(
        outputFolder,
        `${title}.png`,
        comicId
      );
      const newPdfFilePathInContent = getNewFileName(
        outputFolder,
        `${title}.pdf`,
        comicId
      );

      // Erstellen des Verzeichnisses, falls es nicht existiert
      fs.mkdirSync(outputFolder, { recursive: true });

      // Kopieren und Umbenennen der hochgeladenen Dateien in uploads Verzeichnis
      fs.copyFileSync(imgFile.path, newImgFilePathInUploads);
      fs.copyFileSync(pdfFile.path, newPdfFilePathInUploads);

      // Kopieren und Umbenennen der hochgeladenen Dateien in images/content Verzeichnis
      fs.copyFileSync(imgFile.path, newImgFilePathInContent);
      fs.copyFileSync(pdfFile.path, newPdfFilePathInContent);

      console.log(`Uploads Image Path: ${newImgFilePathInUploads}`);
      console.log(`Uploads PDF Path: ${newPdfFilePathInUploads}`);
      console.log(`Content Image Path: ${newImgFilePathInContent}`);
      console.log(`Content PDF Path: ${newPdfFilePathInContent}`);

      // Aktualisieren der Datenbankeinträge mit dem neuen Dateinamen
      await pool.query(
        "UPDATE Comics SET img_url = $1, pdf_url = $2 WHERE id = $3",
        [
          path.basename(newImgFilePathInContent),
          path.basename(newPdfFilePathInContent),
          comicId,
        ]
      );

      // Sende eine POST-Anfrage an den Python-Server zur Verarbeitung der PDF-Datei
      try {
        const response = await axios.post("http://localhost:5000/upload", {
          pdf_path: newPdfFilePathInContent,
          output_folder: outputFolder,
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
      const uploadsFolder = path.resolve(__dirname, "../public/uploads");
      const outputFolder = path.resolve(__dirname, "../public/images/content");

      if (imgFile) {
        const newImgFileNameInUploads = `${id}_${currentDate}${path.extname(
          imgFile.originalname
        )}`;
        const newImgFilePathInUploads = path.join(
          uploadsFolder,
          newImgFileNameInUploads
        );
        const newImgFilePathInContent = getNewFileName(
          outputFolder,
          `${title}.png`,
          id
        );
        // Erstellen des Verzeichnisses, falls es nicht existiert
        fs.mkdirSync(outputFolder, { recursive: true });
        // Kopieren und Umbenennen der hochgeladenen Datei in uploads Verzeichnis
        fs.copyFileSync(imgFile.path, newImgFilePathInUploads);
        // Kopieren und Umbenennen der hochgeladenen Datei in images/content Verzeichnis
        fs.copyFileSync(imgFile.path, newImgFilePathInContent);

        // Aktualisieren der Abfrage und der Felder
        query = query.replace(
          "published_date = $5 WHERE id = $6",
          "img_url = $7, published_date = $5 WHERE id = $6"
        );
        updateFields.splice(5, 0, path.basename(newImgFilePathInContent));
      }
      if (pdfFile) {
        const newPdfFileNameInUploads = `${id}_${currentDate}${path.extname(
          pdfFile.originalname
        )}`;
        const newPdfFilePathInUploads = path.join(
          uploadsFolder,
          newPdfFileNameInUploads
        );
        const newPdfFilePathInContent = getNewFileName(
          outputFolder,
          `${title}.pdf`,
          id
        );
        // Kopieren und Umbenennen der hochgeladenen Datei in uploads Verzeichnis
        fs.copyFileSync(pdfFile.path, newPdfFilePathInUploads);
        // Kopieren und Umbenennen der hochgeladenen Datei in images/content Verzeichnis
        fs.copyFileSync(pdfFile.path, newPdfFilePathInContent);

        // Aktualisieren der Abfrage und der Felder
        query = query.replace(
          "published_date = $5 WHERE id = $6",
          "pdf_url = $7, published_date = $5 WHERE id = $6"
        );
        updateFields.splice(5, 0, path.basename(newPdfFilePathInContent));
      }

      await pool.query(query, updateFields);
      res.status(200).json({ message: "Comic updated successfully" });
    } catch (err) {
      console.error("Database error:", err);
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;
