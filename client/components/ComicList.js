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
            { comic_id: id },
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
          comicId={selectedComic.id}
        />
      )}
    </div>
  );
};

export default ComicList;
