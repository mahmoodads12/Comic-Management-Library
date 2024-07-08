import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import Book from "./book";
import "./books.css";
import ComicViewer from "./ComicViewer";
import FavoriteBooks from "./FavoriteBooks"; // Importiere die FavoriteBooks-Komponente
import { DeleteModeContext } from "@/components/DeleteModeContext"; // Passe den Pfad an
import { Drawer } from "@mui/material";

const Books = () => {
  const [comics, setComics] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedComic, setSelectedComic] = useState(null);
  const [isAnimating, setIsAnimating] = useState({});
  const [numberOfComics, setNumberOfComics] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false); // Zustand für Drawer
  const { deleteMode } = useContext(DeleteModeContext); // Verwende den Context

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

  const deleteComic = async (comicId) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/delete-comic/${comicId}`,
        {
          withCredentials: true,
        }
      );
      console.log("Delete response:", response.data);
      // Entferne den Comic aus dem Zustand nach erfolgreichem Löschen
      setComics(comics.filter((comic) => comic.id !== comicId));
      setNumberOfComics(numberOfComics - 1);
    } catch (error) {
      console.error("Error deleting comic:", error);
    }
  };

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

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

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
            <h1
              id="willkommen"
              className="willkommen1"
              data-scroll-to="willkommenText"
            >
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
                  deleteMode={deleteMode} // deleteMode Prop hinzufügen
                  comicName={comic.title}
                />
                <h2 className="book-title" style={{ paddingBottom: "10%" }}>
                  {comic.title}
                </h2>
              </>
            )}
            <div>
              {deleteMode && (
                <button
                  onClick={() => deleteComic(comic.id)}
                  className="btn btn-danger"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {!showAll && numberOfComics > 8 && (
        <div className="show-more">
          <img
            src="zeige_mir.png"
            alt="zeige_mir.png"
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
