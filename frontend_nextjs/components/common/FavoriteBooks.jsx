import React from "react";
import Book from "../Books/book";
import styles from "../Books//Books.module.css"; // Importieren Sie das CSS-Modul

const FavoriteBooks = ({
  favorites,
  comics,
  handleToggleFavorite,
  deleteMode,
}) => {
  return (
    <div className={styles.favoriteBooks}>
      {favorites.map((comicId) => {
        const comic = comics.find((comic) => comic.id === comicId);
        if (!comic) return null; // Falls der Comic nicht gefunden wird, nichts rendern
        return (
          <div key={comic.id} className={styles.favoriteBookItem}>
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
            <h2 className={styles.bookTitle} style={{ paddingBottom: "10%" }}>
              {comic.title}
            </h2>
          </div>
        );
      })}
    </div>
  );
};

export default FavoriteBooks;
