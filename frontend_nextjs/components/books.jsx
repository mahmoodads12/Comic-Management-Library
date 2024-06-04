"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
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
    const fetchComicsAndFavorites = async () => {
      try {
        const comicsResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/comics`,
          { withCredentials: true }
        );
        setComics(comicsResponse.data);
        setNumberOfComics(comicsResponse.data.length); // Hier setzen wir die Anzahl der Comics

        const authToken = Cookies.get("authToken");
        if (authToken) {
          const favoritesResponse = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/favorites`,
            {
              headers: { Authorization: `Bearer ${authToken}` },
              withCredentials: true,
            }
          );
          setFavorites(favoritesResponse.data.map((fav) => fav.id));
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchComicsAndFavorites();
  }, []);

  const handleToggleFavorite = async (comicId) => {
    if (!Cookies.get("authToken")) {
      alert("You need to login first");
      return;
    }

    setIsAnimating((prev) => ({ ...prev, [comicId]: true }));

    try {
      if (favorites.includes(comicId)) {
        await axios.delete(
          `${process.env.NEXT_PUBLIC_API_URL}/favorites/${comicId}`,
          {
            headers: { Authorization: `Bearer ${Cookies.get("authToken")}` },
            withCredentials: true,
          }
        );
        setFavorites(favorites.filter((id) => id !== comicId));
      } else {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/favorites`,
          { comic_id: comicId },
          {
            headers: { Authorization: `Bearer ${Cookies.get("authToken")}` },
          }
        );
        setFavorites([...favorites, comicId]);
      }
    } catch (error) {
      console.error(
        "Error toggling favorite:",
        error.response?.data || error.message
      );
      alert("Failed to toggle favorite status, Please sign in!");
    } finally {
      setIsAnimating((prev) => ({ ...prev, [comicId]: false }));
    }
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
        {(showAll ? comics : comics.slice(0, 8)).map((comic, index) => (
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
