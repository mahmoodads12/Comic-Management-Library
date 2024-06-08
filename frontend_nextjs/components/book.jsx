"use client";
import { useMemo, useState } from "react";
import { Button, Snackbar } from "@mui/material";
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
  deleteMode,
  isFavorite,
  handleToggleFavorite,
  qrCodeOnClick,
  comicName,
}) => {
  const [open, setOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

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

  const handleClick = (message) => {
    setSnackbarMessage(message);
    setOpen(true);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  return (
    <div className="book-components" style={bookComponentsStyle}>
      <div className="book7 row" style={{ cursor: "pointer" }}>
        <div className="col-md-4">
          <img
            className="books-poster-icon7"
            loading="lazy"
            alt=""
            src={booksPoster}
            onClick={onClick} // Funktion für das Klicken auf das Bild
          />
        </div>
        <div className="fav-components-wrapper">
          <div className="fav-components">
            <div className="fav-wrapper2" style={frameDiv2Style}>
              <div
                className={isFavorite ? "fav10" : "fav9"}
                onClick={(e) => {
                  e.stopPropagation(); // Verhindert das Klicken auf das Bild
                  handleToggleFavorite(comicId);
                  handleClick(
                    isFavorite
                      ? `${comicName} Comic entfernt`
                      : `${comicName} Comic hinzugefügt`
                  ); // Öffnet das Snackbar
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
                onClick={qrCodeOnClick}
              />
            </div>
          </div>
        </div>
        {deleteMode && (
          <div className="delete-icon-wrapper">
            <img className="delete-icon" alt="" src="delete.svg" />
          </div>
        )}
      </div>
      <div className="title-panel" style={titlePanelStyle}></div>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        message={snackbarMessage}
      />
    </div>
  );
};

export default Book;
