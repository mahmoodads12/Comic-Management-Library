"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import styles from "../../../styles/ComicViewer.module.css";
import Link from "next/link";

const ComicViewer = () => {
  const { comicId } = useParams();
  const [title, setTitle] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (comicId) {
      const fetchImages = async () => {
        try {
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/api/comic-images/${comicId}`
          );
          setTitle(response.data.title);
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

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className={styles.comicViewer}>
      <div className={`container text-center ${styles.btn}`}>
        <div className="row">
          <div className="col">
            <button style={{ marginRight: "20%" }}>
              <Link
                href={"/"}
                style={{ color: "#262626", textDecoration: "none" }}
              >
                Home Page
              </Link>
            </button>
          </div>
          <div
            className="col-6"
            style={{ color: "white", textAlign: "center", alignSelf: "center" }}
          >
            {title}
          </div>
          <div className="col">
            <button>
              <div style={{ color: "#262626" }}>Back</div>
            </button>
            <button>
              <div style={{ color: "#262626" }}>Next</div>
            </button>
          </div>
        </div>
      </div>
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Comic Page ${index + 1}`}
          className={styles.comicImage}
        />
      ))}
      <div>
        <button
          className={""}
          style={{
            marginBottom: "20%",
            marginTop: "10%",
            backgroundColor: "#E68369",
          }}
        >
          <Link
            href={`/quiz?comic_id=${comicId}`}
            style={{ color: "#262626", textDecoration: "none" }}
          >
            Quiz Time!
          </Link>
        </button>{" "}
      </div>
    </div>
  );
};

export default ComicViewer;
