"use client";
import { useMemo, useState } from "react";
import { Snackbar } from "@mui/material";
import "./book.css";
import QRCode from "./QRCode";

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
  comicName,
}) => {
  const [open, setOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [isQRCodeHovered, setIsQRCodeHovered] = useState(false); // State to manage QR code hover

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
      <div className="book7 row">
        <div className="col-md-4">
          <img
            className="books-poster-icon7"
            loading="lazy"
            alt=""
            src={booksPoster}
            onClick={onClick}
            style={{ cursor: "pointer" }}
          />
        </div>
        {isFavorite != null ? (
          <div className="fav-components-wrapper">
            <div className="fav-components">
              <div className="fav-wrapper2" style={frameDiv2Style}>
                <div
                  className={isFavorite ? "fav10" : "fav9"}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleFavorite(comicId);
                    handleClick(
                      isFavorite
                        ? `${comicName} Comic entfernt`
                        : `${comicName} Comic hinzugefügt`
                    );
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <img
                    className={isFavorite ? "heart" : "vector-icon21"}
                    alt=""
                    src={isFavorite ? "/heart1.png" : "/vector-8.svg"}
                  />
                </div>
              </div>

              <div
                className="qr-code7"
                onMouseEnter={() => setIsQRCodeHovered(true)}
                onMouseLeave={() => setIsQRCodeHovered(false)}
                style={{ cursor: "pointer", position: "relative" }}
              >
                <img
                  className="linear-security-qr-code7"
                  loading="lazy"
                  alt=""
                  src="/linear--security--qr-code.svg"
                />
                {isQRCodeHovered && (
                  <div className="qr-code-display">
                    <QRCode
                      bookTitle={comicName}
                      bookCover={booksPoster}
                      qrCodeSrc="/qrcode.png" // Replace with actual QR code image source
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <></>
        )}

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
