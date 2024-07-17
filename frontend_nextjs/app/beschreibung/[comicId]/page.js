"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";
import "bootstrap/dist/css/bootstrap.min.css";
import styles from "../../../styles/ComicDetail.module.css";

const ComicDetail = () => {
  const { comicId } = useParams();
  const [comic, setComic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!comicId) return; // Vermeidet Zugriff auf router.query bevor es bereit ist

    const fetchComic = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/comics/${comicId}`
        );
        setComic(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching comic details:", error);
        setError("Error fetching comic details");
        setLoading(false);
      }
    };

    fetchComic();
  }, [comicId]); // Abhängigkeit: comicId

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img
            src={comic.img_url}
            alt={comic.title}
            className="img-fluid rounded mb-4"
          />
        </div>
        <div className="col-md-6">
          <div className="author-info-title mb-3">
            <h1>{comic.title}</h1>
          </div>
          <div className="review-author-info">
            <a
              href={`/comics?genre=${comic.category}`}
              className="subtitle me-1 mt-2"
            >
              {comic.category}
            </a>
          </div>
          <div className="review-content mt-4">
            <p className="text-muted">
              <strong>Author:</strong> {comic.author}
            </p>
            <p className="text-muted">
              <strong>Description:</strong> {comic.description}
            </p>
            <p className="text-muted">
              <strong>Published Date:</strong>{" "}
              {new Date(comic.published_date).toLocaleDateString()}
            </p>
            <a
              href={`/comics/${comicId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-3"
            >
              Read Comic
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComicDetail;
