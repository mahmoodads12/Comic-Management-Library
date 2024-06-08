// FavoriteBooks.js
import React from "react";
import Book from "./book";
import "./books.css";

const FavoriteBooks = ({
  favorites,
  comics,
  handleToggleFavorite,
  deleteMode,
}) => {
  return (
    <div className="favorite-books">
      {favorites.map((comicId) => {
        const comic = comics.find((comic) => comic.id === comicId);
        if (!comic) return null; // Falls der Comic nicht gefunden wird, nichts rendern
        return (
          <div key={comic.id} className="favorite-book-item">
            <Book
              booksPoster={`${process.env.NEXT_PUBLIC_API_URL}/public/images/${comic.img_url}`}
              propLeft="0px"
              propTop="0px"
              propPadding="0px"
              propPadding1="0px"
              propPadding2="0px"
              comicId={comic.id}
              isFavorite={true}
              handleToggleFavorite={handleToggleFavorite}
              deleteMode={deleteMode}
              comicName={comic.title}
            />
            <h2 className="book-title" style={{ paddingBottom: "10%" }}>
              {comic.title}
            </h2>
          </div>
        );
      })}
    </div>
  );
};

export default FavoriteBooks;
