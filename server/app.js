// Express Framework importieren, um eine Webanwendung zu erstellen
import express from "express";
// Dotenv importieren, um Umgebungsvariablen aus einer .env Datei zu laden
import dotenv from "dotenv";
// Cookie-Parser importieren, um Cookies zu lesen und zu setzen
import cookieParser from "cookie-parser";
// CORS importieren, um Cross-Origin Resource Sharing zu ermöglichen
import cors from "cors";
// Path und fileURLToPath importieren, um mit Dateipfaden zu arbeiten
import path from "path";
import { fileURLToPath } from "url";
import bodyparser from "body-parser";
// Routen importieren
import indexRouter from "./routes/index.js";
import usersRouter from "./routes/users.js";
import comicsRouter from "./routes/comics.js";
import favoritesRouter from "./routes/favorites.js";
import categoriesRouter from "./routes/categories.js";
import searchRouter from "./routes/searchRouter.js";
import adminRouter from "./routes/admin.js";
import bodyParser from "body-parser";
import quizRouter from "./routes/quiz.js";
import pdfRouter from "./routes/pdfRoutes.js"; // Neue PDF-Routen importieren
import comicRoutes from "./routes/comicRoutes.js";
// Konfiguration aus .env Datei laden
dotenv.config();

// Den Dateinamen der aktuellen Datei ermitteln
const __filename = fileURLToPath(import.meta.url);

// Das aktuelle Verzeichnis ermitteln
const __dirname = path.resolve(); // Zum Umgang mit ESM-Modulen

const app = express(); // Eine Express-Anwendung erstellen
app.use(express.json()); // Middleware, um JSON-Daten zu verarbeiten
app.use(cookieParser()); // Middleware, um Cookies zu verarbeiten
app.use(
  cors({
    origin: "http://localhost:3000", // Ersetzen Sie dies durch die URL Ihrer Next.js-App
    credentials: true, // Cookies von der Frontend-Domain zulassen
  })
);
app.use(bodyParser.json());

// Statische Dateien bedienen
app.use("/public", express.static(path.join(__dirname, "public")));

// Routen verwenden
app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/comics", comicsRouter);
app.use("/favorites", favoritesRouter);
app.use("/categories", categoriesRouter);
app.use("/search", searchRouter);
app.use("/admin", adminRouter);
app.use("/quiz", quizRouter);
app.use("/pdf", pdfRouter); // Neue PDF-Routen hinzufügen
app.use("/api", comicRoutes); // Neue Comic-Routen hinzufügen
// Server starten
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
