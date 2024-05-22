// src/app/comics/[id]/page.js
"use client";
import axios from "axios";
import { useState, useEffect } from "react";

const ComicDetails = ({ params }) => {
  const [comic, setComic] = useState(null);
  const { id } = params;

  useEffect(() => {
    if (id) {
      const fetchComic = async () => {
        try {
          const response = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/comics/${id}`
          );
          setComic(response.data);
        } catch (error) {
          console.error("Error fetching comic:", error);
        }
      };
      fetchComic();
    }
  }, [id]);

  const handleAddToFavorites = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You need to login first");
      return;
    }
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/favorites`,
        { comic_id: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Comic added to favorites");
    } catch (error) {
      console.error("Error adding comic to favorites:", error);
      alert("Failed to add comic to favorites");
    }
  };

  if (!comic) return <div>Loading...</div>;

  return (
    <div>
      <h1>{comic.title}</h1>
      <p>{comic.description}</p>
      <button onClick={handleAddToFavorites}>Add to Favorites</button>
    </div>
  );
};

export default ComicDetails;
