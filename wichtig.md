# Benutzer- und Comic-Management API

## Übersicht

Dieses Projekt beinhaltet das Erstellen und Verwalten einer PostgreSQL-Datenbank zur Verwaltung von Benutzern und Comics, einschließlich der Möglichkeit für Benutzer, Comics als Favoriten zu markieren.

## Voraussetzungen

- Node.js und npm installiert
- PostgreSQL installiert und konfiguriert
- Ein API-Client wie Postman oder Insomnia zum Testen der API-Endpoints

## Projektstruktur

```plaintext
comics_project/
│
├── .env
├── package.json
├── index.js
└── README.md (dieses Dokument)

Schritt-für-Schritt-Anleitung
Schritt 1: Einrichten der PostgreSQL-Datenbank

    Starten Sie PostgreSQL und erstellen Sie eine neue Datenbank:

    sql

CREATE DATABASE comicsdb;

Erstellen Sie die erforderlichen Tabellen:

sql

    -- Wechseln zur Datenbank
    \c comicsdb;

    -- Tabelle "Users"
    CREATE TABLE Users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(255) NOT NULL,
        gender VARCHAR(50),
        date_of_birth DATE
    );

    -- Tabelle "Comics"
    CREATE TABLE Comics (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author VARCHAR(255),
        genre VARCHAR(255),
        description TEXT,
        img_url TEXT,
        pdf_url TEXT,
        published_date DATE
    );

    -- Tabelle "Favorites"
    CREATE TABLE Favorites (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES Users(id) ON DELETE CASCADE,
        comic_id INTEGER REFERENCES Comics(id) ON DELETE CASCADE
    );

Schritt 2: Erstellen der .env Datei

Erstellen Sie eine .env Datei im Stammverzeichnis des Projekts und fügen Sie die folgenden Konfigurationsvariablen hinzu:

plaintext

DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=comicsdb
JWT_SECRET=your_jwt_secret
PORT=3000

Ersetzen Sie your_db_user, your_db_password und your_jwt_secret durch Ihre tatsächlichen Datenbankbenutzerdaten und ein starkes Geheimnis für JWT.
Schritt 3: Initialisieren des Node.js-Projekts

    Initialisieren Sie das Projekt und installieren Sie die Abhängigkeiten:

    sh

npm init -y
npm install express pg dotenv bcryptjs jsonwebtoken

Stellen Sie sicher, dass Ihre package.json die Eigenschaft "type": "module" enthält, damit Node.js ECMAScript-Module unterstützt:

json

    {
      "name": "comics_project",
      "version": "1.0.0",
      "main": "index.js",
      "type": "module",
      "scripts": {
        "start": "node index.js"
      },
      "dependencies": {
        "bcryptjs": "^2.4.3",
        "dotenv": "^10.0.0",
        "express": "^4.17.1",
        "jsonwebtoken": "^8.5.1",
        "pg": "^8.7.1"
      }
    }

Schritt 4: Node.js-Skript für CRUD-Operationen und Favoriten-Markierung

Erstellen Sie eine index.js Datei im Projektverzeichnis und fügen Sie folgendes Skript hinzu:

javascript

import express from 'express';
import pkg from 'pg';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const { Pool } = pkg;

dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

const app = express();
app.use(express.json());

/**
 * Middleware zur Authentifizierung des JWT-Tokens.
 * Überprüft, ob ein gültiger Token im Authorization-Header der Anfrage vorhanden ist.
 * Wenn der Token gültig ist, wird der Benutzer zur Anfrage hinzugefügt und die nächste Middleware wird aufgerufen.
 * Andernfalls wird ein Fehler zurückgegeben.
 */
const authenticateToken = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).send('Access Denied');

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).send('Invalid Token');
    }
};

// Route zum Registrieren eines neuen Benutzers
app.post('/register', async (req, res) => {
    const { username, password, role, gender, date_of_birth } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10); // Passwort hashen
    try {
        const result = await pool.query(
            'INSERT INTO Users (username, password, role, gender, date_of_birth) VALUES ($1, $2, $3, $4, $5) RETURNING id',
            [username, hashedPassword, role, gender, date_of_birth]
        );
        res.status(201).json({ userId: result.rows[0].id }); // Erfolgreich registriert
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

// Route zum Einloggen eines Benutzers
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const result = await pool.query('SELECT * FROM Users WHERE username = $1', [username]);
    const user = result.rows[0];
    if (!user) return res.status(400).send('Username or password is wrong');

    const validPass = await bcrypt.compare(password, user.password); // Passwort vergleichen
    if (!validPass) return res.status(400).send('Invalid password');

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET); // JWT-Token generieren
    res.header('Authorization', token).send(token); // Token im Header zurückgeben
});

// Route zum Hinzufügen eines neuen Comics
app.post('/comics', authenticateToken, async (req, res) => {
    const { title, author, genre, description, img_url, pdf_url, published_date } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO Comics (title, author, genre, description, img_url, pdf_url, published_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
            [title, author, genre, description, img_url, pdf_url, published_date]
        );
        res.status(201).json({ comicId: result.rows[0].id }); // Erfolgreich hinzugefügt
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

// Route zum Markieren eines Comics als Favorit
app.post('/favorites', authenticateToken, async (req, res) => {
    const { comic_id } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO Favorites (user_id, comic_id) VALUES ($1, $2) RETURNING id',
            [req.user.id, comic_id]
        );
        res.status(201).json({ favoriteId: result.rows[0].id }); // Erfolgreich als Favorit markiert
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

// Route zum Abrufen der Favoriten eines Benutzers
app.get('/favorites', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT Comics.* FROM Comics JOIN Favorites ON Comics.id = Favorites.comic_id WHERE Favorites.user_id = $1',
            [req.user.id]
        );
        res.json(result.rows); // Favoriten zurückgeben
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

// Route zum Suchen von Comics nach Titel oder Genre
app.get('/search', async (req, res) => {
    const { query } = req.query;
    try {
        const result = await pool.query(
            'SELECT * FROM Comics WHERE title ILIKE $1 OR genre ILIKE $2',
            [`%${query}%`, `%${query}%`]
        );
        res.json(result.rows); // Suchergebnisse zurückgeben
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

Kommentarübersicht

    Datenbankverbindung initialisieren

    javascript

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

    Verbindet zur PostgreSQL-Datenbank.

Middleware zur Token-Authentifizierung

javascript

const authenticateToken = (req, res, next) => {
    const token = req.header('Authorization');
    if (!token) return res.status(401).send('Access Denied');

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).send('Invalid Token');
    }
};

    Überprüft, ob ein gültiger JWT-Token im Authorization-Header der Anfrage vorhanden ist.
    Fügt den verifizierten Benutzer zur Anfrage hinzu und ruft die nächste Middleware auf.

Route zum Registrieren eines neuen Benutzers

javascript

app.post('/register', async (req, res) => {
    const { username, password, role, gender, date_of_birth } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        const result = await pool.query(
            'INSERT INTO Users (username, password, role, gender, date_of_birth) VALUES ($1, $2, $3, $4, $5) RETURNING id',
            [username, hashedPassword, role, gender, date_of_birth]
        );
        res.status(201).json({ userId: result.rows[0].id }); // Erfolgreich registriert
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

    Registriert einen neuen Benutzer und speichert das gehashte Passwort in der Datenbank.

Route zum Einloggen eines Benutzers

javascript

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const result = await pool.query('SELECT * FROM Users WHERE username = $1', [username]);
    const user = result.rows[0];
    if (!user) return res.status(400).send('Username or password is wrong');

    const validPass = await bcrypt.compare(password, user.password); // Passwort vergleichen
    if (!validPass) return res.status(400).send('Invalid password');

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET); // JWT-Token generieren
    res.header('Authorization', token).send(token); // Token im Header zurückgeben
});

    Authentifiziert den Benutzer und gibt einen JWT-Token zurück.

Route zum Hinzufügen eines neuen Comics

javascript

app.post('/comics', authenticateToken, async (req, res) => {
    const { title, author, genre, description, img_url, pdf_url, published_date } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO Comics (title, author, genre, description, img_url, pdf_url, published_date) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id',
            [title, author, genre, description, img_url, pdf_url, published_date]
        );
        res.status(201).json({ comicId: result.rows[0].id }); // Erfolgreich hinzugefügt
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

    Fügt einen neuen Comic zur Datenbank hinzu.
    Nur authentifizierte Benutzer können diesen Endpunkt verwenden.

Route zum Markieren eines Comics als Favorit

javascript

app.post('/favorites', authenticateToken, async (req, res) => {
    const { comic_id } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO Favorites (user_id, comic_id) VALUES ($1, $2) RETURNING id',
            [req.user.id, comic_id]
        );
        res.status(201).json({ favoriteId: result.rows[0].id }); // Erfolgreich als Favorit markiert
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

    Ermöglicht es einem authentifizierten Benutzer, einen Comic als Favorit zu markieren.

Route zum Abrufen der Favoriten eines Benutzers

javascript

app.get('/favorites', authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT Comics.* FROM Comics JOIN Favorites ON Comics.id = Favorites.comic_id WHERE Favorites.user_id = $1',
            [req.user.id]
        );
        res.json(result.rows); // Favoriten zurückgeben
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

    Gibt alle Favoriten des authentifizierten Benutzers zurück.

Route zum Suchen von Comics nach Titel oder Genre

javascript

app.get('/search', async (req, res) => {
    const { query } = req.query;
    try {
        const result = await pool.query(
            'SELECT * FROM Comics WHERE title ILIKE $1 OR genre ILIKE $2',
            [`%${query}%`, `%${query}%`]
        );
        res.json(result.rows); // Suchergebnisse zurückgeben
    } catch (err) {
        res.status(500).json({ error: err.message }); // Fehlerbehandlung
    }
});

    Sucht nach Comics, deren Titel oder Genre dem angegebenen Suchbegriff entsprechen.
    Verwendet ILIKE, um eine case-insensitive Suche durchzuführen und Teilstring-Matches zu ermöglichen.

Server starten

javascript

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });

        Startet den Server und hört auf dem angegebenen Port für eingehende Verbindungen.

Beispielanfragen
Benutzer registrieren

    URL: POST /register
    Body:

json

{
  "username": "testuser",
  "password": "password123",
  "role": "admin",
  "gender": "male",
  "date_of_birth": "1990-01-01"
}

    Antwort:

json

{
  "userId": 1
}

Benutzer einloggen

    URL: POST /login
    Body:

json

{
  "username": "testuser",
  "password": "password123"
}

    Antwort: (Beispiel-Token)

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Comic hinzufügen

    URL: POST /comics
    Header: Authorization: Bearer <JWT_TOKEN>
    Body:

json

{
  "title": "Comic Title",
  "author": "Author Name",
  "genre": "Action",
  "description": "A great comic book.",
  "img_url": "http://example.com/image.jpg",
  "pdf_url": "http://example.com/comic.pdf",
  "published_date": "2021-01-01"
}

    Antwort:

json

{
  "comicId": 1
}

Comic als Favorit markieren

    URL: POST /favorites
    Header: Authorization: Bearer <JWT_TOKEN>
    Body:

json

{
  "comic_id": 1
}

    Antwort:

json

{
  "favoriteId": 1
}

Favoriten eines Benutzers abrufen

    URL: GET /favorites
    Header: Authorization: Bearer <JWT_TOKEN>
    Antwort: (Beispiel)

json

[
  {
    "id": 1,
    "title": "Comic Title",
    "author": "Author Name",
    "genre": "Action",
    "description": "A great comic book.",
    "img_url": "http://example.com/image.jpg",
    "pdf_url": "http://example.com/comic.pdf",
    "published_date": "2021-01-01"
  }
]

Comics suchen

    URL: GET /search?query=action
    Antwort: (Beispiel)

json

[
  {
    "id": 1,
    "title": "Comic Title",
    "author": "Author Name",
    "genre": "Action",
    "description": "A great comic book.",
    "img_url": "http://example.com/image.jpg",
    "pdf_url": "http://example.com/comic.pdf",
    "published_date": "2021-01-01"
  }
]

API-Sicherheit und Fehlerbehandlung

Stellen Sie sicher, dass Sie die JWT-Token sicher speichern und in Ihren Anfragen verwenden. Fügen Sie außerdem eine umfassende Fehlerbehandlung in Ihrem Code hinzu, um mögliche Probleme ordnungsgemäß zu behandeln.
```
