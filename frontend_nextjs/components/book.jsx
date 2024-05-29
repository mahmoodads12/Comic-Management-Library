"use client";
import axios from "axios";
import { useState, useEffect, useMemo } from "react";
import Cookies from "js-cookie";
import PdfViewerComponent from "./PdfViewerComponent"; // Import PdfViewerComponent

import "./book.css";

const Book = ({
  booksPoster,
  propLeft,
  propTop,
  propPadding,
  propPadding1,
  propPadding2,
  onClick,
}) => {
  const [favorites, setFavorites] = useState([]);
  const [comics, setComics] = useState([]);
  const [isAnimating, setIsAnimating] = useState({});
  const [selectedComic, setSelectedComic] = useState(null);

  useEffect(() => {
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

  const bookComponentsStyle = useMemo(() => {
    return {
      left: propLeft,
      top: propTop,
      padding: propPadding,
    };
  }, [propLeft, propTop, propPadding]);

  const frameDiv2Style = useMemo(() => {
    return {
      padding: propPadding1,
    };
  }, [propPadding1]);

  const titlePanelStyle = useMemo(() => {
    return {
      padding: propPadding2,
    };
  }, [propPadding2]);

  return (
    <div className="book-components" style={bookComponentsStyle}>
      <div className="book7 row">
        <div className="col-md-4">
          <img
            className="books-poster-icon7"
            loading="lazy"
            alt=""
            src={booksPoster}
            onClick={onClick}
          />
        </div>
        <div className="fav-components-wrapper col-md-8">
          <div className="fav-components">
            <div className="fav-wrapper2" style={frameDiv2Style}>
              <div
                className="fav9"
                onClick={() => handleToggleFavorite(selectedComic)}
              >
                <img className="vector-icon21" alt="" src="/vector-8.svg" />
              </div>
            </div>
            <div className="qr-code7">
              <img
                className="linear-security-qr-code7"
                loading="lazy"
                alt=""
                src="/linear--security--qr-code.svg"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="title-panel" style={titlePanelStyle}></div>
      <div>
        {comics.map((comic) => (
          <div key={comic.id} onClick={() => setSelectedComic(comic)}>
            <img src={comic.image} alt={comic.title} />
            <p>{comic.title}</p>
            <button onClick={() => handleToggleFavorite(comic.id)}>
              {favorites.includes(comic.id) ? "Unfavorite" : "Favorite"}
            </button>
          </div>
        ))}
      </div>
      {selectedComic && (
        <PdfViewerComponent
          pdfUrl={`${process.env.NEXT_PUBLIC_API_URL}/public/pdfs/${selectedComic.pdf_url}`}
          onClose={handleCloseViewer}
        />
      )}
    </div>
  );
};

export default Book;
