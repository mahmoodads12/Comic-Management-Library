import React, { useState } from "react";
import {
  Menu,
  MenuItem,
  IconButton,
  Tooltip,
  Avatar,
  Divider,
} from "@mui/material";
import "./QRCode.css";

const QRCode = ({ bookTitle, bookCover, qrCodeSrc }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleDropdownClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleDropdownClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="qr-container">
      <div className="left-part">
        <div className="book-title">{bookTitle}</div>
        <img src={bookCover} alt="Book Cover" className="book-cover" />
      </div>
      <div className="right-part">
        <img src={qrCodeSrc} alt="QR Code " className="qr-code " />
      </div>
    </div>
  );
};

export default QRCode;
