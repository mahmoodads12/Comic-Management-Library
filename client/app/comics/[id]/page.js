"use client";
import axios from "axios";
import { useState, useEffect } from "react";

const ComicDetails = ({ params }) => {
  const [comic, setComic] = useState(null);
  const [error, setError] = useState("");
  const { id } = params;

  useEffect(() => {
    const fetchComic = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/comics/${id}`
        );
        setComic(response.data);
      } catch (error) {
        console.error("Error fetching comic:", error);
        setError("Failed to fetch comic details.");
      }
    };

    if (id) {
      fetchComic();
    }
  }, [id]);

  const handleAddToFavorites = async () => {
    const authToken = localStorage.getItem("authToken"); // Consider using cookies with HttpOnly flag
    if (!authToken) {
      alert("You need to login first");
      return;
    }
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/favorites`,
        { comic_id: id },
        { headers: { Authorization: `Bearer ${authToken}` } }
      );
      alert("Comic added to favorites");
    } catch (error) {
      console.error("Error adding comic to favorites:", error);
      alert("Failed to add comic to favorites");
    }
  };

  if (!comic) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h1>{comic.title}</h1>
      <p>{comic.description}</p>
      <button onClick={handleAddToFavorites}>Add to Favorites</button>
    </div>
  );
};

export default ComicDetails;
