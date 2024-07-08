"use client";
import { useMemo, useState } from "react";
import { Snackbar } from "@mui/material";
import styles from "./Book.module.css";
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
    <div className={styles.bookComponents} style={bookComponentsStyle}>
      <div className={`${styles.book7} row`}>
        <div className="col-md-4">
          <img
            className={styles.booksPosterIcon7}
            loading="lazy"
            alt=""
            src={booksPoster}
            onClick={onClick}
            style={{ cursor: "pointer" }}
          />
        </div>
        {isFavorite != null ? (
          <div className={styles.favComponentsWrapper}>
            <div className={styles.favComponents}>
              <div className={styles.favWrapper2} style={frameDiv2Style}>
                <div
                  className={isFavorite ? styles.fav10 : styles.fav9}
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
                    className={isFavorite ? styles.heart : styles.vectorIcon21}
                    alt=""
                    src={isFavorite ? "/heart1.png" : "/vector-8.svg"}
                  />
                </div>
              </div>

              <div
                className={styles.qrCode7}
                onMouseEnter={() => setIsQRCodeHovered(true)}
                onMouseLeave={() => setIsQRCodeHovered(false)}
                style={{ cursor: "pointer", position: "relative" }}
              >
                <img
                  className={styles.linearSecurityQrCode7}
                  loading="lazy"
                  alt=""
                  src="/linear--security--qr-code.svg"
                />
                {isQRCodeHovered && (
                  <div className={styles.qrCodeDisplay}>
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
          <div className={styles.deleteIconWrapper}>
            <img className={styles.deleteIcon} alt="" src="delete.svg" />
          </div>
        )}
      </div>
      <div className={styles.titlePanel} style={titlePanelStyle}></div>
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
