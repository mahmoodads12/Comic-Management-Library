"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import Book from "./book";
import "./books.css";

const Books = () => {
  const [comics, setComics] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedComic, setSelectedComic] = useState(null);
  const [isAnimating, setIsAnimating] = useState({});

  useEffect(() => {
    const fetchComics = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/comics`,
          { withCredentials: true }
        );
        setComics(response.data);
      } catch (error) {
        console.error("Error fetching comics:", error);
      }
    };

    fetchComics();

    const authToken = Cookies.get("authToken");
    if (authToken) {
      const fetchFavorites = async () => {
        try {
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/favorites`,
            {
              headers: { Authorization: `Bearer ${authToken}` },
              withCredentials: true,
            }
          );
          setFavorites(response.data.map((fav) => fav.id)); // Array of favorite comic IDs
        } catch (error) {
          console.error("Error fetching favorites:", error);
        }
      };

      fetchFavorites();
    }
  }, []);

  const handleToggleFavorite = async (comicId) => {
    const authToken = Cookies.get("authToken");
    if (!authToken) {
      alert("You need to login first");
      return;
    }

    setIsAnimating((prev) => ({ ...prev, [comicId]: true }));

    setTimeout(async () => {
      try {
        if (favorites.includes(comicId)) {
          await axios.delete(
            `${process.env.NEXT_PUBLIC_API_URL}/favorites/${comicId}`,
            {
              headers: { Authorization: `Bearer ${authToken}` },
              withCredentials: true,
            }
          );
          setFavorites(favorites.filter((id) => id !== comicId));
        } else {
          await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/favorites`,
            { comic_id: comicId },
            { headers: { Authorization: `Bearer ${authToken}` } }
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
    }, 1000); // GIF dauert 1 Sekunde
  };

  const handleCloseViewer = () => {
    setSelectedComic(null);
  };

  return (
    <div className="list-content">
      <section className="frame-section">
        <div className="welcome-content-parent">
          <div className="welcome-content">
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
      <img className="group-icon14" alt="" src="/group-61@2x.png" />

      <div className="book-items row">
        {comics.map((comic) => (
          <div key={comic.id} className="col-12 col-md-6 col-lg-3">
            <Book
              booksPoster={`${process.env.NEXT_PUBLIC_API_URL}/public/images/${comic.img_url}`}
              propLeft="0px"
              propTop="0px"
              propPadding="0px"
              propPadding1="0px"
              propPadding2="0px"
            />
            <div className="abenteuer-im-drachenland-container">
              <div className="book_Title">{comic.title}</div>
            </div>
            <div
              className="fav-wrapper3"
              onClick={() => handleToggleFavorite(comic.id)}
            ></div>
          </div>
        ))}
      </div>
      {selectedComic && (
        <div className="comic-viewer">
          <button onClick={handleCloseViewer}>Close</button>
          <img
            src={`${process.env.NEXT_PUBLIC_API_URL}/public/images/${
              comics.find((comic) => comic.id === selectedComic).img_url
            }`}
            alt="Selected Comic"
          />
        </div>
      )}
    </div>
  );
};

export default Books;
