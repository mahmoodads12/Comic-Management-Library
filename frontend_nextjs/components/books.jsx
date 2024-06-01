"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import Book from "./book";
import "./books.css";
import dynamic from "next/dynamic";

// Dynamischer Import der PdfViewer-Komponente
const PdfViewer = dynamic(() => import("./PdfViewer"), { ssr: false });

const Books = () => {
  const [comics, setComics] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedComic, setSelectedComic] = useState(null);
  const [isAnimating, setIsAnimating] = useState({});

  useEffect(() => {
    const fetchComicsAndFavorites = async () => {
      try {
        const comicsResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/comics`,
          { withCredentials: true }
        );
        setComics(comicsResponse.data);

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
          <h1 className="willkommen1" data-scroll-to="willkommenText">
            Willkommen in unserer Bücherwelt!
          </h1>
        </div>
      </section>

      <div className="book-items row">
        {comics.map((comic) => (
          <div
            key={comic.id}
            className="col-12 col-md-6 col-lg-3 book-item"
            onClick={() => setSelectedComic(comic)}
          >
            <Book
              booksPoster={`${process.env.NEXT_PUBLIC_API_URL}/public/images/${comic.img_url}`}
              propLeft="0px"
              propTop="0px"
              propPadding="0px"
              propPadding1="0px"
              propPadding2="0px"
            />
            <h2 className="book-title">{comic.title}</h2>
            <button
              className="fav-button"
              onClick={(e) => {
                e.stopPropagation();
                handleToggleFavorite(comic.id);
              }}
            >
              {favorites.includes(comic.id) ? "Unfavorite" : "Favorite"}
            </button>
          </div>
        ))}
      </div>

      {selectedComic && (
        <PdfViewer
          fileUrl={`${process.env.NEXT_PUBLIC_API_URL}/public/pdfs/${selectedComic.pdf_url}`}
          onClose={handleCloseViewer}
          comicId={selectedComic.id}
        />
      )}
    </div>
  );
};

export default Books;
