// components/ComicViewer.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../styles/ComicViewer.module.css";

const ComicViewer = ({ comicId, onClose }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/api/comic-images/${comicId}`
        );
        setImages(response.data.images);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching comic images:", error);
        setError("Error fetching comic images");
        setLoading(false);
      }
    };
    console.log(images);
    fetchImages();
  }, [comicId]);

  if (loading) return <p className={styles.comicViewer}>Loading...</p>;
  if (error) return <p className={styles.comicViewer}>{error}</p>;

  return (
    <div className={styles.comicViewer}>
      <button onClick={onClose} className={styles.closeButton}>
        Close
      </button>
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`${image}`}
          className={styles.comicImage}
        />
      ))}
    </div>
  );
};

export default ComicViewer;
