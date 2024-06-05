"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import Book from "./book";
import "./books.css";
import ComicViewer from "./ComicViewer"; // Importieren Sie die ComicViewer-Komponente

const Books = () => {
  const [comics, setComics] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedComic, setSelectedComic] = useState(null);
  const [isAnimating, setIsAnimating] = useState({});
  const [numberOfComics, setNumberOfComics] = useState(0);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);

    const fetchComics = async () => {
      try {
        const comicsResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/comics`,
          { withCredentials: true }
        );
        setComics(comicsResponse.data);
        setNumberOfComics(comicsResponse.data.length); // Hier setzen wir die Anzahl der Comics
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchComics();
  }, []);

  const handleToggleFavorite = (comicId) => {
    setIsAnimating((prev) => ({ ...prev, [comicId]: true }));

    setTimeout(() => {
      try {
        let updatedFavorites;
        if (favorites.includes(comicId)) {
          updatedFavorites = favorites.filter((id) => id !== comicId);
        } else {
          updatedFavorites = [...favorites, comicId];
        }

        setFavorites(updatedFavorites);
        localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
      } catch (error) {
        console.error("Error toggling favorite:", error);
      } finally {
        setIsAnimating((prev) => ({ ...prev, [comicId]: false }));
      }
    }, 1000); // Animation dauert 1 Sekunde
  };

  const handleCloseViewer = () => {
    setSelectedComic(null);
  };

  const handleShowAll = () => {
    setShowAll(true);
  };

  console.log(comics.length);
  console.log("Anzahl Bücher: ", numberOfComics);

  return (
    <div className="list-content">
      <section className="frame-section">
        <div className="welcome-content-parent">
          <img
            className="welcome-content-child"
            loading="lazy"
            alt=""
            src="/group-35.svg"
          />
          <div className="willkommen-container">
            <h1 className="willkommen1" data-scroll-to="willkommenText">
              Willkommen
            </h1>
          </div>
          <div className="book-world-panel">
            <h1
              className="in-unserer-bcherwelt1"
              data-scroll-to="inUnsererBcherwelt"
            >
              in unserer Bücherwelt!
            </h1>
          </div>
        </div>
      </section>

      <div className="book-items row">
        {(showAll ? comics : comics.slice(0, 8)).map((comic) => (
          <div
            key={comic.id}
            className="col-12 col-md-6 col-lg-3 book-item"
            onClick={() => setSelectedComic(comic.id)} // comic.id verwenden
          >
            {numberOfComics > 0 && (
              <>
                <Book
                  booksPoster={`${process.env.NEXT_PUBLIC_API_URL}/public/images/${comic.img_url}`}
                  propLeft="0px"
                  propTop="0px"
                  propPadding="0px"
                  propPadding1="0px"
                  propPadding2="0px"
                  comicId={comic.id}
                  isFavorite={favorites.includes(comic.id)}
                  handleToggleFavorite={handleToggleFavorite}
                />
                <h2 className="book-title" style={{ paddingBottom: "10%" }}>
                  {comic.title}
                </h2>
              </>
            )}
          </div>
        ))}
      </div>

      {!showAll && numberOfComics > 8 && (
        <div className="show-more">
          <img
            src="zeig_mir.svg"
            alt=" zeig_mir.svg"
            style={{ width: "16%", height: "auto", cursor: "pointer" }}
            onClick={handleShowAll}
          />
        </div>
      )}

      {selectedComic && (
        <ComicViewer comicId={selectedComic} onClose={handleCloseViewer} />
      )}
    </div>
  );
};

export default Books;
