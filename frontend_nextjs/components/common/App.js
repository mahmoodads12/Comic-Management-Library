"use client";
import React, { useState, useEffect } from "react";
import Header from "./header";
import Books from "../Books/books";

const App = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);
  }, []);

  const handleToggleFavorite = (comicId) => {
    let updatedFavorites;
    if (favorites.includes(comicId)) {
      updatedFavorites = favorites.filter((id) => id !== comicId);
    } else {
      updatedFavorites = [...favorites, comicId];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
    <div className="app">
      <Header favorites={favorites} />
      <Books
        favorites={favorites}
        handleToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
};

export default App;
