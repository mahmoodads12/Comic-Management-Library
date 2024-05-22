"use client";

import axios from "axios";
import { useState, useEffect } from "react";
import styles from "../styles/ComicList.module.css";
import Cookies from "js-cookie";
import PdfViewer from "./PdfViewer";

const ComicList = () => {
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

    const fetchFavorites = async () => {
      const token = Cookies.get("token");
      if (!token)
        console.log("fetchFavorite funktioniert nicht richtig:", token);
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/favorites`,
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );
        setFavorites(response.data.map((fav) => fav.id)); // Array of favorite comic IDs
      } catch (error) {
        console.error("Error fetching favorites:", error);
      }
    };

    fetchComics();
    fetchFavorites();
  }, []);

  const handleToggleFavorite = async (comicId) => {
    const token = Cookies.get("token");
    if (!token) {
      alert("You need to login first");
      return;
    }

    setIsAnimating((prev) => ({ ...prev, [comicId]: true }));

    setTimeout(async () => {
      try {
        if (favorites.includes(comicId)) {
          await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/favorites`, {
            data: { comic_id: comicId },
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          });
          setFavorites(favorites.filter((id) => id !== comicId));
        } else {
          await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/favorites`,
            { comic_id: comicId },
            {
              headers: { Authorization: `Bearer ${token}` },
              withCredentials: true,
            }
          );
          setFavorites([...favorites, comicId]);
        }
        setIsAnimating((prev) => ({ ...prev, [comicId]: false }));
      } catch (error) {
        console.error(
          "Error toggling favorite:",
          error.response?.data || error.message
        );
        alert("Failed to toggle favorite status, Please sign in!");
        setIsAnimating((prev) => ({ ...prev, [comicId]: false }));
      }
    }, 1000); // GIF dauert 1 Sekunde
  };

  const handleRemoveComic = async (comicId) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/favorites/${comicId}`,
        {
          headers: { Authorization: `Bearer ${Cookies.get("token")}` },
          withCredentials: true,
        }
      );
      setComics(comics.filter((comic) => comic.id !== comicId));
    } catch (error) {
      console.error(
        "Error removing comic:",
        error.response?.data || error.message
      );
      alert("Failed to remove comic");
    }
  };

  const handleCloseViewer = () => {
    setSelectedComic(null);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Comics List</h1>
      <ul className={styles.comicList}>
        {comics.map((comic) => (
          <li key={comic.id} className={styles.comicItem}>
            <div className={styles.comicImageWrapper}>
              <img
                src={`${process.env.NEXT_PUBLIC_API_URL}/public/images/${comic.img_url}`}
                alt={comic.title}
                className={styles.comicImage}
                onClick={() => setSelectedComic(comic)}
              />
              <img
                src={
                  isAnimating[comic.id]
                    ? "animation.gif"
                    : favorites.includes(comic.id)
                    ? "icons8-heart-64.png"
                    : "icons8-heart-80.png"
                }
                className={styles.favoriteIcon}
                onClick={() => handleToggleFavorite(comic.id)}
                alt="favorite icon"
              />
            </div>
            <p>
              {comic.title} by {comic.author}
            </p>
          </li>
        ))}
      </ul>
      {selectedComic && (
        <PdfViewer
          fileUrl={`${process.env.NEXT_PUBLIC_API_URL}/public/pdfs/${selectedComic.pdf_url}`}
          onClose={handleCloseViewer}
        />
      )}
    </div>
  );
};

export default ComicList;
