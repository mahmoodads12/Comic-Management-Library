# ![Express PostgreSQL API Documentation](https://img.shields.io/badge/Express-PostgreSQL_API_Documentation-%23181818?style=for-the-badge&logo=markdown&logoColor=00FFFF)

## Übersicht

Diese Dokumentation beschreibt die Schritte zum Aufbau einer einfachen RESTful API mit **Express.js**, **PostgreSQL**, **bcryptjs** zur Passwort-Hashing, **jsonwebtoken** zur Erstellung von JWTs, und **dotenv** zur Verwaltung von Umgebungsvariablen. Die API umfasst Authentifizierung, Benutzerregistrierung, Login, sowie das Verwalten von Comics und deren Kategorien.

## Code Erklärung

```javascript
// Express Framework importieren, um eine Webanwendung zu erstellen
import express from "express";
// PostgreSQL-Client importieren, um mit der Datenbank zu kommunizieren
import pg from "pg";
// Dotenv importieren, um Umgebungsvariablen aus einer .env Datei zu laden
import dotenv from "dotenv";
// Bcryptjs importieren, um Passwörter zu hashen
import bcrypt from "bcryptjs";
// Jsonwebtoken importieren, um JWTs zu erstellen und zu verifizieren
import jwt from "jsonwebtoken";
// Cookie-Parser importieren, um Cookies zu lesen und zu setzen
import cookieParser from "cookie-parser";
// CORS importieren, um Cross-Origin Resource Sharing zu ermöglichen
import cors from "cors";
// Path und fileURLToPath importieren, um mit Dateipfaden zu arbeiten
import path from "path";
import { fileURLToPath } from "url";

// Den Dateinamen der aktuellen Datei ermitteln
const __filename = fileURLToPath(import.meta.url);

// Das aktuelle Verzeichnis ermitteln
const __dirname = path.resolve(); // Zum Umgang mit ESM-Modulen
const { Pool } = pg;

// Konfiguration aus .env Datei laden
dotenv.config();

// Datenbankverbindung konfigurieren
const pool = new Pool({
  user: process.env.DB_USER, // Benutzername für die Datenbank
  host: process.env.DB_HOST, // Hostname der Datenbank
  database: process.env.DB_DATABASE, // Name der Datenbank
  password: process.env.DB_PASSWORD, // Passwort für die Datenbank
  port: process.env.DB_PORT, // Port der Datenbank
});

const app = express(); // Eine Express-Anwendung erstellen
app.use(express.json()); // Middleware, um JSON-Daten zu verarbeiten
app.use(cookieParser()); // Middleware, um Cookies zu verarbeiten
app.use(
  cors({
    origin: "http://localhost:3000", // Ersetzen Sie dies durch die URL Ihrer Next.js-App
    credentials: true, // Cookies von der Frontend-Domain zulassen
  })
);

// Statische Dateien bedienen
app.use("/public", express.static(path.join(__dirname, "public")));

// Middleware zur Authentifizierung des Tokens
const authenticateToken = (req, res, next) => {
  const token = req.cookies.authToken; // Token aus den Cookies extrahieren
  if (!token) return res.status(401).send("Access Denied");

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET); // Token verifizieren
    req.user = verified; // Verifizierte Nutzerdaten zum Request hinzufügen
    next(); // Nächste Middleware aufrufen
  } catch (err) {
    res.status(400).send("Invalid Token");
  }
};

// Route zum Abrufen der Comics
app.get("/comics", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, img_url, pdf_url FROM Comics"
    );
    res.json(result.rows); // Ergebnis als JSON zurückgeben
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Beispielroute für die Überprüfung
app.get("/", (req, res) => {
  res.send("Hello World");
});

// Benutzer registrieren
app.post("/register", async (req, res) => {
  const { username, password, role, gender, date_of_birth } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10); // Passwort hashen
  try {
    const userExists = await pool.query(
      "SELECT * FROM Users WHERE username = $1",
      [username]
    );
    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: "Username already exists" });
    }
    const result = await pool.query(
      "INSERT INTO Users (username, password, role, gender, date_of_birth) VALUES ($1, $2, $3, $4, $5) RETURNING id",
      [username, hashedPassword, role, gender, date_of_birth]
    );
    res.status(201).json({ userId: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Benutzer einloggen
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const result = await pool.query("SELECT * FROM Users WHERE username = $1", [
    username,
  ]);
  const user = result.rows[0];
  if (!user) return res.status(400).send("Username or password is wrong");

  const validPass = await bcrypt.compare(password, user.password); // Passwort validieren
  if (!validPass) return res.status(400).send("Invalid password");

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET); // JWT Token erstellen
  res.cookie("authToken", token, { httpOnly: true }).send(token); // Token im Cookie setzen
});

// Route zum Abrufen aller Comics (Duplikat, entfernt)
app.get("/comics", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM Comics");
    res.json(result.rows); // Ergebnis als JSON zurückgeben
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Comic hinzufügen
app.post("/comics", authenticateToken, async (req, res) => {
  const {
    title,
    author,
    genre,
    description,
    img_url,
    pdf_url,
    published_date,
  } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO Comics (title, author, genre, description, img_url, pdf_url, published_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id",
      [title, author, genre, description, img_url, pdf_url, published_date]
    );
    res.status(201).json({ comicId: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Comics als Favorit markieren
app.post("/favorites", authenticateToken, async (req, res) => {
  const { comic_id } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO Favorites (user_id, comic_id) VALUES ($1, $2) RETURNING id",
      [req.user.id, comic_id]
    );
    res.status(201).json({ favoriteId: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Favoriten eines Benutzers abrufen
app.get("/favorites", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT Comics.* FROM Comics JOIN Favorites ON Comics.id = Favorites.comic_id WHERE Favorites.user_id = $1",
      [req.user.id]
    );
    res.json(result.rows); // Ergebnis als JSON zurückgeben
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Kategorie hinzufügen
app.post("/categories", authenticateToken, async (req, res) => {
  const { name } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO Categories (name) VALUES ($1) RETURNING id",
      [name]
    );
    res.status(201).json({ categoryId: result.rows[0].id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Kategorie zu einem Comic hinzufügen
app.post("/comics/:comicId/categories", authenticateToken, async (req, res) => {
  const { comicId } = req.params;
  const { categoryId } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO ComicCategories (comic_id, category_id) VALUES ($1, $2) RETURNING *",
      [comicId, categoryId]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Kategorien eines Comics abrufen
app.get("/comics/:comicId/categories", async (req, res) => {
  const { comicId } = req.params;
  try {
    const result = await pool.query(
      "SELECT Categories.* FROM Categories JOIN ComicCategories ON Categories.id = ComicCategories.category_id WHERE ComicCategories.comic_id = $1",
      [comicId]
    );
    res.json(result.rows); // Ergebnis als JSON zurückgeben
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Comics nach Titel oder Kategorie suchen
app.get("/search", async (req, res) => {
  const { query } = req.query;
  try {
    const result = await pool.query(
      `SELECT Comics.* 
       FROM Comics 
       LEFT JOIN ComicCategories ON Comics.id = ComicCategories.comic_id
       LEFT JOIN Categories ON ComicCategories.category_id = Categories.id
       WHERE Comics.title ILIKE $1 OR Categories.name ILIKE $2`,
      [`%${query}%`, `%${query}%`]
    );
    res.json(result.rows); // Ergebnis als JSON zurückgeben
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Server starten
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
```
