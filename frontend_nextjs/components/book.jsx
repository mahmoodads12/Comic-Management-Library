"use client";
import { useMemo } from "react";
import "./book.css";

const Book = ({
  booksPoster,
  propLeft,
  propTop,
  propPadding,
  propPadding1,
  propPadding2,
  onClick,
  comicId,
  isFavorite,
  handleToggleFavorite,
}) => {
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
            onClick={onClick} // Funktion für das Klicken auf das Bild
          />
        </div>
        <div className="fav-components-wrapper col-md-8">
          <div className="fav-components">
            <div className="fav-wrapper2" style={frameDiv2Style}>
              <div
                className={isFavorite ? "fav10" : "fav9"}
                onClick={(e) => {
                  e.stopPropagation(); // Verhindert das Klicken auf das Bild
                  handleToggleFavorite(comicId);
                }} // Funktion für das Klicken auf das Herz
              >
                <img
                  className={isFavorite ? "heart" : "vector-icon21"}
                  alt=""
                  src={isFavorite ? "/heart1.png" : "/vector-8.svg"}
                />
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
    </div>
  );
};

export default Book;
