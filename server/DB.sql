-- Tabelle Users erstellen
CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(50) NOT NULL,
    role VARCHAR(50),
    gender VARCHAR(50),
    date_of_birth DATE
);

-- Tabelle Comics erstellen
CREATE TABLE Comics (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    author VARCHAR(50),
    genre VARCHAR(50),
    description TEXT,
    img_url TEXT,
    pdf_url TEXT,
    published_date DATE
);

-- Tabelle Favorites erstellen, um die Favoriten-Beziehung zu speichern
CREATE TABLE Favorites (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES Users(id),
    comic_id INTEGER REFERENCES Comics(id),
    marked_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabelle "Categories"
CREATE TABLE Categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

-- Verknüpfungstabelle "ComicCategories"
CREATE TABLE ComicCategories (
    comic_id INTEGER REFERENCES Comics(id) ON DELETE CASCADE,
    category_id INTEGER REFERENCES Categories(id) ON DELETE CASCADE,
    PRIMARY KEY (comic_id, category_id)
);

-- tabelle "Users" ändern von varchar to text --
ALTER TABLE Users
ALTER COLUMN username TYPE TEXT,
ALTER COLUMN password TYPE TEXT,
ALTER COLUMN role TYPE TEXT,
ALTER COLUMN gender TYPE TEXT;

-- Tabelle "Comics" Spalten ändern
ALTER TABLE Comics
ALTER COLUMN title TYPE TEXT,
ALTER COLUMN author TYPE TEXT,
ALTER COLUMN genre TYPE TEXT,
ALTER COLUMN description TYPE TEXT,
ALTER COLUMN img_url TYPE TEXT,
ALTER COLUMN pdf_url TYPE TEXT;

CREATE TABLE Favorites (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  comic_id INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES Users(id),
  FOREIGN KEY (comic_id) REFERENCES Comics(id),
  UNIQUE (user_id, comic_id) -- Verhindert doppelte Favoriten für den gleichen Comic und Benutzer
);

CREATE TABLE quiz(
id SERIAL PRIMARY KEY,
	comic_id INT,

	quastion TEXT,
	answer1 TEXT NOT NULL,
	answer2 TEXT NOT NULL,
	answer3 Text,
	answer4 TEXT,
	    correct_answer INT,
	wrong_answer INT,
	FOREIGN KEY (comic_id) REFERENCES comics(id)

);