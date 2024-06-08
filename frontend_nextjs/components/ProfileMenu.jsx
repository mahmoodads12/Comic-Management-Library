// ProfileMenu.js
import React, { useState } from "react";
import {
  Menu,
  MenuItem,
  IconButton,
  Tooltip,
  Avatar,
  Divider,
} from "@mui/material";

const ProfileMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleDropdownClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleDropdownClose = () => {
    setAnchorEl(null);
  };

  return (
    <div>
      <Tooltip title="Open Profile">
        <IconButton onClick={handleDropdownClick} sx={{ p: 0 }}>
          <Avatar alt="Profile" src="/avtar@2x.png" />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleDropdownClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        PaperProps={{
          sx: {
            borderRadius: "15px", // Äußere Rundung des Menüs
          },
        }}
      >
        <MenuItem onClick={handleDropdownClose}>
          <div
            className="d-flex flex-column align-items-center text-center bg-white rounded p-0"
            style={{ minWidth: "140px" }}
          >
            <Avatar
              alt="Profile"
              src="/avtar@2x.png"
              className="mb-3"
              style={{ width: "40%", height: "40%" }}
            />
            <span className="mb-1" style={{ fontSize: "1.3em" }}>
              Zin Morad
            </span>
            <span className="mb-1" style={{ opacity: 0.3, fontSize: "0.8em" }}>
              Ex@gmail.com
            </span>
          </div>
        </MenuItem>
        <Divider sx={{ width: "100%", opacity: 0.8 }} />
        <MenuItem
          onClick={handleDropdownClose}
          className=" d-flex justify-content-between"
        >
          <span>Log out</span>
          <span> 😭</span>
        </MenuItem>
      </Menu>
    </div>
  );
};

export default ProfileMenu;
