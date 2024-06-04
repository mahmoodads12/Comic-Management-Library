// pages/comics/[comicId].js

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import styles from "../../styles/ComicViewer.module.css";

const ComicViewer = () => {
  const router = useRouter();
  const { comicId } = router.query;
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (comicId) {
      const fetchImages = async () => {
        try {
          const response = await axios.get(`/api/comic-images/${comicId}`);
          setImages(response.data.images);
          setLoading(false);
        } catch (error) {
          console.error("Error fetching comic images:", error);
          setError("Error fetching comic images");
          setLoading(false);
        }
      };

      fetchImages();
    }
  }, [comicId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className={styles.comicViewer}>
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Comic Page ${index + 1}`}
          className={styles.comicImage}
        />
      ))}
    </div>
  );
};

export default ComicViewer;
