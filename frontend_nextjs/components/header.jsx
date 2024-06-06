"use client";
import React, { useState, useCallback } from "react";
import "./header.css";
import { Button, Menu, MenuItem, InputBase } from "@mui/material";

const Header = () => {
  const [menuActive, setMenuActive] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const onMainReadingPomodoroLabels1Click = useCallback(() => {
    const anchor = document.querySelector(
      "[data-scroll-to='inUnsererBcherwelt']"
    );
    if (anchor) {
      anchor.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, []);

  const onMainReadingPomodoroLabelsClick = useCallback(() => {
    // Please sync "pomodoro " to the project
  }, []);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleDropdownClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleDropdownClose = () => {
    setAnchorEl(null);
  };

  return (
    <header className="auth-log container-fluid justify-content-center">
      <nav className="row align-items-center justify-content-center">
        <div className="col-auto logo2 d-flex align-items-center justify-content-center">
          <div className="paradise-panel d-flex align-items-center">
            <div className="d1">D</div>
            <div className="c1">C</div>
            <a className="paradies1">Paradies</a>
          </div>
        </div>
        <div className="burger-menu" onClick={toggleMenu}>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </nav>
      <div
        className={`row justify-content-center main-reading-pomodoro ${
          menuActive ? "menu-active" : ""
        }`}
      >
        <div className="col-auto main-reading-pomodoro-labels">
          <button className="hauptschlich2 btn">Hauptsächlich</button>
        </div>
        <div
          className="col-auto main-reading-pomodoro-labels"
          onClick={onMainReadingPomodoroLabels1Click}
        >
          <button className="hauptschlich2 btn">Lektüre</button>
        </div>
        <div
          className="col-auto main-reading-pomodoro-labels"
          onClick={onMainReadingPomodoroLabelsClick}
        >
          <button className="hauptschlich2 btn">{`pomodoro `}</button>
        </div>

        <div className="col-auto component-41">
          <Button
            variant="outlined"
            className="hauptschlich2 btn dropdown-toggle"
            style={{ color: "black", borderColor: "black" }}
            onClick={handleDropdownClick}
          >
            Kategorie
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleDropdownClose}
          >
            <MenuItem onClick={handleDropdownClose}>Abschnitte</MenuItem>
            <MenuItem onClick={handleDropdownClose}>Abschnitte</MenuItem>
            <MenuItem onClick={handleDropdownClose}>Abschnitte</MenuItem>
            <MenuItem onClick={handleDropdownClose}>Abschnitte</MenuItem>
            <MenuItem onClick={handleDropdownClose}>Abschnitte</MenuItem>
          </Menu>
        </div>
      </div>

      <div className="row avatar-fav align-items-center">
        <div
          className="col-auto component-21 d-flex align-items-center"
          style={{ cursor: "pointer" }}
        >
          <li className="favorit2">Favorit</li>
          <div className="fav8">
            <img className="vector-icon14" alt="" src="/vector.svg" />
          </div>
        </div>
        <div className="col-auto">
          <img
            className="avtar-icon1"
            style={{ cursor: "pointer" }}
            alt=""
            src="/avtar@2x.png"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
