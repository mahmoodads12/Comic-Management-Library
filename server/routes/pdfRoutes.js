import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import PdfConverter from "../PdfConverter.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("pdf"), async (req, res) => {
  const pdfPath = req.file.path;
  const outputFolder = path.join("output_images", req.file.filename);

  const converter = new PdfConverter(pdfPath, outputFolder);

  try {
    const result = await converter.convert();
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

router.get("/images/:folder", (req, res) => {
  const folder = req.params.folder;
  const folderPath = path.join("output_images", folder);

  fs.readdir(folderPath, (err, files) => {
    if (err) {
      return res.status(500).send({ error: "Failed to read image files" });
    }

    const imageUrls = files.map((file) => `/images/${folder}/${file}`);
    res.json(imageUrls);
  });
});

// Serve the images statically
router.use("/images", express.static(path.join("output_images")));

export default router;
