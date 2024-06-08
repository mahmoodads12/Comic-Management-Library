import express from "express";
import pool from "../config/db.js";
import authenticateToken from "../middlewares/auth.js";
import checkAdmin from "../middlewares/admin.js";
import axios from "axios";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { dirname } from "path";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Route to add a comic
router.post("/add-comic", async (req, res) => {
  const {
    title,
    author,
    category,
    description,
    img_url,
    pdf_url,
    published_date,
  } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO Comics (title, author, category, description, img_url, pdf_url, published_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id",
      [title, author, category, description, img_url, pdf_url, published_date]
    );

    // After successfully inserting the comic into the database
    const comicId = result.rows[0].id;
    const pdfPath = path.resolve(__dirname, "../public/pdfs", pdf_url);
    const outputFolder = path.resolve(
      __dirname,
      "../public/images/content",
      comicId.toString()
    );

    console.log(`PDF Path: ${pdfPath}`);
    console.log(`Output Folder: ${outputFolder}`);

    // Send POST request to Python server
    try {
      const response = await axios.post("http://localhost:5000/upload", {
        pdf_path: pdfPath,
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
});

// Route to edit a comic
router.put("/edit-comic/:id", async (req, res) => {
  const { id } = req.params;
  const {
    title,
    author,
    category,
    description,
    img_url,
    pdf_url,
    published_date,
  } = req.body;
  try {
    await pool.query(
      "UPDATE Comics SET title = $1, author = $2, category = $3, description = $4, img_url = $5, pdf_url = $6, published_date = $7 WHERE id = $8",
      [
        title,
        author,
        category,
        description,
        img_url,
        pdf_url,
        published_date,
        id,
      ]
    );
    res.status(200).json({ message: "Comic updated successfully" });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: err.message });
  }
});

router.delete("/delete-comic/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM Comics WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Comic not found" });
    }

    // Delete the associated images if the folder exists
    const outputFolder = path.resolve(
      __dirname,
      "../public/images/content",
      id.toString()
    );

    if (fs.existsSync(outputFolder)) {
      fs.rmSync(outputFolder, { recursive: true, force: true });
    }

    res.status(200).json({ message: "Comic deleted successfully" });
  } catch (err) {
    console.error("Database error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
